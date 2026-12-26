# Expense Tracker
Track daily expenses against a monthly budget.

**Tech:** FastAPI, MySQL, SQLAlchemy, JWT, HTML, CSS, JavaScript, Bootstrap

## Run
1. Create a MySQL database named `expense_tracker`
2. `cd backend`
3. `python -m venv venv`, then `venv\Scripts\activate`
4. `pip install -r requirements.txt`
5. Copy `.env.example` to `.env` and add your values
6. `uvicorn app.main:app --reload`
7. In a second terminal: `cd frontend`, then `python -m http.server 5500`
8. Open http://127.0.0.1:5500/login.html