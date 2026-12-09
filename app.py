from contextlib import asynccontextmanager
import uvicorn
from starlette.applications import Starlette
from starlette.middleware.cors import CORSMiddleware
from starlette.responses import FileResponse, JSONResponse
from starlette.routing import Mount, Route
from starlette.staticfiles import StaticFiles
import config
from database.db import db
from routes.public import public_routes
from routes.admin import admin_routes


@asynccontextmanager
async def lifespan(app: Starlette):
    db.init_schema_and_seed()
    yield


async def serve_index(request):
    return FileResponse(str(config.FRONTEND_DIR / "index.html"))


async def not_found(request, exc):
    if request.url.path.startswith("/api/"):
        return JSONResponse({"error": "Endpoint not found."}, status_code=404)
    return FileResponse(str(config.FRONTEND_DIR / "index.html"))


routes = [
    *public_routes,
    *admin_routes,
    Route("/", serve_index, methods=["GET"]),
    Mount("/uploads", StaticFiles(directory=str(config.UPLOAD_DIR)), name="uploads"),
    Mount("/assets", StaticFiles(directory=str(config.BASE_DIR / "assets")), name="assets"),
    Mount("/static", StaticFiles(directory=str(config.FRONTEND_DIR)), name="static"),
]

app = Starlette(
    debug=False,
    routes=routes,
    lifespan=lifespan,
    exception_handlers={404: not_found},
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


if __name__ == "__main__":
    uvicorn.run("app:app", host=config.HOST, port=config.PORT, reload=False)
