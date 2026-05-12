Act as a professional Full-stack developer experienced in AI.

Build a Receipt-to-Form Auto-Fill Web App for an AI Intern Assessment.

Objective:
Create a simple web application that allows users to upload a receipt image, uses a generative AI API to extract key receipt fields, and displays the extracted data inside a pre-filled form that the user can review and edit.

Core Requirements:
1. The app must allow users to upload a receipt image.
2. The app must use a generative AI API, preferably Gemini, to extract receipt information.
3. The app must extract these fields:
   - merchant_name
   - date
   - total_amount
   - currency
4. The extracted data must be displayed in a form.
5. The form fields must be editable by the user.
6. The user must be able to submit the form.
7. Saving to a database is optional, so in-memory storage or local storage is acceptable.
8. The app should be deployable on Vercel, but it should also run locally.
9. Provide a README explaining how to run the project locally.

Frontend Requirements:
- Use Next.js for the frontend.
- Create a clean, modern, attractive UI.
- Use colours that are pleasant and professional, not too flashy and not too dark.
- Add a receipt upload section.
- Add an extraction/loading state.
- Add a pre-filled editable form.
- Add a submit button.
- Add basic error handling for failed extraction or backend connection issues.

Backend Requirements:
- Use Python FastAPI for the backend.
- Create a /health endpoint to check if the backend is running.
- Create a /extract endpoint that accepts an uploaded receipt image.
- Send the image to Gemini for extraction.
- Return extracted data as JSON.
- Create optional /receipts endpoints for saving and retrieving submitted receipts.
- Use placeholders so I can connect MySQL later using XAMPP.

Gemini Prompt:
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

README Requirements:
Include:
- Project overview
- Tech stack
- How to run frontend locally
- How to run backend locally
- How to set up environment variables
- The Gemini model used
- The extraction prompt used
