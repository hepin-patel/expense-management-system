from sqlalchemy import Column, Date, ForeignKey, Integer, Numeric, String
import datetime
from app.core.database import Base


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    title = Column(String(100), nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    category = Column(String(30), nullable=False)
    date = Column(Date, nullable=False, default=datetime.date.today)
    note = Column(String(255), nullable=False, default="")