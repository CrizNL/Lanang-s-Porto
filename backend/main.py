from datetime import datetime, timezone
import json
import os
import urllib.error
import urllib.request

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from sqlalchemy import Column, DateTime, Integer, String, Text, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

app = FastAPI(title="I Gusti Lanang Gandhi Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "").strip()
RAW_DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()

if RAW_DATABASE_URL:
    DATABASE_URL = (
        RAW_DATABASE_URL.replace("postgres://", "postgresql://", 1)
        if RAW_DATABASE_URL.startswith("postgres://")
        else RAW_DATABASE_URL
    )
elif os.environ.get("VERCEL"):
    DATABASE_URL = "sqlite:////tmp/portfolio.db"
else:
    DATABASE_URL = "sqlite:///./portfolio.db"

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class ContactMessage(Base):
    __tablename__ = "contact_messages"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), index=True, nullable=False)
    email = Column(String(180), nullable=False)
    message = Column(Text, nullable=False)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))


if not (SUPABASE_URL and SUPABASE_KEY and not RAW_DATABASE_URL):
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class ContactRequest(BaseModel):
    name: str
    email: str
    message: str

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        cleaned = value.strip()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Invalid email address")
        return cleaned


def insert_via_supabase_rest(name: str, email: str, message: str) -> None:
    endpoint = f"{SUPABASE_URL}/rest/v1/contact_messages"
    payload = json.dumps({"name": name, "email": email, "message": message}).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=payload,
        method="POST",
        headers={
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": f"Bearer {SUPABASE_KEY}",
            "Prefer": "return=minimal",
        },
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        if resp.status not in (200, 201, 204):
            raise RuntimeError(f"Supabase REST returned status {resp.status}")


@app.get("/health")
def health_check():
    storage = (
        "postgres"
        if RAW_DATABASE_URL
        else ("supabase_rest" if (SUPABASE_URL and SUPABASE_KEY) else "sqlite")
    )
    return {
        "status": "ok",
        "owner": "I Gusti Lanang Gandhi Ananggadhipa",
        "storage": storage,
    }


@app.post("/contact")
def submit_contact(req: ContactRequest, db: Session = Depends(get_db)):
    name = req.name.strip()
    email = req.email.strip()
    message = req.message.strip()

    if not name or not message:
        raise HTTPException(status_code=400, detail="Name and message are required")

    if SUPABASE_URL and SUPABASE_KEY and not RAW_DATABASE_URL:
        try:
            insert_via_supabase_rest(name, email, message)
            return {"status": "success", "storage": "supabase"}
        except (urllib.error.URLError, urllib.error.HTTPError, RuntimeError) as exc:
            raise HTTPException(status_code=500, detail="Failed to save contact message to Supabase") from exc

    try:
        new_msg = ContactMessage(name=name, email=email, message=message)
        db.add(new_msg)
        db.commit()
        db.refresh(new_msg)
        return {"status": "success", "id": new_msg.id, "storage": "sqlalchemy"}
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to save contact message") from exc
