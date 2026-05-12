# Flowbill — Receipt-to-Form Auto-Fill Web App

A full-stack web application that allows users to upload receipt images, uses **Google's Gemini AI** to extract key receipt fields, auto-fills an editable form for review, and saves the confirmed data into a **MySQL** database.

> Built as an **AI Intern Assessment** project demonstrating integration of modern frontend frameworks, backend APIs, and generative AI.

---

## Table of Contents

1. [Project Status](#1-project-status)
2. [Features](#2-features)
3. [Tech Stack](#3-tech-stack)
4. [System Architecture](#4-system-architecture)
5. [Application Flow](#5-application-flow)
6. [Folder Structure](#6-folder-structure)
7. [Prerequisites](#7-prerequisites)
8. [Getting Started](#8-getting-started)
   - [Database Setup](#81-database-setup-xampp-mysql)
   - [Backend Setup](#82-backend-setup-fastapi)
   - [Frontend Setup](#83-frontend-setup-nextjs)
9. [Environment Variables](#9-environment-variables)
10. [API Endpoints](#10-api-endpoints)
11. [How Autofill Works](#11-how-autofill-works)
12. [Testing Checklist](#12-testing-checklist)
13. [Deployment Notes](#13-deployment-notes)
14. [Known Limitations](#14-known-limitations)
15. [Future Improvements](#15-future-improvements)

---

## 1. Project Status

| Milestone | Status |
|---|---|
| Project scaffolding (Next.js + FastAPI) | ✅ Complete |
| Frontend UI (upload, form, history table) | ✅ Complete |
| Light / Dark mode toggle | ✅ Complete |
| Responsive mobile layout | ✅ Complete |
| Backend API endpoints | ✅ Complete |
| Gemini AI receipt extraction | ✅ Complete |
| MySQL database integration | ✅ Complete |
| Editable auto-fill form with validation | ✅ Complete |
| Receipt history table | ✅ Complete |
| Error handling & edge cases | ✅ Complete |
| Deployment (Vercel + hosted backend) | 🔲 Not started |
| User authentication | 🔲 Not started |
| Line-item extraction | 🔲 Not started |
| Export to CSV / PDF | 🔲 Not started |

> **Current state:** The application is fully functional locally. All core features (upload → AI extraction → review → save → view history) are working end-to-end.

---

## 2. Features

- **AI-Powered Data Extraction** — Uses Gemini 2.5 Flash to automatically extract Merchant Name, Date, Total Amount, and Currency from receipt images.
- **Editable Auto-Fill Form** — Extracted data is presented in a form for the user to review, edit, and validate before saving.
- **Image Preview & Drag-and-Drop Upload** — Drag-and-drop or click-to-upload with instant image preview.
- **Modern UI/UX** — Built with Tailwind CSS, supporting seamless Light/Dark mode transitions, loading states, and responsive design.
- **Receipt History** — View a table of all successfully saved receipts fetched from the database in reverse chronological order.
- **Error Handling** — Graceful error messages for invalid files, missing API keys, AI failures, and database connection issues.

---

## 3. Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS 4, `next-themes`, `lucide-react` |
| **Backend** | Python, FastAPI, `google-genai`, `mysql-connector-python`, `python-dotenv`, Pydantic |
| **AI Model** | Google Gemini 2.5 Flash (via `google-genai` SDK) |
| **Database** | MySQL (Local XAMPP for development) |

---

## 4. System Architecture

```
┌─────────────────────┐        ┌─────────────────────┐        ┌─────────────┐
│                     │        │                     │        │             │
│  Next.js Frontend   │◄──────►│  FastAPI Backend     │◄──────►│  MySQL DB   │
│  (localhost:3000)   │  REST  │  (localhost:8000)    │  SQL   │  (XAMPP)    │
│                     │        │                     │        │             │
└─────────────────────┘        └────────┬────────────┘        └─────────────┘
                                        │
                                        │ API Call
                                        ▼
                               ┌─────────────────────┐
                               │  Google Gemini AI    │
                               │  (gemini-2.5-flash)  │
                               └─────────────────────┘
```

- **Frontend** sends receipt images to the backend via REST API.
- **Backend** forwards images to the Gemini API, parses the structured JSON response, and manages MySQL database connections.
- **Database** stores confirmed receipt records.

---

## 5. Application Flow

```
 User uploads receipt image
         │
         ▼
 Frontend shows image preview
         │
         ▼
 User clicks "Extract Data"
         │
         ▼
 Frontend sends image ──► POST /extract ──► Backend
         │                                      │
         │                                      ▼
         │                              Sends image to Gemini AI
         │                                      │
         │                                      ▼
         │                              Gemini returns JSON
         │                              (merchant, date, total, currency)
         │                                      │
         ◄──────────────────────────────────────┘
         │
         ▼
 Frontend auto-fills editable form
         │
         ▼
 User reviews / edits fields
         │
         ▼
 User clicks "Submit"
         │
         ▼
 Frontend sends data ──► POST /receipts ──► Backend saves to MySQL
         │
         ▼
 Success message shown + history table refreshed
```

---

## 6. Folder Structure

```
Assessment_Fadul/
├── frontend/                          # Next.js Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.jsx               # Main page (upload + form + history)
│   │   │   ├── layout.jsx             # Root layout with theme provider
│   │   │   ├── globals.css            # Global Tailwind styles
│   │   │   └── favicon.ico
│   │   ├── components/
│   │   │   ├── ReceiptUploader.jsx     # Drag-and-drop file upload component
│   │   │   ├── ReceiptForm.jsx         # Auto-filled editable form
│   │   │   ├── ReceiptHistory.jsx      # Saved receipts table
│   │   │   ├── ThemeToggle.jsx         # Light/Dark mode toggle
│   │   │   └── LoadingState.jsx        # Loading spinner component
│   │   └── lib/
│   │       └── api.js                  # Backend API connection functions
│   ├── .env.local.example              # Frontend env template
│   ├── package.json
│   ├── next.config.mjs
│   ├── postcss.config.mjs
│   ├── eslint.config.mjs
│   └── jsconfig.json
│
├── backend/                            # FastAPI Application
│   ├── main.py                         # API endpoints & CORS config
│   ├── ai_extractor.py                 # Gemini API integration logic
│   ├── database.py                     # MySQL connection handler
│   ├── schemas.py                      # Pydantic request/response models
│   ├── schema.sql                      # Database initialization script
│   ├── requirements.txt                # Python dependencies
│   └── .env.example                    # Backend env template
│
├── .gitignore
└── README.md
```

---

## 7. Prerequisites

Before running the project, make sure you have the following installed:

- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **Python** (v3.10 or higher) — [Download](https://www.python.org/)
- **XAMPP** (for MySQL) — [Download](https://www.apachefriends.org/)
- **Google Gemini API Key** — [Get one here](https://aistudio.google.com/app/apikey)

---

## 8. Getting Started

### 8.1 Database Setup (XAMPP MySQL)

1. Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Open your browser and navigate to `http://localhost/phpmyadmin`.
3. Click the **SQL** tab at the top.
4. Copy the contents of `backend/schema.sql` and paste it into the SQL query box.
5. Click **Go** to execute. This will create the `receipt_ai` database and the `receipts` table.

### 8.2 Backend Setup (FastAPI)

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

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create the environment file:
   ```bash
   # Copy the example file
   copy .env.example .env        # Windows
   cp .env.example .env          # macOS/Linux
   ```

5. Open `backend/.env` and fill in your values (see [Environment Variables](#9-environment-variables)).

6. Start the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```

7. Verify the backend is running:
   - Health check: `http://localhost:8000/health`
   - API docs: `http://localhost:8000/docs`

### 8.3 Frontend Setup (Next.js)

1. Open a **new** terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Create the environment file:
   ```bash
   # Copy the example file
   copy .env.local.example .env.local        # Windows
   cp .env.local.example .env.local          # macOS/Linux
   ```

4. Verify `frontend/.env.local` contains:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
   ```

5. Start the Next.js development server:
   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000` in your browser.

---

## 9. Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key | `AIzaSy...` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password (empty for default XAMPP) | _(leave empty)_ |
| `DB_NAME` | Database name | `receipt_ai` |
| `DB_PORT` | MySQL port | `3306` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

### Frontend (`frontend/.env.local`)

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://127.0.0.1:8000` |

---

## 10. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check — confirm backend is running |
| `POST` | `/extract` | Upload a receipt image → returns extracted JSON data |
| `POST` | `/receipts` | Save reviewed receipt data to MySQL |
| `GET` | `/receipts` | Fetch all saved receipts (newest first) |

> 📖 Interactive API documentation is available at `http://localhost:8000/docs` (Swagger UI).

---

## 11. How Autofill Works

The app does **not** send AI-extracted data directly to the database. Instead, it follows a human-in-the-loop workflow:

1. **Backend** sends the receipt image to Gemini with a constrained prompt that requests only a specific JSON structure.
2. The `POST /extract` endpoint returns this JSON object to the Next.js frontend.
3. **Frontend** populates a React state object (`formData`), which binds to controlled `<input>` elements.
4. The user has **full control** to review, modify, or correct any field before submitting.
5. Only when the user clicks **"Submit"** does the data get saved to the database via `POST /receipts`.

---

## 12. Testing Checklist

- [x] Upload receipt image (drag-and-drop and click-to-browse)
- [x] Image preview appears after upload
- [x] "Extract Data" button triggers AI extraction
- [x] AI returns merchant name, date, total amount, and currency
- [x] Form is auto-filled and fully editable
- [x] Submit saves data to MySQL database
- [x] Saved receipt appears in the history table
- [x] Error handling works (invalid file type, missing API key, network errors)
- [x] Dark mode works
- [x] Light mode works
- [x] Mobile responsive layout works

---

## 13. Deployment Notes

| Component | Platform | Notes |
|---|---|---|
| **Frontend** | Vercel | Link the GitHub repo. Add `NEXT_PUBLIC_API_URL` env var pointing to the live backend URL. |
| **Backend** | Render / Railway | Set Python version, start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`, and add all env vars. |
| **Database** | Aiven / PlanetScale / DigitalOcean | Local XAMPP MySQL is for development **only**. A hosted MySQL instance is required for production. Update `DB_*` env vars accordingly. |

> ⚠️ Localhost database connections will **not** work from deployed cloud services.

---

## 14. Known Limitations

- **Image quality dependency** — AI extraction accuracy depends heavily on the clarity and legibility of the uploaded receipt image.
- **Synchronous database driver** — `mysql-connector-python` operates synchronously. Under extremely high concurrency, an async driver would be needed.
- **No authentication** — All receipts are shared; there is no per-user isolation.
- **Total amount only** — Currently extracts only the final total, not individual line items.

---

## 15. Future Improvements

- [ ] Deploy frontend to Vercel and backend to Render/Railway
- [ ] Implement an async database driver (e.g., `aiomysql`) for better FastAPI performance
- [ ] Add user authentication (e.g., Clerk or NextAuth) for private receipt management
- [ ] Add line-item extraction (sub-items on the receipt)
- [ ] Add export capabilities (CSV, PDF) for the receipt history
- [ ] Add receipt image storage (cloud storage like S3 or GCS)
