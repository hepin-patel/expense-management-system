from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.expense import Expense
from app.repositories import expense_repository
from app.schemas.expense import ExpenseIn

def add_expense(db: Session, data: ExpenseIn, user_id: int):
    expense = Expense(**data.model_dump(), user_id=user_id)
    return expense_repository.create(db, expense)

def list_expenses(db: Session, user_id: int):
    return expense_repository.get_all(db,user_id)

def find_expense(db:Session, expense_id: int, user_id: int):
    expense = expense_repository.get_one(db, expense_id, user_id)
    if not expense:
        raise HTTPException(
            status_code = 404,
            detail      = "Expense not found"
        )
    return expense

def update_expense(db:Session, expense_id: int, user_id: int, data: ExpenseIn):
    print("user_id",user_id)
    expense = find_expense(db, expense_id, user_id)
    for key, value in data.model_dump().items():
        setattr(expense, key, value)
    return expense_repository.save(db, expense)

def delete_expense(db:Session, expense_id: int, user_id: int):
    expense = find_expense(db, expense_id, user_id)
    expense_repository.delete(db,expense)