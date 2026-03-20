const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. Get all customers
router.get("/", (req, res) => {
  db.query("SELECT * FROM Customers", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// 2. Get all products
router.get("/products", (req, res) => {
  db.query("SELECT * FROM Products", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// 3. Order history
router.get("/orders/:id", (req, res) => {
  const id = req.params.id;

  const query = `
   -- already inside your route, just replace query
SELECT 
  o.order_id,
  p.name AS product,
  oi.quantity,
  p.price,
  (oi.quantity * p.price) AS total,
  o.order_date
FROM Orders o
JOIN Order_Items oi ON o.order_id = oi.order_id
JOIN Products p ON oi.product_id = p.product_id
WHERE o.customer_id = ?
ORDER BY o.order_date DESC;
  `;

  db.query(query, [id], (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// 4. Get customer details (KEEP LAST 🔥)
router.get("/:id", (req, res) => {
  const id = req.params.id;

  const query = `
    SELECT 
  c.name,
  COALESCE(SUM(oi.quantity * p.price), 0) AS total_spent
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
LEFT JOIN Order_Items oi ON o.order_id = oi.order_id
LEFT JOIN Products p ON oi.product_id = p.product_id
WHERE c.customer_id = ?
GROUP BY c.customer_id;
  `;

  db.query(query, [id], (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// POST new customer
router.post("/", (req, res) => {
  const { name, email } = req.body;

  const query = "INSERT INTO Customers (name, email) VALUES (?, ?)";

  db.query(query, [name, email], (err, result) => {
    if (err) return res.send(err);
    res.json({ message: "Customer added" });
  });
});

// CREATE ORDER
router.post("/order", (req, res) => {
  const { customer_id, product_id, quantity } = req.body;

  const orderQuery = "INSERT INTO Orders (customer_id, order_date) VALUES (?, CURDATE())";

  db.query(orderQuery, [customer_id], (err, orderResult) => {
    if (err) return res.send(err);

    const order_id = orderResult.insertId;

    const itemQuery = `
      INSERT INTO Order_Items (order_id, product_id, quantity)
      VALUES (?, ?, ?)
    `;

    db.query(itemQuery, [order_id, product_id, quantity], (err) => {
      if (err) return res.send(err);

      res.json({ message: "Order placed successfully" });
    });
  });
});

// DELETE ORDER
router.delete("/order/:id", (req, res) => {
  const id = req.params.id;

  // delete order_items first (FK constraint)
  db.query("DELETE FROM Order_Items WHERE order_id = ?", [id], (err) => {
    if (err) return res.send(err);

    db.query("DELETE FROM Orders WHERE order_id = ?", [id], (err) => {
      if (err) return res.send(err);

      res.json({ message: "Order deleted" });
    });
  });
});

module.exports = router;