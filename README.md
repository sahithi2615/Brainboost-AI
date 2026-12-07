# BrainBoost AI

A Flask + PostgreSQL brain-training website with Arithmetic, Reasoning, Memory and Puzzles challenges, XP, levels, badges, a leaderboard and recent activity.

## Run locally

1. Install Python 3.10+.
2. Create and activate a virtual environment.
3. Install dependencies:
   `python -m pip install -r requirements.txt`
4. Create a PostgreSQL database and set `DATABASE_URL` and `SECRET_KEY`.
5. Run `python app.py`.
6. Open `http://127.0.0.1:5000`.

PowerShell example (replace the URL with your own PostgreSQL connection string):
```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
$env:SECRET_KEY="a-long-random-secret"
python app.py
```

## Deploy free on Render

1. Push the contents of this project folder to a GitHub repository (do not upload `.env`, passwords, or `venv`).
2. In Render, create a **Free Web Service** and connect the repository.
3. Build command: `pip install -r requirements.txt`
4. Start command: `python -c "from app import init_db; init_db()" && gunicorn app:app`
5. Add environment variable `DATABASE_URL` using the PostgreSQL database's **Internal Database URL** (if web service and database are in the same Render region).
6. Add `SECRET_KEY` with a long random value. Render may generate one automatically.
7. Deploy. The first start creates the required tables.

## Important free-plan note

Render's free PostgreSQL database is temporary and expires after 30 days. Free web services can also spin down when idle. This is suitable for a short college demonstration, not permanent production storage. Keep a backup of any project data you need.

## Project notes

- The question generator is rule-based and creates questions dynamically; it is not a trained machine-learning model and does not call an external AI service.
- Memory sequences are hidden after the display timer.
- Passwords are stored as secure password hashes.
- Never commit a real `.env` file, database URL, or password to GitHub.
