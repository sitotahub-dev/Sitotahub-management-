
import sqlite3

# SWEET HOUSE DATABASE

DB_NAME = "sweet_house.db"


# Connect to database
def connect_db():
    return sqlite3.connect(DB_NAME)


# Create products table
def create_tables():

    conn = connect_db()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            price REAL NOT NULL
        )
    """)

    conn.commit()
    conn.close()


# Add bakery products
def insert_products():

    products = [
        ("Bread", 10),
        ("Donut", 40),
        ("Koker", 20),
        ("Boboleno", 30),
        ("Sambusa", 20),
        ("Kukes", 70),
        ("Difo", 100),
        ("Yogurt", 130),
        ("Cake", 150),
        ("Ice Cream", 200),
        ("Keta", 100),
        ("Slacebread", 70),
        ("Halewa", 80),
        ("Beklewa", 100)
    ]

    conn = connect_db()
    cursor = conn.cursor()

    cursor.executemany("""
        INSERT OR IGNORE INTO products (name, price)
        VALUES (?, ?)
    """, products)

    conn.commit()
    conn.close()


# Get products
def get_products():

    conn = connect_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM products")

    result = cursor.fetchall()

    conn.close()

    return result


# Run database
if __name__ == "__main__":

    create_tables()
    insert_products()

    print("SWEET HOUSE DATABASE CREATED!")
    print("Products added successfully!")
