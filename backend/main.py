from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os
from dotenv import load_dotenv
import json
from database import get_db_connection
from schemas import ReceiptCreate, ReceiptResponse, ExtractedReceiptData
from ai_extractor import extract_receipt_info

load_dotenv()

app = FastAPI(title="Receipt-to-Form Auto-Fill API")

# Configure CORS
# Configure CORS
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "Backend is running"}

@app.post("/extract", response_model=ExtractedReceiptData)
async def extract_receipt(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")
    
    try:
        contents = await file.read()
        extracted_data = extract_receipt_info(contents, file.content_type)
        return extracted_data
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="AI returned invalid JSON format.")
    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process image: {str(e)}")

@app.post("/receipts")
def save_receipt(receipt: ReceiptCreate):
    conn = get_db_connection()
    if not conn:
        raise HTTPException(status_code=500, detail="Database connection failed.")
    
    try:
        cursor = conn.cursor()
        query = """
        INSERT INTO receipts (merchant_name, receipt_date, total_amount, currency)
        VALUES (%s, %s, %s, %s)
        """
        
        # Parse total_amount to float if possible, though schema says decimal(10,2)
        try:
            total_amount_val = float(receipt.total_amount)
        except ValueError:
            total_amount_val = 0.0
            
        date_val = receipt.date
        
        values = (receipt.merchant_name, date_val, total_amount_val, receipt.currency)
        cursor.execute(query, values)
        conn.commit()
        receipt_id = cursor.lastrowid
        return {"id": receipt_id, "message": "Receipt saved successfully."}
    except Exception as e:
        if conn:
            conn.rollback()
        raise HTTPException(status_code=500, detail=f"Error saving receipt: {str(e)}")
    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()

@app.get("/receipts", response_model=List[ReceiptResponse])
def get_receipts():
    conn = get_db_connection()
    if not conn:
        raise HTTPException(status_code=500, detail="Database connection failed.")
    
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM receipts ORDER BY created_at DESC")
        rows = cursor.fetchall()
        
        results = []
        for row in rows:
            results.append({
                "id": row["id"],
                "merchant_name": row["merchant_name"],
                "receipt_date": str(row["receipt_date"]) if row["receipt_date"] else None,
                "total_amount": float(row["total_amount"]),
                "currency": row["currency"],
                "image_name": row["image_name"],
                "created_at": str(row["created_at"])
            })
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching receipts: {str(e)}")
    finally:
        if conn and conn.is_connected():
            cursor.close()
            conn.close()
