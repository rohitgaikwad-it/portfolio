import json
import sqlite3
from contextlib import contextmanager
import pymysql
import pymysql.cursors
import config
from auth import hash_password
from seed_data import PROFILE_SEED, PROJECTS_SEED, SKILLS_SEED, CERTIFICATIONS_SEED


class DatabaseManager:
    """Unified database abstraction supporting MySQL 8.0 (PyMySQL) and SQLite fallback."""

    def __init__(self):
        self.engine = self._detect_engine()

    def _detect_engine(self) -> str:
        if config.DB_BACKEND == "sqlite":
            return "sqlite"
        if config.DB_BACKEND == "mysql":
            self._ensure_mysql_database()
            return "mysql"
        # 'auto' mode: probe MySQL if password is set or server allows local auth
        try:
            self._ensure_mysql_database()
            return "mysql"
        except Exception:
            return "sqlite"

    def _ensure_mysql_database(self) -> None:
        conn = pymysql.connect(
            host=config.MYSQL_HOST,
            port=config.MYSQL_PORT,
            user=config.MYSQL_USER,
            password=config.MYSQL_PASSWORD,
            charset="utf8mb4",
            connect_timeout=2,
            autocommit=True,
        )
        try:
            with conn.cursor() as cur:
                cur.execute(
                    f"CREATE DATABASE IF NOT EXISTS `{config.MYSQL_DATABASE}` "
                    "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
                )
        finally:
            conn.close()

    @contextmanager
    def connection(self):
        if self.engine == "mysql":
            conn = pymysql.connect(
                host=config.MYSQL_HOST,
                port=config.MYSQL_PORT,
                user=config.MYSQL_USER,
                password=config.MYSQL_PASSWORD,
                database=config.MYSQL_DATABASE,
                charset="utf8mb4",
                cursorclass=pymysql.cursors.DictCursor,
                autocommit=False,
            )
            try:
                yield conn
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()
        else:
            config.SQLITE_PATH.parent.mkdir(parents=True, exist_ok=True)
            conn = sqlite3.connect(str(config.SQLITE_PATH), check_same_thread=False)
            conn.row_factory = sqlite3.Row
            try:
                yield conn
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def _adapt_sql(self, sql: str) -> str:
        return sql if self.engine == "mysql" else sql.replace("%s", "?")

    def fetch_all(self, sql: str, params: tuple = ()) -> list[dict]:
        q = self._adapt_sql(sql)
        with self.connection() as conn:
            cur = conn.cursor()
            cur.execute(q, params)
            rows = cur.fetchall()
            return [dict(r) for r in rows]

    def fetch_one(self, sql: str, params: tuple = ()) -> dict | None:
        q = self._adapt_sql(sql)
        with self.connection() as conn:
            cur = conn.cursor()
            cur.execute(q, params)
            row = cur.fetchone()
            return dict(row) if row else None

    def execute(self, sql: str, params: tuple = ()) -> int:
        q = self._adapt_sql(sql)
        with self.connection() as conn:
            cur = conn.cursor()
            cur.execute(q, params)
            return cur.lastrowid or cur.rowcount

    def init_schema_and_seed(self) -> None:
        """Create tables if missing and seed default portfolio data once."""
        auto_pk = (
            "INT AUTO_INCREMENT PRIMARY KEY"
            if self.engine == "mysql"
            else "INTEGER PRIMARY KEY AUTOINCREMENT"
        )
        engine_suffix = " ENGINE=InnoDB DEFAULT CHARSET=utf8mb4" if self.engine == "mysql" else ""

        ddl_statements = [
            f"""
            CREATE TABLE IF NOT EXISTS admin_users (
                id {auto_pk},
                username VARCHAR(100) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS portfolio_profile (
                id INT PRIMARY KEY,
                full_name VARCHAR(120) NOT NULL,
                headline VARCHAR(255) NOT NULL,
                subtitle VARCHAR(255) NOT NULL,
                role_title VARCHAR(255) NOT NULL,
                location VARCHAR(150) NOT NULL,
                email VARCHAR(150) NOT NULL,
                github_url VARCHAR(255) NOT NULL,
                linkedin_url VARCHAR(255) NOT NULL,
                summary TEXT NOT NULL,
                career_objective TEXT NOT NULL,
                education_json TEXT NOT NULL,
                experience_json TEXT NOT NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS projects (
                id {auto_pk},
                title VARCHAR(200) NOT NULL,
                category VARCHAR(100) NOT NULL,
                image_url VARCHAR(500) NOT NULL,
                gallery_images_json TEXT NOT NULL,
                description TEXT NOT NULL,
                business_problem TEXT NOT NULL,
                objectives_json TEXT NOT NULL,
                technologies_json TEXT NOT NULL,
                key_features_json TEXT NOT NULL,
                insights_outcomes_json TEXT NOT NULL,
                github_url VARCHAR(500) DEFAULT '',
                linkedin_url VARCHAR(500) DEFAULT '',
                live_url VARCHAR(500) DEFAULT '',
                has_interactive_chart TINYINT DEFAULT 0,
                display_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS skills (
                id {auto_pk},
                name VARCHAR(120) NOT NULL,
                category VARCHAR(100) NOT NULL,
                proficiency INT NOT NULL DEFAULT 80,
                icon_key VARCHAR(60) DEFAULT 'code',
                display_order INT DEFAULT 0
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS certifications (
                id {auto_pk},
                title VARCHAR(220) NOT NULL,
                issuer VARCHAR(180) NOT NULL,
                issue_date VARCHAR(100) NOT NULL,
                credential_id VARCHAR(120) DEFAULT '',
                description TEXT NOT NULL,
                file_url VARCHAR(500) DEFAULT '',
                file_type VARCHAR(30) DEFAULT 'pdf',
                linkedin_url VARCHAR(500) DEFAULT '',
                github_url VARCHAR(500) DEFAULT '',
                category VARCHAR(80) DEFAULT 'Certification',
                display_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS resumes (
                id {auto_pk},
                filename VARCHAR(255) NOT NULL,
                file_url VARCHAR(500) NOT NULL,
                file_size INT DEFAULT 0,
                is_active TINYINT DEFAULT 1,
                uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
            f"""
            CREATE TABLE IF NOT EXISTS contact_messages (
                id {auto_pk},
                full_name VARCHAR(150) NOT NULL,
                email VARCHAR(180) NOT NULL,
                subject VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                is_read TINYINT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ){engine_suffix}
            """,
        ]

        with self.connection() as conn:
            cur = conn.cursor()
            for stmt in ddl_statements:
                cur.execute(stmt)

        self._ensure_column("projects", "linkedin_url", "VARCHAR(500) DEFAULT ''")
        self._ensure_column("projects", "gallery_images_json", "TEXT")
        self._ensure_column("certifications", "linkedin_url", "VARCHAR(500) DEFAULT ''")
        self._ensure_column("certifications", "github_url", "VARCHAR(500) DEFAULT ''")

        self._seed_defaults()

    def _ensure_column(self, table: str, column: str, definition: str) -> None:
        """Add missing columns safely on existing SQLite or MySQL databases."""
        if self.engine == "mysql":
            exists = self.fetch_one(
                """
                SELECT COUNT(*) AS cnt
                FROM INFORMATION_SCHEMA.COLUMNS
                WHERE TABLE_SCHEMA = %s AND TABLE_NAME = %s AND COLUMN_NAME = %s
                """,
                (config.MYSQL_DATABASE, table, column),
            )
            if exists and exists["cnt"] > 0:
                return
        else:
            cols = self.fetch_all(f"PRAGMA table_info({table})")
            if any(c["name"] == column for c in cols):
                return

        self.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")

    def _seed_defaults(self) -> None:
        # 1. Admin user
        if not self.fetch_one("SELECT id FROM admin_users WHERE username = %s", (config.ADMIN_USERNAME,)):
            self.execute(
                "INSERT INTO admin_users (username, password_hash) VALUES (%s, %s)",
                (config.ADMIN_USERNAME, hash_password(config.ADMIN_PASSWORD)),
            )

        # 2. Profile
        if not self.fetch_one("SELECT id FROM portfolio_profile WHERE id = 1"):
            self.execute(
                """
                INSERT INTO portfolio_profile (
                    id, full_name, headline, subtitle, role_title, location, email,
                    github_url, linkedin_url, summary, career_objective, education_json, experience_json
                ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    PROFILE_SEED["id"],
                    PROFILE_SEED["full_name"],
                    PROFILE_SEED["headline"],
                    PROFILE_SEED["subtitle"],
                    PROFILE_SEED["role_title"],
                    PROFILE_SEED["location"],
                    PROFILE_SEED["email"],
                    PROFILE_SEED["github_url"],
                    PROFILE_SEED["linkedin_url"],
                    PROFILE_SEED["summary"],
                    PROFILE_SEED["career_objective"],
                    json.dumps(PROFILE_SEED["education"]),
                    json.dumps(PROFILE_SEED["experience"]),
                ),
            )

        # 3. Projects
        if self.fetch_one("SELECT COUNT(*) AS cnt FROM projects")["cnt"] == 0:
            for p in PROJECTS_SEED:
                self.execute(
                    """
                    INSERT INTO projects (
                        title, category, image_url, gallery_images_json, description, business_problem,
                        objectives_json, technologies_json, key_features_json,
                        insights_outcomes_json, github_url, linkedin_url, live_url,
                        has_interactive_chart, display_order
                    ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        p["title"],
                        p["category"],
                        p["image_url"],
                        json.dumps(p.get("gallery_images") or [p["image_url"]]),
                        p["description"],
                        p["business_problem"],
                        json.dumps(p["objectives"]),
                        json.dumps(p["technologies"]),
                        json.dumps(p["key_features"]),
                        json.dumps(p["insights_outcomes"]),
                        p["github_url"],
                        p.get("linkedin_url", ""),
                        p["live_url"],
                        p["has_interactive_chart"],
                        p["display_order"],
                    ),
                )

        # 4. Skills
        if self.fetch_one("SELECT COUNT(*) AS cnt FROM skills")["cnt"] == 0:
            for s in SKILLS_SEED:
                self.execute(
                    "INSERT INTO skills (name, category, proficiency, icon_key, display_order) VALUES (%s, %s, %s, %s, %s)",
                    (s["name"], s["category"], s["proficiency"], s["icon_key"], s["display_order"]),
                )

        # 5. Certifications
        if self.fetch_one("SELECT COUNT(*) AS cnt FROM certifications")["cnt"] == 0:
            for c in CERTIFICATIONS_SEED:
                self.execute(
                    """
                    INSERT INTO certifications (
                        title, issuer, issue_date, credential_id, description,
                        file_url, file_type, linkedin_url, github_url, category, display_order
                    ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        c["title"],
                        c["issuer"],
                        c["issue_date"],
                        c["credential_id"],
                        c["description"],
                        c["file_url"],
                        c["file_type"],
                        c.get("linkedin_url", ""),
                        c.get("github_url", ""),
                        c["category"],
                        c["display_order"],
                    ),
                )

        # 6. Active Resume
        if self.fetch_one("SELECT COUNT(*) AS cnt FROM resumes")["cnt"] == 0:
            resume_file = config.RESUME_UPLOAD_DIR / "Rohit_Resume.pdf"
            size = resume_file.stat().st_size if resume_file.exists() else 0
            self.execute(
                "INSERT INTO resumes (filename, file_url, file_size, is_active) VALUES (%s, %s, %s, 1)",
                ("Rohit_Resume.pdf", "/uploads/resume/Rohit_Resume.pdf", size),
            )


db = DatabaseManager()
