# Execution Steps

Complete guide to set up and run the Flowbill application locally.

---

## Step 1 — Database Setup (XAMPP MySQL)

1. Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Open your browser and go to `http://localhost/phpmyadmin`.
3. Click the **SQL** tab at the top.
4. Open `backend/schema.sql`, copy the contents, paste into the SQL query box, and click **Go**.
   - This creates the `receipt_ai` database and the `receipts` table.

---

## Step 2 — Backend Setup (FastAPI)

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   ```bash
   # Create
   python -m venv venv

   # Activate (Windows)
   venv\Scripts\activate

   # Activate (macOS/Linux)
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Copy `.env.example` to `.env` and fill in your details:
   ```bash
   copy .env.example .env        # Windows
   cp .env.example .env          # macOS/Linux
   ```
   - `GEMINI_API_KEY`: Your Google Gemini API key — can get it from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Database credentials for your local XAMPP MySQL setup (default XAMPP: user `root`, no password).

5. Make sure your XAMPP MySQL database is running and you have executed `schema.sql` (Step 1).

6. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

7. Verify the backend is running:
   - Health check: `http://localhost:8000/health`
   - API docs: `http://localhost:8000/docs`

---

## Step 3 — Frontend Setup (Next.js)

1. Open a **new** terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Ensure you have **Node.js** installed (v18 or higher).

3. Install dependencies:
   ```bash
   npm install
   ```

4. Copy `.env.local.example` to `.env.local`:
   ```bash
   copy .env.local.example .env.local        # Windows
   cp .env.local.example .env.local          # macOS/Linux
   ```
   - Confirm it contains: `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`

5. Start the Next.js development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Quick Reference

| Service | URL | Command |
|---|---|---|
| Frontend | `http://localhost:3000` | `npm run dev` (from `frontend/`) |
| Backend | `http://localhost:8000` | `uvicorn main:app --reload` (from `backend/`) |
| API Docs | `http://localhost:8000/docs` | — |
| phpMyAdmin | `http://localhost/phpmyadmin` | Start XAMPP Apache + MySQL |
