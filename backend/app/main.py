from fastapi import FastAPI, Depends
from .core.database import Base, engine, get_db
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.models import expense, user
from app.schemas.expense import ExpenseIn
from app.routers import auth, expenses, budget
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://127.0.0.1:5500", "http://localhost:5500"],
    allow_methods = ["*"],
    allow_headers = ["*"]
)

@app.get("/")
def greeting():
    return {"message": "Hello World!"}

@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    result = db.execute(text("select 1"))
    return {"database": "connected"}

@app.post("/test")
def test(data: ExpenseIn):
    return data
    
app.include_router(auth.router)
app.include_router(expenses.router)
app.include_router(budget.router)