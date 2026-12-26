from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.core.security import hash_password, create_token, verify_password
from app.models.user import User
from app.repositories import user_repository
from app.schemas.user import UserCreate, UserLogin

def register(db: Session, data: UserCreate):
    email = data.email.lower()
    if user_repository.get_by_email(db,email):
        raise HTTPException(status_code=400, detail="Email is already registered")

    user = User(name=data.name, email=email, password_hash=hash_password(data.password))
    return user_repository.create(db,user)

def login(db: Session, data: UserLogin):
    user = user_repository.get_by_email(db, data.email.lower())
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return{
        "access_token": create_token(user.id),
        "user": {"name": user.name, "email": user.email}
    }