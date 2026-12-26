from sqlalchemy.orm import Session
from app.models.expense import Expense

def create(db: Session, expense: Expense):
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense

def get_all(db: Session, user_id: int):
    return(db.query(Expense).filter(Expense.user_id == user_id).order_by(Expense.date.desc()).all())

def get_one(db: Session, expense_id: int, user_id: int):
    return(db.query(Expense).filter(Expense.id == expense_id, Expense.user_id==user_id).first())

def save(db: Session, expense: Expense):
    db.commit()
    db.refresh(expense)
    return expense

def delete(db: Session, expense: Expense):
    db.delete(expense)
    db.commit()
    