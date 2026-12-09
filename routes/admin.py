import json
import re
import time
from pathlib import Path
from pydantic import BaseModel, Field, ValidationError
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.routing import Route
import config
from auth import verify_password, create_access_token, verify_access_token
from database.db import db
from routes.public import _serialize_project, _serialize_profile, _clean_row, validation_error_response


class LoginRequest(BaseModel):
    username: str = Field(..., min_length=1, max_length=100)
    password: str = Field(..., min_length=1, max_length=200)


class ProjectPayload(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    category: str = Field(..., min_length=2, max_length=100)
    image_url: str = Field(default="/uploads/projects/business-opportunity.png", max_length=500)
    gallery_images: list[str] = Field(default_factory=list)
    description: str = Field(..., min_length=5)
    business_problem: str = Field(default="")
    objectives: list[str] = Field(default_factory=list)
    technologies: list[str] = Field(default_factory=list)
    key_features: list[str] = Field(default_factory=list)
    insights_outcomes: list[str] = Field(default_factory=list)
    github_url: str = Field(default="", max_length=500)
    linkedin_url: str = Field(default="", max_length=500)
    live_url: str = Field(default="", max_length=500)
    has_interactive_chart: bool = False
    display_order: int = 0


class SkillPayload(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    category: str = Field(..., min_length=2, max_length=100)
    proficiency: int = Field(default=80, ge=10, le=100)
    icon_key: str = Field(default="code", max_length=60)
    display_order: int = 0


class CertificationPayload(BaseModel):
    title: str = Field(..., min_length=2, max_length=220)
    issuer: str = Field(..., min_length=2, max_length=180)
    issue_date: str = Field(..., min_length=2, max_length=100)
    credential_id: str = Field(default="", max_length=120)
    description: str = Field(..., min_length=5)
    file_url: str = Field(default="", max_length=500)
    file_type: str = Field(default="pdf", max_length=30)
    linkedin_url: str = Field(default="", max_length=500)
    github_url: str = Field(default="", max_length=500)
    category: str = Field(default="Certification", max_length=80)
    display_order: int = 0


class ProfileUpdatePayload(BaseModel):
    headline: str = Field(..., min_length=3, max_length=255)
    subtitle: str = Field(..., min_length=3, max_length=255)
    role_title: str = Field(..., min_length=3, max_length=255)
    location: str = Field(..., min_length=2, max_length=150)
    email: str = Field(..., min_length=5, max_length=150)
    github_url: str = Field(..., min_length=5, max_length=255)
    linkedin_url: str = Field(..., min_length=5, max_length=255)
    summary: str = Field(..., min_length=10)
    career_objective: str = Field(..., min_length=10)


def _require_admin(request: Request) -> dict | JSONResponse:
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return JSONResponse({"error": "Authentication required."}, status_code=401)
    token = auth_header.removeprefix("Bearer ").strip()
    claims = verify_access_token(token)
    if not claims or claims.get("role") != "admin":
        return JSONResponse({"error": "Invalid or expired session token."}, status_code=401)
    return claims


def _safe_filename(original_name: str, fallback_ext: str) -> str:
    stem = Path(original_name).stem or "upload"
    ext = Path(original_name).suffix.lower() or fallback_ext
    clean_stem = re.sub(r"[^A-Za-z0-9._-]", "_", stem)[:60]
    return f"{int(time.time())}_{clean_stem}{ext}"


async def admin_login(request: Request) -> JSONResponse:
    try:
        body = await request.json()
        payload = LoginRequest(**body)
    except ValidationError as exc:
        return validation_error_response(exc)
    except Exception:
        return JSONResponse({"error": "Invalid JSON body."}, status_code=400)

    user = db.fetch_one("SELECT * FROM admin_users WHERE username = %s", (payload.username.strip(),))
    if not user or not verify_password(user["password_hash"], payload.password):
        return JSONResponse({"error": "Invalid username or password."}, status_code=401)

    token = create_access_token(user["username"])
    return JSONResponse({"token": token, "username": user["username"]})


async def admin_me(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    return JSONResponse({"authenticated": True, "username": auth["sub"]})


async def admin_create_project(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    try:
        payload = ProjectPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    gallery = [u.strip() for u in payload.gallery_images if u.strip()]
    if not gallery and payload.image_url:
        gallery = [payload.image_url]
    pid = db.execute(
        """
        INSERT INTO projects (
            title, category, image_url, gallery_images_json, description, business_problem,
            objectives_json, technologies_json, key_features_json,
            insights_outcomes_json, github_url, linkedin_url, live_url,
            has_interactive_chart, display_order
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            payload.title,
            payload.category,
            payload.image_url,
            json.dumps(gallery),
            payload.description,
            payload.business_problem,
            json.dumps(payload.objectives),
            json.dumps(payload.technologies),
            json.dumps(payload.key_features),
            json.dumps(payload.insights_outcomes),
            payload.github_url,
            payload.linkedin_url,
            payload.live_url,
            1 if payload.has_interactive_chart else 0,
            payload.display_order,
        ),
    )
    created = db.fetch_one("SELECT * FROM projects WHERE id = %s", (pid,))
    return JSONResponse({"project": _serialize_project(created)}, status_code=201)


async def admin_update_project(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    pid = int(request.path_params["project_id"])
    if not db.fetch_one("SELECT id FROM projects WHERE id = %s", (pid,)):
        return JSONResponse({"error": "Project not found."}, status_code=404)
    try:
        payload = ProjectPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    gallery = [u.strip() for u in payload.gallery_images if u.strip()]
    if not gallery and payload.image_url:
        gallery = [payload.image_url]
    db.execute(
        """
        UPDATE projects SET
            title = %s, category = %s, image_url = %s, gallery_images_json = %s,
            description = %s, business_problem = %s,
            objectives_json = %s, technologies_json = %s, key_features_json = %s,
            insights_outcomes_json = %s, github_url = %s, linkedin_url = %s, live_url = %s,
            has_interactive_chart = %s, display_order = %s
        WHERE id = %s
        """,
        (
            payload.title,
            payload.category,
            payload.image_url,
            json.dumps(gallery),
            payload.description,
            payload.business_problem,
            json.dumps(payload.objectives),
            json.dumps(payload.technologies),
            json.dumps(payload.key_features),
            json.dumps(payload.insights_outcomes),
            payload.github_url,
            payload.linkedin_url,
            payload.live_url,
            1 if payload.has_interactive_chart else 0,
            payload.display_order,
            pid,
        ),
    )
    updated = db.fetch_one("SELECT * FROM projects WHERE id = %s", (pid,))
    return JSONResponse({"project": _serialize_project(updated)})


async def admin_delete_project(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    pid = int(request.path_params["project_id"])
    if not db.fetch_one("SELECT id FROM projects WHERE id = %s", (pid,)):
        return JSONResponse({"error": "Project not found."}, status_code=404)
    db.execute("DELETE FROM projects WHERE id = %s", (pid,))
    return JSONResponse({"deleted": True, "id": pid})


async def admin_upload_project_image(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    form = await request.form()
    upload = form.get("file")
    if not upload or not hasattr(upload, "filename"):
        return JSONResponse({"error": "No image file provided."}, status_code=400)
    ext = Path(upload.filename).suffix.lower()
    if ext not in {".png", ".jpg", ".jpeg", ".webp"}:
        return JSONResponse({"error": "Only PNG, JPG, JPEG, or WEBP images are allowed."}, status_code=400)

    filename = _safe_filename(upload.filename, ".png")
    dest = config.PROJECT_UPLOAD_DIR / filename
    content = await upload.read()
    dest.write_bytes(content)
    return JSONResponse({"image_url": f"/uploads/projects/{filename}"})


async def admin_create_skill(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    try:
        payload = SkillPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    sid = db.execute(
        "INSERT INTO skills (name, category, proficiency, icon_key, display_order) VALUES (%s, %s, %s, %s, %s)",
        (payload.name, payload.category, payload.proficiency, payload.icon_key, payload.display_order),
    )
    return JSONResponse({"skill": db.fetch_one("SELECT * FROM skills WHERE id = %s", (sid,))}, status_code=201)


async def admin_update_skill(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    sid = int(request.path_params["skill_id"])
    if not db.fetch_one("SELECT id FROM skills WHERE id = %s", (sid,)):
        return JSONResponse({"error": "Skill not found."}, status_code=404)
    try:
        payload = SkillPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    db.execute(
        "UPDATE skills SET name = %s, category = %s, proficiency = %s, icon_key = %s, display_order = %s WHERE id = %s",
        (payload.name, payload.category, payload.proficiency, payload.icon_key, payload.display_order, sid),
    )
    return JSONResponse({"skill": db.fetch_one("SELECT * FROM skills WHERE id = %s", (sid,))})


async def admin_delete_skill(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    sid = int(request.path_params["skill_id"])
    db.execute("DELETE FROM skills WHERE id = %s", (sid,))
    return JSONResponse({"deleted": True, "id": sid})


async def admin_create_cert(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    try:
        payload = CertificationPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    cid = db.execute(
        """
        INSERT INTO certifications (
            title, issuer, issue_date, credential_id, description, file_url, file_type, linkedin_url, github_url, category, display_order
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            payload.title,
            payload.issuer,
            payload.issue_date,
            payload.credential_id,
            payload.description,
            payload.file_url,
            payload.file_type,
            payload.linkedin_url,
            payload.github_url,
            payload.category,
            payload.display_order,
        ),
    )
    return JSONResponse(
        {"certification": _clean_row(db.fetch_one("SELECT * FROM certifications WHERE id = %s", (cid,)))},
        status_code=201,
    )


async def admin_update_cert(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    cid = int(request.path_params["cert_id"])
    if not db.fetch_one("SELECT id FROM certifications WHERE id = %s", (cid,)):
        return JSONResponse({"error": "Certification not found."}, status_code=404)
    try:
        payload = CertificationPayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    db.execute(
        """
        UPDATE certifications SET
            title = %s, issuer = %s, issue_date = %s, credential_id = %s,
            description = %s, file_url = %s, file_type = %s, linkedin_url = %s, github_url = %s, category = %s, display_order = %s
        WHERE id = %s
        """,
        (
            payload.title,
            payload.issuer,
            payload.issue_date,
            payload.credential_id,
            payload.description,
            payload.file_url,
            payload.file_type,
            payload.linkedin_url,
            payload.github_url,
            payload.category,
            payload.display_order,
            cid,
        ),
    )
    return JSONResponse({"certification": _clean_row(db.fetch_one("SELECT * FROM certifications WHERE id = %s", (cid,)))})


async def admin_delete_cert(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    cid = int(request.path_params["cert_id"])
    db.execute("DELETE FROM certifications WHERE id = %s", (cid,))
    return JSONResponse({"deleted": True, "id": cid})


async def admin_upload_cert_file(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    form = await request.form()
    upload = form.get("file")
    if not upload or not hasattr(upload, "filename"):
        return JSONResponse({"error": "No certificate file provided."}, status_code=400)
    ext = Path(upload.filename).suffix.lower()
    if ext not in {".pdf", ".png", ".jpg", ".jpeg", ".docx"}:
        return JSONResponse({"error": "Allowed formats: PDF, PNG, JPG, JPEG, DOCX."}, status_code=400)

    filename = _safe_filename(upload.filename, ".pdf")
    dest = config.CERT_UPLOAD_DIR / filename
    dest.write_bytes(await upload.read())
    file_type = "pdf" if ext == ".pdf" else ("docx" if ext == ".docx" else "image")
    return JSONResponse({"file_url": f"/uploads/certificates/{filename}", "file_type": file_type})


async def admin_upload_resume(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    form = await request.form()
    upload = form.get("file")
    if not upload or not hasattr(upload, "filename"):
        return JSONResponse({"error": "No PDF file provided."}, status_code=400)
    if Path(upload.filename).suffix.lower() != ".pdf":
        return JSONResponse({"error": "Resume must be a PDF file."}, status_code=400)

    content = await upload.read()
    if len(content) == 0:
        return JSONResponse({"error": "Uploaded PDF is empty."}, status_code=400)

    filename = _safe_filename(upload.filename, ".pdf")
    dest = config.RESUME_UPLOAD_DIR / filename
    dest.write_bytes(content)

    db.execute("UPDATE resumes SET is_active = 0")
    rid = db.execute(
        "INSERT INTO resumes (filename, file_url, file_size, is_active) VALUES (%s, %s, %s, 1)",
        (upload.filename, f"/uploads/resume/{filename}", len(content)),
    )
    active = _clean_row(db.fetch_one("SELECT * FROM resumes WHERE id = %s", (rid,)))
    return JSONResponse({"resume": active}, status_code=201)


async def admin_list_messages(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    rows = db.fetch_all("SELECT * FROM contact_messages ORDER BY id DESC")
    for r in rows:
        if r.get("created_at") is not None:
            r["created_at"] = str(r["created_at"])
    return JSONResponse({"messages": rows})


async def admin_toggle_message_read(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    mid = int(request.path_params["msg_id"])
    row = db.fetch_one("SELECT * FROM contact_messages WHERE id = %s", (mid,))
    if not row:
        return JSONResponse({"error": "Message not found."}, status_code=404)
    new_val = 0 if row["is_read"] else 1
    db.execute("UPDATE contact_messages SET is_read = %s WHERE id = %s", (new_val, mid))
    return JSONResponse({"id": mid, "is_read": bool(new_val)})


async def admin_delete_message(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    mid = int(request.path_params["msg_id"])
    db.execute("DELETE FROM contact_messages WHERE id = %s", (mid,))
    return JSONResponse({"deleted": True, "id": mid})


async def admin_update_profile(request: Request) -> JSONResponse:
    auth = _require_admin(request)
    if isinstance(auth, JSONResponse):
        return auth
    try:
        payload = ProfileUpdatePayload(**(await request.json()))
    except ValidationError as exc:
        return validation_error_response(exc)

    db.execute(
        """
        UPDATE portfolio_profile SET
            headline = %s, subtitle = %s, role_title = %s, location = %s,
            email = %s, github_url = %s, linkedin_url = %s, summary = %s, career_objective = %s
        WHERE id = 1
        """,
        (
            payload.headline,
            payload.subtitle,
            payload.role_title,
            payload.location,
            payload.email,
            payload.github_url,
            payload.linkedin_url,
            payload.summary,
            payload.career_objective,
        ),
    )
    updated = _serialize_profile(db.fetch_one("SELECT * FROM portfolio_profile WHERE id = 1"))
    return JSONResponse({"profile": updated})


admin_routes = [
    Route("/api/admin/login", admin_login, methods=["POST"]),
    Route("/api/admin/me", admin_me, methods=["GET"]),
    Route("/api/admin/profile", admin_update_profile, methods=["PUT"]),
    Route("/api/admin/projects", admin_create_project, methods=["POST"]),
    Route("/api/admin/projects/{project_id:int}", admin_update_project, methods=["PUT"]),
    Route("/api/admin/projects/{project_id:int}", admin_delete_project, methods=["DELETE"]),
    Route("/api/admin/projects/upload-image", admin_upload_project_image, methods=["POST"]),
    Route("/api/admin/skills", admin_create_skill, methods=["POST"]),
    Route("/api/admin/skills/{skill_id:int}", admin_update_skill, methods=["PUT"]),
    Route("/api/admin/skills/{skill_id:int}", admin_delete_skill, methods=["DELETE"]),
    Route("/api/admin/certifications", admin_create_cert, methods=["POST"]),
    Route("/api/admin/certifications/{cert_id:int}", admin_update_cert, methods=["PUT"]),
    Route("/api/admin/certifications/{cert_id:int}", admin_delete_cert, methods=["DELETE"]),
    Route("/api/admin/certifications/upload-file", admin_upload_cert_file, methods=["POST"]),
    Route("/api/admin/resume/upload", admin_upload_resume, methods=["POST"]),
    Route("/api/admin/messages", admin_list_messages, methods=["GET"]),
    Route("/api/admin/messages/{msg_id:int}", admin_toggle_message_read, methods=["PATCH"]),
    Route("/api/admin/messages/{msg_id:int}", admin_delete_message, methods=["DELETE"]),
]
