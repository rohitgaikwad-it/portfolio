# Rohit Gaikwad — Data Analyst Portfolio

A full-stack, database-driven Data Analyst portfolio built with **React 18 + Tailwind CSS + Chart.js** on the frontend and **Python (Starlette/Uvicorn + Pydantic + PyMySQL + Argon2)** on the backend, featuring dark/light themes, interactive Farm Dashboard data visualizations, verified certifications, live PDF resume preview/upload, a validated contact form, and a secure Admin Dashboard.

## Included Assets & Certificates
All uploaded certificates, resume, and the Farm Dashboard Excel dataset are bundled in `uploads/`:
- `uploads/certificates/knowletive-internship-certificate.jpg` — Knowletive Services Internship Certificate
- `uploads/certificates/knowletive-internship-offer-letter.png` — Knowletive Services Internship Offer Letter
- `uploads/certificates/tcs-ion-ai-foundation.jpg` — TCS iON Career Edge AI Foundation
- `uploads/certificates/tech-expo-2026.jpg` — TECH EXPO-2026 Project Competition Certificate
- `uploads/certificates/icete-2026-conference.jpg` — ICETE 2026 Conference Paper Certificate
- `uploads/resume/Rohit_Resume.pdf` — Latest Resume PDF
- `uploads/projects/farm-dashboard.png` & `farm-dashboard-data.xlsx` — Real data visualization generated from `c data.xlsx`

## Quick Start

1. **Optional: Configure MySQL 8.0**
   Copy `.env.example` to `.env` and fill in your MySQL credentials (`MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`), or run `database/schema.sql`.
   > When `DB_BACKEND=auto` (default), the server automatically connects to MySQL if reachable, or falls back seamlessly to local SQLite (`database/portfolio.db`) with zero setup!

2. **Run the Server**
   ```bash
   python app.py
   ```
   Open **http://127.0.0.1:8000** in your browser.

3. **Admin Dashboard Login**
   Click **Admin** in the top navigation bar:
   - Default Username: `admin`
   - Default Password: `Rohit@Admin2026` (override via `.env` `ADMIN_PASSWORD`)
