CREATE DATABASE expense_tracker;
USE expense_tracker;
CREATE TABLE users(
user_id INT AUTO_INCREMENT PRIMARY KEY,
full_name VARCHAR(100),
email VARCHAR(100)UNIQUE,
password VARCHAR(255)
);
CREATE TABLE expenses(
expense_id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
amount DECIMAL(10,2),
category VARCHAR(50),
description VARCHAR(255),
expense_date DATE,
FOREIGN KEY(user_id)REFERENCES users(user_id)
);
SELECT * FROM expenses;