CREATE DATABASE IF NOT EXISTS portfolio_risk_demo;
USE portfolio_risk_demo;
CREATE TABLE IF NOT EXISTS transactions (
 transaction_id VARCHAR(24) PRIMARY KEY,
 account_code VARCHAR(24) NOT NULL,
 transaction_time DATETIME NOT NULL,
 channel VARCHAR(30) NOT NULL,
 amount DECIMAL(14,2) NOT NULL CHECK(amount>=0),
 country CHAR(2) NOT NULL
);
CREATE INDEX ix_transactions_account_time ON transactions(account_code,transaction_time);
DELIMITER $$
CREATE PROCEDURE flag_large_transactions(IN threshold_amount DECIMAL(14,2))
BEGIN
 SELECT transaction_id,account_code,transaction_time,amount,
        CASE WHEN amount>=threshold_amount THEN 'Review' ELSE 'No' END AS rule_flag
 FROM transactions ORDER BY transaction_time;
END$$
DELIMITER ;
-- A rule flag is a request for human review, never a fraud determination.
-- Use least-privilege accounts, parameterized statements and approved data only.
