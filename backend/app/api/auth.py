from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User
import random

router = APIRouter(prefix="/api/auth", tags=["auth"])

class PhoneAuth(BaseModel):
    phone: str

class OTPVerify(BaseModel):
    phone: str
    otp: str
    name: str = None
    village: str = None
    language: str = "en"

# Mocked memory storage for OTPs
otp_store = {}

@router.post("/request-otp")
def request_otp(data: PhoneAuth):
    # For demo purposes, we'll use a fixed OTP or just log it
    otp = "123456"
    otp_store[data.phone] = otp
    print(f"OTP for {data.phone}: {otp}")
    return {"message": "OTP sent successfully"}

@router.post("/verify-otp")
def verify_otp(data: OTPVerify, db: Session = Depends(get_db)):
    if data.phone in otp_store and otp_store[data.phone] == data.otp:
        # Check if user exists, else create
        user = db.query(User).filter(User.phone == data.phone).first()
        if not user:
            user = User(
                phone=data.phone,
                name=data.name or "Farmer",
                village=data.village or "Unknown",
                language_pref=data.language
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        # In real app, return JWT. For now, just user details.
        return {
            "id": user.id,
            "name": user.name,
            "phone": user.phone,
            "village": user.village,
            "language": user.language_pref,
            "token": "mock-jwt-token-for-demo"
        }
    else:
        raise HTTPException(status_code=400, detail="Invalid OTP")
