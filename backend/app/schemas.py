
from pydantic import BaseModel, EmailStr
from datetime import date


class MemberCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    date_of_birth: date
    gender: str
    fitness_goal: str
    membership_plan: str
    password: str


class MemberResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: str
    membership_plan: str

    model_config = {"from_attributes": True}


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    full_name: str

class MemberProfile(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: str
    date_of_birth: date
    gender: str
    fitness_goal: str
    membership_plan: str

    model_config = {"from_attributes": True}

class AdminLoginRequest(BaseModel):
    email: EmailStr
    password: str

class MemberUpdate(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    membership_plan: str