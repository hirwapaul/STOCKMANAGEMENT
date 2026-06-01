CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

CREATE TABLE IF NOT EXISTS Product (
  id INT AUTO_INCREMENT PRIMARY KEY,
  productCode VARCHAR(50) NOT NULL UNIQUE,
  productName VARCHAR(100) NOT NULL,
  category VARCHAR(100) NOT NULL,
  quantityInStock INT NOT NULL,
  unitPrice DECIMAL(10,2) NOT NULL,
  supplierName VARCHAR(100) NOT NULL,
  dateReceived DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS Warehouse (
  id INT AUTO_INCREMENT PRIMARY KEY,
  warehouseCode VARCHAR(50) NOT NULL UNIQUE,
  warehouseName VARCHAR(100) NOT NULL,
  warehouseLocation VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS StockTransaction (
  id INT AUTO_INCREMENT PRIMARY KEY,
  transactionDate DATE NOT NULL,
  productCode VARCHAR(50) NOT NULL,
  warehouseCode VARCHAR(50) NOT NULL,
  quantityMoved INT NOT NULL,
  transactionType ENUM('Stock In', 'Stock Out') NOT NULL,
  FOREIGN KEY (productCode) REFERENCES Product(productCode) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (warehouseCode) REFERENCES Warehouse(warehouseCode) ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT IGNORE INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived)
VALUES ('P001', 'Soap', 'Personal Care', 80, 1.50, 'Rwanda Supplies', '2026-05-30');

INSERT IGNORE INTO Warehouse (warehouseCode, warehouseName, warehouseLocation)
VALUES ('W001', 'Main Store', 'Kigali City');
