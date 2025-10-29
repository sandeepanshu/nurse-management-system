-- Run this on your MySQL server to create the database and a sample table with sample data
CREATE DATABASE IF NOT EXISTS nurse_db;
USE nurse_db;

CREATE TABLE IF NOT EXISTS nurses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  license_number VARCHAR(255) NOT NULL,
  dob DATE NOT NULL,
  age INT NOT NULL
);

INSERT INTO nurses (name, license_number, dob, age) VALUES
('Daniel', '2147483647', '2000-10-16', 24),
('Praison', '1231324242', '2008-10-16', 16),
('Kumar', '2147483212', '2003-10-16', 21);
