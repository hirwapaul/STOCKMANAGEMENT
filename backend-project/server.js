const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'SMS',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3307
});

const defaultUser = {
  username: 'admin',
  password: 'password123'
};

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === defaultUser.username && password === defaultUser.password) {
    return res.json({ success: true, message: 'Login successful' });
  }
  return res.status(401).json({ success: false, message: 'Invalid username or password' });
});

app.post('/products', (req, res) => {
  const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = req.body;
  const sql = `INSERT INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error inserting product', error: err });
    res.json({ success: true, message: 'Product saved', id: result.insertId });
  });
});

app.post('/warehouses', (req, res) => {
  const { warehouseCode, warehouseName, warehouseLocation } = req.body;
  const sql = `INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation) VALUES (?, ?, ?)`;
  db.query(sql, [warehouseCode, warehouseName, warehouseLocation], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error inserting warehouse', error: err });
    res.json({ success: true, message: 'Warehouse saved', id: result.insertId });
  });
});

app.post('/transactions', (req, res) => {
  const { transactionDate, productCode, warehouseCode, quantityMoved, transactionType } = req.body;
  const sql = `INSERT INTO StockTransaction (transactionDate, productCode, warehouseCode, quantityMoved, transactionType) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [transactionDate, productCode, warehouseCode, quantityMoved, transactionType], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Error inserting transaction', error: err });
    res.json({ success: true, message: 'Transaction saved', id: result.insertId });
  });
});

app.get('/transactions', (req, res) => {
  const sql = `SELECT t.id, t.transactionDate, t.productCode, p.productName, t.warehouseCode, w.warehouseName, t.quantityMoved, t.transactionType FROM StockTransaction t LEFT JOIN Product p ON t.productCode = p.productCode LEFT JOIN Warehouse w ON t.warehouseCode = w.warehouseCode ORDER BY t.transactionDate DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Error fetching transactions', error: err });
    res.json(results);
  });
});

app.put('/transactions/:id', (req, res) => {
  const { id } = req.params;
  const { transactionDate, productCode, warehouseCode, quantityMoved, transactionType } = req.body;
  const sql = `UPDATE StockTransaction SET transactionDate = ?, productCode = ?, warehouseCode = ?, quantityMoved = ?, transactionType = ? WHERE id = ?`;
  db.query(sql, [transactionDate, productCode, warehouseCode, quantityMoved, transactionType, id], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Error updating transaction', error: err });
    res.json({ success: true, message: 'Transaction updated' });
  });
});

app.delete('/transactions/:id', (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM StockTransaction WHERE id = ?`;
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Error deleting transaction', error: err });
    res.json({ success: true, message: 'Transaction deleted' });
  });
});

app.get('/products', (req, res) => {
  db.query('SELECT productCode, productName FROM Product', (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Error fetching products', error: err });
    res.json(results);
  });
});

app.get('/warehouses', (req, res) => {
  db.query('SELECT warehouseCode, warehouseName FROM Warehouse', (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Error fetching warehouses', error: err });
    res.json(results);
  });
});

app.get('/reports', (req, res) => {
  const period = req.query.period || 'daily';
  let dateCondition = '';
  if (period === 'daily') dateCondition = "DATE(transactionDate) = CURDATE()";
  else if (period === 'weekly') dateCondition = "WEEK(transactionDate, 1) = WEEK(CURDATE(), 1)";
  else if (period === 'monthly') dateCondition = "MONTH(transactionDate) = MONTH(CURDATE()) AND YEAR(transactionDate) = YEAR(CURDATE())";

  const stockInSql = `SELECT IFNULL(SUM(quantityMoved), 0) as stockIn FROM StockTransaction WHERE transactionType = 'Stock In' AND ${dateCondition}`;
  const stockOutSql = `SELECT IFNULL(SUM(quantityMoved), 0) as stockOut FROM StockTransaction WHERE transactionType = 'Stock Out' AND ${dateCondition}`;
  const availableSql = `SELECT productCode, productName, quantityInStock FROM Product ORDER BY productName`;

  db.query(stockInSql, (err, stockInResult) => {
    if (err) return res.status(500).json({ success: false, message: 'Error calculating stock in', error: err });
    db.query(stockOutSql, (err2, stockOutResult) => {
      if (err2) return res.status(500).json({ success: false, message: 'Error calculating stock out', error: err2 });
      db.query(availableSql, (err3, availableResult) => {
        if (err3) return res.status(500).json({ success: false, message: 'Error fetching available stock', error: err3 });
        res.json({ stockIn: stockInResult[0].stockIn, stockOut: stockOutResult[0].stockOut, availableStock: availableResult });
      });
    });
  });
});

const port = process.env.PORT ? Number(process.env.PORT) : 6662;
const server = app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Stop the existing backend or choose a different port.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
