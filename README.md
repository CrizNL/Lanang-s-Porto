# Portfolio Website — I Gusti Lanang Gandhi Ananggadhipa

Bilingual (**EN / ID**) **Kinetic Noir** portfolio web application built with **React 19 + Vite + Tailwind CSS v4 + Framer Motion + Recharts** and an optional **FastAPI + SQLAlchemy** contact backend, following the `Arch-01` & `Design-01/02` specifications.

## Quick Start

### Frontend (Vite + React + Tailwind v4)
```bash
cd frontend
npm install
npm run dev
```

### Production Build & Lint
```bash
cd frontend
npm run lint
npm run build
```

### Optional Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Set `DATABASE_URL` in production (Vercel / Supabase PostgreSQL); locally it defaults to SQLite (`portfolio.db`).
