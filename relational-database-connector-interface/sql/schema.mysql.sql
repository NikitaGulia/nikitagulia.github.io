CREATE DATABASE IF NOT EXISTS portfolio_demo;
USE portfolio_demo;

CREATE TABLE IF NOT EXISTS orders (
    order_id VARCHAR(24) PRIMARY KEY,
    order_date DATE NOT NULL,
    region VARCHAR(40) NOT NULL,
    product VARCHAR(80) NOT NULL,
    units INT NOT NULL CHECK (units > 0),
    unit_price DECIMAL(12,2) NOT NULL CHECK (unit_price >= 0)
);

-- Keep values parameterized in application code; do not concatenate user input.
-- Example connector placeholders:
-- MySQL Connector/Python: cursor.execute(query, (region,))
-- SQLite demo: cursor.execute(query, (region,))
