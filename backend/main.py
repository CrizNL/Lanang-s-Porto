from datetime import datetime, timezone
import os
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

default_sqlite = "sqlite:////tmp/portfolio.db" if os.environ.get("VERCEL") else "sqlite:///./portfolio.db"
DATABASE_URL = os.environ.get("DATABASE_URL", default_sqlite)
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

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


@app.get("/health")
def health_check():
    return {"status": "ok", "owner": "I Gusti Lanang Gandhi Ananggadhipa"}


@app.post("/contact")
def submit_contact(req: ContactRequest, db: Session = Depends(get_db)):
    try:
        new_msg = ContactMessage(
            name=req.name.strip(),
            email=str(req.email).strip(),
            message=req.message.strip(),
        )
        db.add(new_msg)
        db.commit()
        db.refresh(new_msg)
        return {"status": "success", "id": new_msg.id}
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to save contact message") from exc
