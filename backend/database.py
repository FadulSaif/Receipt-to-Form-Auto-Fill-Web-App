import os
from pathlib import Path

import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv


# Load .env from the backend folder explicitly
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


def get_db_connection():
    try:
        connection = mysql.connector.connect(
            host=os.getenv("DB_HOST", "127.0.0.1"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", ""),
            database=os.getenv("DB_NAME", "receipt_ai"),
            port=int(os.getenv("DB_PORT", "3306")),
            connection_timeout=10,
        )

        if connection.is_connected():
            print("Connected to MySQL database successfully.")
            return connection

        print("MySQL connection was created but is not connected.")
        return None

    except Error as e:
        print(f"MySQL connection error: {e}")
        return None

    except Exception as e:
        print(f"Unexpected database error: {e}")
        return None