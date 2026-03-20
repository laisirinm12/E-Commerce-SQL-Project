INSERT INTO Customers (name, email) VALUES
('Rahul Sharma', 'rahul@gmail.com'),
('Anjali Verma', 'anjali@gmail.com'),
('Amit Patel', 'amit@gmail.com');

INSERT INTO Products (name, price) VALUES
('Laptop', 55000.00),
('Smartphone', 20000.00),
('Headphones', 2000.00),
('Keyboard', 1500.00),
('Mouse', 800),
('Monitor', 12000),
('Tablet', 25000),
('Smartwatch', 5000),
('Charger', 1000),
('Power Bank', 2000),
('Gaming Keyboard', 3500),
('Bluetooth Speaker', 3000);

INSERT INTO Orders (customer_id, order_date) VALUES
(1, '2024-01-10'),
(2, '2024-02-15'),
(1, '2024-03-05');

INSERT INTO Order_Items (order_id, product_id, quantity) VALUES
(1, 1, 1),   -- Rahul bought Laptop
(1, 3, 2),   -- Rahul bought 2 Headphones
(2, 2, 1),   -- Anjali bought Smartphone
(3, 4, 1),   -- Rahul bought Keyboard
(3, 3, 1);   -- Rahul bought Headphones