# Receipt-to-Form Auto-Fill Web App (Flowbill)

A full-stack web application that allows users to upload receipt images, uses Google's Gemini Generative AI to extract key receipt fields, auto-fills an editable form, and saves the reviewed data into a MySQL database.

## 1. Project Overview
This project was built as an AI Intern Assessment. It demonstrates the ability to integrate modern frontend frameworks (Next.js), backend APIs (FastAPI), and AI models (Gemini) with a local MySQL database. The app features a clean SaaS-style interface, light and dark mode support, and drag-and-drop receipt uploading.

## 2. Features
- **AI-Powered Data Extraction:** Uses Gemini 1.5 Flash to automatically extract Merchant Name, Date, Total Amount, and Currency from receipt images.
- **Editable Auto-Fill Form:** Extracted data is not saved immediately; it is presented in a form for the user to review, edit, and validate.
- **Image Preview & Upload:** Drag-and-drop file uploader with image preview functionality.
- **Modern UI/UX:** Built with Tailwind CSS, supporting seamless Light/Dark mode transitions, loading states, and responsive design.
- **Receipt History:** View a table of all successfully saved receipts fetched from the database.

## 3. Tech Stack
- **Frontend:** Next.js (App Router), React, JavaScript, Tailwind CSS, `next-themes`, `lucide-react`
- **Backend:** Python, FastAPI, `google-generativeai`, `mysql-connector-python`, `python-dotenv`
- **Database:** MySQL (Local XAMPP support)

## 4. System Architecture
- **Frontend** runs on Next.js, calling the FastAPI backend.
- **Backend** processes requests, sends images to the Gemini API, parses the JSON response, and manages connections to the MySQL Database.

## 5. Application Flow
1. User opens the frontend web app and uploads a receipt image.
2. Frontend shows an image preview.
3. User clicks “Extract Data”.
4. Frontend sends the uploaded image to the FastAPI backend.
5. Backend sends the image to Gemini using a strict extraction prompt.
6. Gemini returns structured JSON.
7. Backend validates and returns the extracted fields to the frontend.
8. Frontend auto-fills the editable form.
9. User reviews and edits the fields if needed.
10. User clicks “Submit” and frontend sends final reviewed data to backend.
11. Backend saves it into MySQL.
12. Frontend shows a success message and displays saved receipts in a table.

## 6. Folder Structure
```text
receipt-to-form-app/
├── frontend/             # Next.js Application
│   ├── app/              # App router (page.jsx, layout.jsx, globals.css)
│   ├── components/       # Reusable UI components
│   ├── lib/              # API connection logic
│   └── .env.local.example
├── backend/              # FastAPI Application
│   ├── main.py           # API endpoints
│   ├── ai_extractor.py   # Gemini API integration
│   ├── database.py       # MySQL connection
│   ├── schemas.py        # Pydantic models
│   ├── schema.sql        # Database initialization script
│   └── .env.example
└── README.md
```

## 7. Database Setup with XAMPP MySQL
1. Start **Apache** and **MySQL** from your XAMPP Control Panel.
2. Open your browser and go to `http://localhost/phpmyadmin`.
3. Create a new database named `receipt_ai` or simply run the provided SQL script.
4. To run the script, open `backend/schema.sql`, copy the contents, paste it into the SQL tab in phpMyAdmin, and click "Go".

## 8. Environment Variables
You need to set up environment variables for both the backend and frontend.

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=receipt_ai
DB_PORT=3306
FRONTEND_URL=http://localhost:3000
```

### Frontend (`frontend/.env.local`)
Copy `frontend/.env.local.example` to `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 9. How to Run Backend Locally
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # On Windows
   # or source venv/bin/activate # On macOS/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will be running at `http://localhost:8000`.

## 10. How to Run Frontend Locally
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   The frontend will be running at `http://localhost:3000`.

## 11. API Endpoints
- `GET /health` - Check if the backend is running.
- `POST /extract` - Accepts a receipt image upload and returns extracted JSON data.
- `POST /receipts` - Saves reviewed receipt data into MySQL.
- `GET /receipts` - Fetches saved receipts.
- Interactive API Docs available at: `http://localhost:8000/docs`

## 12. How Autofill Works
The app does not use the AI output to submit to the database immediately. Instead:
1. The backend uses a highly constrained system prompt directing Gemini to return *only* a specific JSON structure.
2. The `POST /extract` endpoint returns this JSON object to the Next.js frontend.
3. The frontend populates a React state object (`formData`), which binds to controlled `<input>` elements.
4. The user has full control to modify this state before submitting the final version.

## 13. Testing Checklist
- [x] Upload receipt image.
- [x] Preview appears.
- [x] Extract button works.
- [x] AI returns merchant name, date, total amount, and currency.
- [x] Form is editable.
- [x] Submit saves data to MySQL.
- [x] Saved receipt appears in table.
- [x] Error handling works (e.g. invalid file, missing AI key).
- [x] Dark mode works.
- [x] Light mode works.
- [x] Mobile layout works.

## 14. Deployment Notes
- **Frontend (Vercel):** The frontend can be easily deployed on Vercel by linking the GitHub repository. Remember to add `NEXT_PUBLIC_API_URL` to your Vercel project environment variables pointing to the live backend URL.
- **Backend (Render/Railway):** The FastAPI backend is ready for deployment on platforms like Render or Railway. Set your Python version, start command (`uvicorn main:app --host 0.0.0.0 --port $PORT`), and environment variables (Gemini key, DB credentials).
- **Database:** Local XAMPP MySQL is *only* for local development. For the live backend to work, you must set up a hosted MySQL database (e.g., Aiven, PlanetScale, DigitalOcean) and update the `DB_*` environment variables in your hosting dashboard. Localhost connections will not work from deployed cloud services.

## 15. Future Live Demo Link
**Frontend Live Demo:**
[Add Vercel link here later]

**Backend Live API:**
[Add Render/Railway link here later]

## 16. Limitations
- AI extraction accuracy heavily depends on the clarity of the uploaded image.
- `mysql-connector-python` is used synchronously. For extremely high concurrency, an asynchronous ORM/driver might be needed in the future.

## 17. Future Improvements
- Implement an async database driver for better FastAPI performance.
- Add user authentication (e.g., Clerk or NextAuth) so users can manage their own private receipts.
- Add support for extracting line items (sub-items) instead of just the total amount.
- Add exporting capabilities (CSV, PDF) for the receipt history.
