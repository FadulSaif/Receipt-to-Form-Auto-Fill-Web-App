import os
import json
from pathlib import Path

from google import genai
# pyrefly: ignore [missing-import]
from google.genai import types
from dotenv import load_dotenv


load_dotenv(Path(__file__).resolve().parent / ".env")

def extract_receipt_info(image_bytes: bytes, mime_type: str) -> dict:
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set.")

    client = genai.Client(api_key=api_key)

    prompt = """
You are a receipt information extraction assistant.

Extract these fields from the receipt image:
- merchant_name
- date
- total_amount
- currency

Return only valid JSON in this exact format:
{
  "merchant_name": "",
  "date": "",
  "total_amount": "",
  "currency": ""
}

Rules:
- If a field is unclear, return an empty string for that field.
- Use DD-MM-YYYY format for date if possible.
- Extract the final total paid, not subtotal, tax, discount, or service charge.
- Return currency as a currency code such as MYR, USD, EUR, SAR.
- Do not include markdown.
- Do not include explanations.
"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                prompt,
            ],
        )

        if not response.text:
            raise ValueError("Gemini returned an empty response.")

        text_response = response.text.strip()

        if text_response.startswith("```json"):
            text_response = text_response[7:]

        if text_response.startswith("```"):
            text_response = text_response[3:]

        if text_response.endswith("```"):
            text_response = text_response[:-3]

        text_response = text_response.strip()

        data = json.loads(text_response)

        required_fields = ["merchant_name", "date", "total_amount", "currency"]
        for field in required_fields:
            data.setdefault(field, "")

        return data

    except json.JSONDecodeError as e:
        print(f"Gemini returned invalid JSON: {text_response}")
        raise e

    except Exception as e:
        print(f"Error during Gemini extraction: {e}")
        raise e