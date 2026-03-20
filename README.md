# E-Commerce SQL Dashboard

This project is a full-stack E-Commerce dashboard built using HTML, CSS, JavaScript, Node.js, Express and MySQL.  
It demonstrates how relational databases, backend APIs and frontend UI work together to build a real-world data-driven application.

The application allows users to manage customers, place orders, view order history and analyze total spending through a clean interactive dashboard.

---

## Features

- Add new customers dynamically
- Place orders using customer and product selection
- View complete order history per customer
- Automatic calculation of total spending
- Delete orders (full CRUD functionality)
- Highlight high-value orders
- Dynamic dropdowns (no hardcoded values)
- Real-time UI updates without page reload
- Clean dashboard layout with sections
- Backend API integration with MySQL

---

## Technologies Used

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)  
- Node.js  
- Express.js  
- MySQL  
- MySQL Workbench  

---

## How It Works

The backend server connects to a MySQL database and exposes REST APIs to handle customer and order operations.

When a user performs an action such as adding a customer or placing an order, the frontend sends a request to the backend. The backend processes the request, executes SQL queries and updates the database.

The frontend then fetches updated data and dynamically updates the UI, including customer details, order history and total spending, ensuring a smooth and interactive experience.

---

## Database Design

The project uses a relational database with the following tables:

- Customers (customer_id, name, email)
- Products (product_id, name, price)
- Orders (order_id, customer_id, order_date)
- Order_Items (order_item_id, order_id, product_id, quantity)

The schema demonstrates the use of primary keys, foreign keys and relationships between tables.

---

## Learning Outcomes

This project demonstrates:

- Designing relational databases with proper normalization
- Writing SQL queries using JOIN, GROUP BY and aggregation
- Building REST APIs using Node.js and Express
- Connecting backend with MySQL database
- Managing application state across frontend and backend
- Handling CRUD operations (Create, Read, Update, Delete)
- Building dynamic UI with JavaScript
- Improving user experience with real-time updates
- Structuring a full-stack project professionally

---

## Author  
Laisiri N M  
