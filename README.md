# 🍰 SWEET HOUSE — Bakery Management System

<p align="center">
  <strong>Freshness and Happiness in Every Bite!</strong>
</p>

<p align="center">
  A modern bakery ordering website built with Python, Flask, SQLite, HTML, CSS, and JavaScript.
</p>

---

## 💜 About the Project

**SWEET HOUSE** is a web-based Bakery Management System designed to make bakery ordering simple, fast, and convenient.

Customers can explore bakery products, choose their desired quantities, add products to their shopping cart, and automatically calculate the total price in Ethiopian Birr (ETB).

This project combines frontend development, backend programming, and database management into one practical application.

## ✨ Features

- 🍞 Display bakery products and prices.
- 🛒 Add products to the shopping cart.
- 🔢 Select product quantities.
- 🧮 Automatically calculate total prices.
- ❌ Remove products from the cart.
- 🧹 Clear the shopping cart.
- 📦 Place and save customer orders.
- 💾 Store products and orders in SQLite.
- 📱 Responsive website design.
- 💜 Attractive purple and pink interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website design |
| JavaScript | Interactive features |
| Python | Backend programming |
| Flask | Web framework |
| SQLite | Database management |

## 🍩 Bakery Product Menu

| No. | Product | Price |
|---:|---|---:|
| 1 | Bread | 10 ETB |
| 2 | Donut | 40 ETB |
| 3 | Koker | 20 ETB |
| 4 | Boboleno | 30 ETB |
| 5 | Sambusa | 20 ETB |
| 6 | Kukes | 70 ETB |
| 7 | Difo | 100 ETB |
| 8 | Yogurt | 130 ETB |
| 9 | Cake | 150 ETB |
| 10 | Ice Cream | 200 ETB |
| 11 | Keta | 100 ETB |
| 12 | Slacebread | 70 ETB |
| 13 | Halewa | 80 ETB |
| 14 | Beklewa | 100 ETB |

## 📂 Project Structure

```text
SWEET_HOUSE/
│
├── app.py
├── database.py
├── sweet_house.db
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd SWEET_HOUSE
```

### 3. Install Flask

```bash
python -m pip install flask
```

### 4. Create the database

```bash
python database.py
```

### 5. Run the application

```bash
python app.py
```

### 6. Open the website

Visit this address in your browser:

```text
http://127.0.0.1:5000
```

## 🗄️ Database Information

SWEET HOUSE uses SQLite to store information.

The database contains three main tables:

- **products** — stores bakery product names and prices.
- **orders** — stores customer orders and total prices.
- **order_items** — stores the products and quantities in each order.

## 🚀 Future Improvements

- [ ] Admin Dashboard
- [ ] Product Management System
- [ ] Customer Management
- [ ] Order History
- [ ] Sales Reports
- [ ] Product Images
- [ ] Customer Login System
- [ ] Online Website Deployment

## 🎯 Project Goal

The main goal of SWEET HOUSE is to demonstrate how technology can simplify bakery management and customer ordering.

It is also a practical learning project for developing skills in Python, web development, and SQL databases.

## 👩‍💻 Developer

**Sitota Belay**

- Aspiring Software Developer
- Python Learner
- Web Development Enthusiast

## 💜 Special Message

> "Great things start with small ideas, creativity, and consistent practice."

---

<p align="center">
  🍰 SWEET HOUSE 🍰
  <br>
  <strong>Freshness and Happiness in Every Bite!</strong>
  <br>
  Made with 💜 and Python.
</p>
