-- Billing and Inventory Management System Database Schema
-- MySQL Database Schema for Production Use

-- Create database
CREATE DATABASE IF NOT EXISTS billing_system;
USE billing_system;

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(128) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'admin',
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table for product categorization
CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table for inventory management
CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  sku VARCHAR(50) NOT NULL UNIQUE,
  categoryId INT NOT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  cost DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  stock INT NOT NULL DEFAULT 0,
  minStock INT NOT NULL DEFAULT 10,
  gstRate DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  unit VARCHAR(20) NOT NULL DEFAULT 'pcs',
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id),
  CHECK (gstRate IN (0, 5, 12, 18, 28))
);

-- Customers table
CREATE TABLE IF NOT EXISTS customers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  address TEXT,
  gstNumber VARCHAR(15),
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Invoices table (handles both invoices and quotations)
CREATE TABLE IF NOT EXISTS invoices (
  id INT PRIMARY KEY AUTO_INCREMENT,
  invoiceNumber VARCHAR(50) NOT NULL UNIQUE,
  customerId INT NOT NULL,
  type ENUM('invoice', 'quotation') NOT NULL DEFAULT 'invoice',
  status ENUM('draft', 'sent', 'paid', 'cancelled') NOT NULL DEFAULT 'draft',
  subtotal DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  totalGst DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  total DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  notes TEXT,
  dueDate DATE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customerId) REFERENCES customers(id)
);

-- Invoice items table
CREATE TABLE IF NOT EXISTS invoice_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  invoiceId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,
  gstRate DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  gstAmount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (invoiceId) REFERENCES invoices(id) ON DELETE CASCADE,
  FOREIGN KEY (productId) REFERENCES products(id)
);

-- Create indexes for better performance
CREATE INDEX idx_products_category ON products(categoryId);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_stock ON products(stock);
CREATE INDEX idx_invoices_customer ON invoices(customerId);
CREATE INDEX idx_invoices_type ON invoices(type);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_date ON invoices(createdAt);
CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoiceId);
CREATE INDEX idx_invoice_items_product ON invoice_items(productId);

-- Insert default admin user (password: password123)
INSERT INTO users (username, email, password, role) VALUES 
('admin', 'admin@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6hsxq/3/Hm', 'admin')
ON DUPLICATE KEY UPDATE username = username;

-- Insert sample categories
INSERT INTO categories (name, description) VALUES 
('CCTV', 'CCTV cameras and surveillance equipment'),
('UPS', 'Uninterruptible Power Supply systems'),
('Mobile Phones', 'Smartphones and mobile accessories'),
('Computers', 'Desktop and laptop computers'),
('Networking', 'Network equipment and accessories'),
('Electronics', 'General electronic items')
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample products
INSERT INTO products (name, description, sku, categoryId, price, cost, stock, minStock, gstRate, unit) VALUES 
('HD CCTV Camera', '1080p HD surveillance camera', 'CCTV001', 1, 2500.00, 2000.00, 50, 10, 18, 'pcs'),
('4 Channel DVR', '4 channel digital video recorder', 'CCTV002', 1, 8500.00, 7000.00, 25, 5, 18, 'pcs'),
('1000VA UPS', '1000VA online UPS system', 'UPS001', 2, 12000.00, 10000.00, 15, 5, 18, 'pcs'),
('Smartphone', 'Android smartphone 128GB', 'MOB001', 3, 15000.00, 12000.00, 30, 10, 18, 'pcs'),
('Laptop', 'Business laptop 8GB RAM', 'COMP001', 4, 45000.00, 40000.00, 10, 3, 18, 'pcs')
ON DUPLICATE KEY UPDATE sku = sku;

-- Insert sample customers
INSERT INTO customers (name, email, phone, address, gstNumber) VALUES 
('ABC Electronics', 'contact@abcelectronics.com', '+91-9876543210', '123 Main Street, Mumbai, Maharashtra', '27AAAAA0000A1Z5'),
('XYZ Solutions', 'info@xyzsolutions.com', '+91-9876543211', '456 Business Park, Delhi', '07BBBBB1111B2Y4'),
('Tech Mart', 'sales@techmart.com', '+91-9876543212', '789 Commercial Complex, Bangalore', '29CCCCC2222C3X3')
ON DUPLICATE KEY UPDATE name = name;