import json
import re
from functools import lru_cache
from pathlib import Path
import docx
import pandas as pd
from pydantic import BaseModel, Field, ValidationError, field_validator
from starlette.requests import Request
from starlette.responses import JSONResponse, FileResponse
from starlette.routing import Route
import config
from database.db import db

EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")


class ContactCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    email: str = Field(..., min_length=5, max_length=180)
    subject: str = Field(..., min_length=2, max_length=255)
    message: str = Field(..., min_length=5, max_length=5000)

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        v = v.strip()
        if not EMAIL_RE.match(v):
            raise ValueError("Please provide a valid email address.")
        return v


def _serialize_project(row: dict) -> dict:
    raw_gallery = row.get("gallery_images_json")
    gallery_images = json.loads(raw_gallery) if raw_gallery else []
    if not gallery_images and row["image_url"]:
        gallery_images = [row["image_url"]]
    return {
        "id": row["id"],
        "title": row["title"],
        "category": row["category"],
        "image_url": row["image_url"],
        "gallery_images": gallery_images,
        "description": row["description"],
        "business_problem": row["business_problem"],
        "objectives": json.loads(row["objectives_json"]),
        "technologies": json.loads(row["technologies_json"]),
        "key_features": json.loads(row["key_features_json"]),
        "insights_outcomes": json.loads(row["insights_outcomes_json"]),
        "github_url": row["github_url"] or "",
        "linkedin_url": row.get("linkedin_url") or "",
        "live_url": row["live_url"] or "",
        "has_interactive_chart": bool(row["has_interactive_chart"]),
        "display_order": row["display_order"],
    }


def _serialize_profile(row: dict | None) -> dict:
    if not row:
        return {}
    return {
        "id": row["id"],
        "full_name": row["full_name"],
        "headline": row["headline"],
        "subtitle": row["subtitle"],
        "role_title": row["role_title"],
        "location": row["location"],
        "email": row["email"],
        "github_url": row["github_url"],
        "linkedin_url": row["linkedin_url"],
        "summary": row["summary"],
        "career_objective": row["career_objective"],
        "education": json.loads(row["education_json"]),
        "experience": json.loads(row["experience_json"]),
    }


@lru_cache(maxsize=1)
def _load_farm_analytics() -> dict:
    xlsx_path = config.PROJECT_UPLOAD_DIR / "farm-dashboard-data.xlsx"
    if not xlsx_path.exists():
        return {"available": False}
    df = pd.read_excel(xlsx_path, sheet_name="Farm Data")
    by_farm = (
        df.groupby(["Farm Name", "Location"], as_index=False)
        .agg(
            records=("Farm ID", "count"),
            total_yield=("Yield (kg)", "sum"),
            avg_temp=("Temperature (°C)", "mean"),
            avg_water=("Water Used (L)", "mean"),
        )
        .sort_values("total_yield", ascending=False)
    )
    by_crop = (
        df.groupby(["Crop Name", "Categoty"], as_index=False)
        .agg(records=("Crop ID", "count"), total_yield=("Yield (kg)", "sum"))
        .sort_values("total_yield", ascending=False)
    )
    status_counts = df["Status"].value_counts().to_dict()
    activity_water = (
        df.groupby("Activity", as_index=False)["Water Used (L)"]
        .mean()
        .round(1)
        .sort_values("Water Used (L)", ascending=False)
    )
    return {
        "available": True,
        "summary": {
            "total_records": int(len(df)),
            "total_yield_kg": int(df["Yield (kg)"].sum()),
            "avg_temp_c": round(float(df["Temperature (°C)"].mean()), 2),
            "avg_humidity_pct": round(float(df["Humidity (%)"].mean()), 1),
            "avg_ph": round(float(df["pH"].mean()), 2),
            "avg_water_l": round(float(df["Water Used (L)"].mean()), 1),
            "date_range": "Jun 2026 – Aug 2026",
        },
        "by_farm": [
            {
                "farm": r["Farm Name"],
                "location": r["Location"],
                "records": int(r["records"]),
                "total_yield": int(r["total_yield"]),
                "avg_temp": round(float(r["avg_temp"]), 2),
                "avg_water": round(float(r["avg_water"]), 1),
            }
            for _, r in by_farm.iterrows()
        ],
        "by_crop": [
            {
                "crop": r["Crop Name"],
                "category": r["Categoty"],
                "records": int(r["records"]),
                "total_yield": int(r["total_yield"]),
            }
            for _, r in by_crop.iterrows()
        ],
        "status_split": [
            {"status": k, "count": int(v)} for k, v in status_counts.items()
        ],
        "water_by_activity": [
            {"activity": r["Activity"], "avg_water_l": float(r["Water Used (L)"])}
            for _, r in activity_water.iterrows()
        ],
    }


async def health_check(request: Request) -> JSONResponse:
    return JSONResponse({"status": "ok", "database_engine": db.engine})


