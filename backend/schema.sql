CREATE DATABASE IF NOT EXISTS receipt_ai;

USE receipt_ai;

CREATE TABLE IF NOT EXISTS receipts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    merchant_name VARCHAR(255) NOT NULL,
    receipt_date DATE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    image_name VARCHAR(255) NULL,
    raw_ai_response JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
