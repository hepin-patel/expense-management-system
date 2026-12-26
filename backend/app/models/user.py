from sqlalchemy import Column, String, Integer, Numeric
from pydantic import BaseModel, EmailStr, Field

from app.core.database import Base

class User(Base):
    __tablename__ = "users"
    
    id            = Column(Integer, primary_key=True, autoincrement=True)
    name          = Column(String(100), nullable=False)
    email         = Column(String(255), unique=True ,nullable=False)
    password_hash = Column(String(255), nullable=False)
    budget        = Column(Numeric(10,2), nullable=False, default=0)    