def _clean_row(row: dict | None) -> dict | None:
    if not row:
        return None
    out = dict(row)
    for k in ("created_at", "updated_at", "uploaded_at"):
        if k in out and out[k] is not None:
            out[k] = str(out[k])
    return out


async def get_portfolio(request: Request) -> JSONResponse:
    profile = _serialize_profile(db.fetch_one("SELECT * FROM portfolio_profile WHERE id = 1"))
    projects = [
        _serialize_project(r)
        for r in db.fetch_all("SELECT * FROM projects ORDER BY display_order ASC, id ASC")
    ]
    skills = db.fetch_all("SELECT * FROM skills ORDER BY display_order ASC, id ASC")
    certifications = [
        _clean_row(r)
        for r in db.fetch_all("SELECT * FROM certifications ORDER BY display_order ASC, id ASC")
    ]
    active_resume = _clean_row(
        db.fetch_one("SELECT * FROM resumes WHERE is_active = 1 ORDER BY id DESC LIMIT 1")
    )
    return JSONResponse(
        {
            "profile": profile,
            "projects": projects,
            "skills": skills,
            "certifications": certifications,
            "resume": active_resume,
            "database_engine": db.engine,
        }
    )


async def list_projects(request: Request) -> JSONResponse:
    rows = db.fetch_all("SELECT * FROM projects ORDER BY display_order ASC, id ASC")
    return JSONResponse({"projects": [_serialize_project(r) for r in rows]})


async def get_farm_analytics(request: Request) -> JSONResponse:
    return JSONResponse(_load_farm_analytics())


async def preview_docx_certificate(request: Request) -> JSONResponse:
    cert_id = int(request.path_params["cert_id"])
    cert = db.fetch_one("SELECT * FROM certifications WHERE id = %s", (cert_id,))
    if not cert or not cert.get("file_url"):
        return JSONResponse({"error": "Certificate file not found."}, status_code=404)

    rel_path = cert["file_url"].lstrip("/")
    file_path = (config.BASE_DIR / rel_path).resolve()
    if not str(file_path).startswith(str(config.UPLOAD_DIR.resolve())) or not file_path.exists():
        return JSONResponse({"error": "File does not exist on server."}, status_code=404)

    if file_path.suffix.lower() != ".docx":
        return JSONResponse({"error": "Document is not a DOCX file."}, status_code=400)

    document = docx.Document(str(file_path))
    paragraphs = [p.text.strip() for p in document.paragraphs if p.text.strip()]
    return JSONResponse({"title": cert["title"], "paragraphs": paragraphs, "file_url": cert["file_url"]})


async def download_resume(request: Request):
    active_resume = db.fetch_one(
        "SELECT * FROM resumes WHERE is_active = 1 ORDER BY id DESC LIMIT 1"
    )
    if not active_resume:
        return JSONResponse({"error": "No resume uploaded yet."}, status_code=404)
    rel_path = active_resume["file_url"].lstrip("/")
    file_path = (config.BASE_DIR / rel_path).resolve()
    if not file_path.exists():
        return JSONResponse({"error": "Resume file missing on disk."}, status_code=404)
    return FileResponse(
        path=str(file_path),
        media_type="application/pdf",
        filename=active_resume["filename"],
    )


def validation_error_response(exc: ValidationError) -> JSONResponse:
    details = [
        {"field": ".".join(str(x) for x in e.get("loc", [])), "message": e.get("msg", "Invalid value")}
        for e in exc.errors()
    ]
    first_msg = details[0]["message"] if details else "Invalid input."
    return JSONResponse({"error": first_msg, "details": details}, status_code=422)


async def submit_contact(request: Request) -> JSONResponse:
    try:
        body = await request.json()
        payload = ContactCreate(**body)
    except ValidationError as exc:
        return validation_error_response(exc)
    except Exception:
        return JSONResponse({"error": "Invalid JSON request body."}, status_code=400)

    msg_id = db.execute(
        "INSERT INTO contact_messages (full_name, email, subject, message) VALUES (%s, %s, %s, %s)",
        (
            payload.full_name.strip(),
            payload.email.strip(),
            payload.subject.strip(),
            payload.message.strip(),
        ),
    )
    return JSONResponse(
        {
            "success": True,
            "id": msg_id,
            "message": "Thank you! Your message has been received.",
        },
        status_code=201,
    )


public_routes = [
    Route("/api/health", health_check, methods=["GET"]),
    Route("/api/portfolio", get_portfolio, methods=["GET"]),
    Route("/api/projects", list_projects, methods=["GET"]),
    Route("/api/farm-analytics", get_farm_analytics, methods=["GET"]),
    Route("/api/certificates/{cert_id:int}/docx-preview", preview_docx_certificate, methods=["GET"]),
    Route("/api/resume/download", download_resume, methods=["GET"]),
    Route("/api/contact", submit_contact, methods=["POST"]),
]
