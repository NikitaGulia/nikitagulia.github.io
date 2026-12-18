CREATE DATABASE IF NOT EXISTS portfolio_inventory;
USE portfolio_inventory;
CREATE TABLE IF NOT EXISTS inventory (
 product_id VARCHAR(20) PRIMARY KEY,
 product VARCHAR(100) NOT NULL,
 category VARCHAR(60) NOT NULL,
 on_hand INT NOT NULL CHECK(on_hand>=0),
 reorder_level INT NOT NULL CHECK(reorder_level>=0),
 unit_cost DECIMAL(12,2) NOT NULL CHECK(unit_cost>=0)
);
CREATE TABLE IF NOT EXISTS stock_movement (
 movement_id BIGINT AUTO_INCREMENT PRIMARY KEY,
 product_id VARCHAR(20) NOT NULL,
 quantity_delta INT NOT NULL,
 reason VARCHAR(100) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_movement_product FOREIGN KEY(product_id) REFERENCES inventory(product_id)
);
-- Apply inventory changes and append the movement in one transaction.
-- UPDATE inventory SET on_hand=on_hand+? WHERE product_id=? AND on_hand+?>=0;
-- INSERT INTO stock_movement(product_id,quantity_delta,reason) VALUES(?,?,?);
-- Always bind parameters; never build a query from untrusted input.
