import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

UPLOAD_DIR = BASE_DIR / "uploads"
CERT_UPLOAD_DIR = UPLOAD_DIR / "certificates"
RESUME_UPLOAD_DIR = UPLOAD_DIR / "resume"
PROJECT_UPLOAD_DIR = UPLOAD_DIR / "projects"
FRONTEND_DIR = BASE_DIR / "frontend"

for _d in (CERT_UPLOAD_DIR, RESUME_UPLOAD_DIR, PROJECT_UPLOAD_DIR):
    _d.mkdir(parents=True, exist_ok=True)

# Database settings: 'auto' uses MySQL when configured/reachable and falls back to SQLite seamlessly
DB_BACKEND = os.getenv("DB_BACKEND", "auto").lower()
MYSQL_HOST = os.getenv("MYSQL_HOST", "127.0.0.1")
MYSQL_PORT = int(os.getenv("MYSQL_PORT", "3306"))
MYSQL_USER = os.getenv("MYSQL_USER", "root")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "rohit_portfolio")
SQLITE_PATH = Path(os.getenv("SQLITE_PATH", str(BASE_DIR / "database" / "portfolio.db")))

# Security & Admin defaults
SECRET_KEY = os.getenv("SECRET_KEY", "rohit-portfolio-dev-secret-change-in-production")
ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "Rohit@Admin2026")
TOKEN_MAX_AGE_SECONDS = int(os.getenv("TOKEN_MAX_AGE_SECONDS", str(7 * 24 * 3600)))

HOST = os.getenv("HOST", "127.0.0.1")
PORT = int(os.getenv("PORT", "8000"))
