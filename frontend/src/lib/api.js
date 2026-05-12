const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function checkHealth() {
  try {
    const res = await fetch(`${API_URL}/health`);
    return res.json();
  } catch (error) {
    console.error("Backend health check failed:", error);
    throw error;
  }
}

export async function extractReceipt(file) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_URL}/extract`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Failed to extract data');
  }

  return res.json();
}

export async function saveReceipt(data) {
  const res = await fetch(`${API_URL}/receipts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Failed to save receipt');
  }

  return res.json();
}

export async function getReceipts() {
  const res = await fetch(`${API_URL}/receipts`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch receipts');
  }

  return res.json();
}
