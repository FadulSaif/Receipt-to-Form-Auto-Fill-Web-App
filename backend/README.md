# Backend for Receipt-to-Form Auto-Fill

This is the FastAPI backend for the Receipt-to-Form Auto-Fill Web App.

## Setup Instructions (Local)

1. Ensure you have Python installed.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # On Windows
   # or
   source venv/bin/activate      # On macOS/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy `.env.example` to `.env` and fill in your details:
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - Database credentials for your local XAMPP MySQL setup.
5. Make sure your XAMPP MySQL database is running and you have executed `schema.sql`.
6. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
7. Access API documentation at `http://localhost:8000/docs`.
