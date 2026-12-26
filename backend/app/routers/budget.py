from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.expense import Budget
from app.services import budget_service

router = APIRouter(prefix="/api/budget",tags=["budget"])

@router.get("", response_model=Budget)
def get_budget(user: User = Depends(get_current_user)):
    return budget_service.get_budget(user)

@router.put("", response_model=Budget)
def set_budget(
    data: Budget,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return budget_service.set_budget(db, user, data.amount)