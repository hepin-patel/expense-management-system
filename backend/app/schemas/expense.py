import datetime
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field

Category = Literal["Food", "travel", "Rent", "Shoping", "Bills", "Health", "other"]

class ExpenseIn(BaseModel):
    title: str = Field(min_length=1, max_lenth=100)
    amount: float = Field(gt=0, lt=99999999)
    category: Category
    date: datetime.date = Field(default_factory=datetime.date.today)
    note: str = Field(default="", max_length=255)

class ExpenseOut(ExpenseIn):
    model_config = ConfigDict(from_attributes=True)

    id:int

class Budget(BaseModel):
    amount: float = Field(ge=0, lt=99999999)