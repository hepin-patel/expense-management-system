from sqlalchemy.orm import Session
from app.models.user import User
from app.repositories import user_repository

def get_budget(user: User):
    return{"amount": user.budget}

def set_budget(db: Session, user: User, amount: float):
    user = user_repository.update_budget(db, user, amount)
    return {"amount": user.budget}