from pydantic import BaseModel, Field
from typing import Optional

class ReceiptCreate(BaseModel):
    merchant_name: str
    date: str
    total_amount: str
    currency: str
    
class ReceiptResponse(BaseModel):
    id: int
    merchant_name: str
    receipt_date: str
    total_amount: float
    currency: str
    image_name: Optional[str] = None
    created_at: str

class ExtractedReceiptData(BaseModel):
    merchant_name: str
    date: str
    total_amount: str
    currency: str
