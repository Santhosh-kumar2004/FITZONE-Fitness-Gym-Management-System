from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import engine, Base, get_db
from app import models, schemas
from fastapi.middleware.cors import CORSMiddleware
from app.security import hash_password
from app.auth import authenticate_user, create_access_token
from app.auth import get_current_user
import os
import secrets
from dotenv import load_dotenv
from app.schemas import AdminLoginRequest
from app.auth import get_current_admin

load_dotenv()

app = FastAPI(
    title="FITZONE API",
    description="Fitness and Gym Management System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "https://fitzone-fitness-gym-management-syst.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Welcome to FITZONE API",
        "status": "Backend is running successfully"
    }


@app.post("/members/register", response_model=schemas.MemberResponse)
def register_member(
    member: schemas.MemberCreate,
    db: Session = Depends(get_db)
):
    existing_member = db.query(models.Member).filter(
        models.Member.email == member.email
    ).first()

    if existing_member:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    member_data = member.model_dump(exclude={"password"})

    new_member = models.Member(
        **member_data,
        password_hash=hash_password(member.password)
    )

    db.add(new_member)
    db.commit()
    db.refresh(new_member)

    return new_member


@app.post("/auth/login", response_model=schemas.TokenResponse)
def login(
    credentials: schemas.LoginRequest,
    db: Session = Depends(get_db)
):
    user = authenticate_user(
        db,
        credentials.email,
        credentials.password
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": user.email}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "full_name": user.full_name
    }

@app.get("/members/me", response_model=schemas.MemberProfile)
def get_my_profile(
    current_user: models.Member = Depends(get_current_user)
):
    return current_user

@app.get("/members")
def get_members(
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin)
):
    members = db.query(models.Member).all()

    return [
        {
            "id": member.id,
            "full_name": member.full_name,
            "email": member.email,
            "phone": member.phone,
            "membership_plan": member.membership_plan
        }
        for member in members
    ]

@app.post("/admin/login")
def admin_login(credentials: AdminLoginRequest):

    admin_email = os.getenv("ADMIN_EMAIL")
    admin_password = os.getenv("ADMIN_PASSWORD")

    email_valid = (
        admin_email is not None
        and secrets.compare_digest(
            credentials.email,
            admin_email
        )
    )

    password_valid = (
        admin_password is not None
        and secrets.compare_digest(
            credentials.password,
            admin_password
        )
    )

    if not email_valid or not password_valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid admin credentials"
        )

    access_token = create_access_token(
        data={
            "sub": admin_email,
            "role": "admin"
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "full_name": "FITZONE Admin"
    }
@app.delete("/members/{member_id}")
def delete_member(
    member_id: int,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin)
):
    member = db.query(models.Member).filter(
        models.Member.id == member_id
    ).first()

    if not member:
        raise HTTPException(
            status_code=404,
            detail="Member not found"
        )

    db.delete(member)
    db.commit()

    return {
        "message": "Member deleted successfully"
    }
@app.put("/members/{member_id}")
def update_member(
    member_id: int,
    member_data: schemas.MemberUpdate,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin)
):
    member = db.query(models.Member).filter(
        models.Member.id == member_id
    ).first()

    if not member:
        raise HTTPException(
            status_code=404,
            detail="Member not found"
        )

    existing_email = db.query(models.Member).filter(
        models.Member.email == member_data.email,
        models.Member.id != member_id
    ).first()

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    member.full_name = member_data.full_name
    member.email = member_data.email
    member.phone = member_data.phone
    member.membership_plan = member_data.membership_plan

    db.commit()
    db.refresh(member)

    return {"message": "Member updated successfully"}