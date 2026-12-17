# Business Metrics Array Computations

A NumPy vectorization exercise for revenue, gross profit, weighted margin, target variance, month-over-month growth and cumulative totals over fictional product-line data.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Python 3.10+ and NumPy required. Run `python src/metrics.py` from the repository root. It saves `output/metrics_report.json`. Open the interactive dashboard at `dashboard/` using a local HTTP server or visit [the hosted dashboard](https://nikitagulia.github.io/business-metrics-array-computations/dashboard/).

## Measures and findings
Weighted margin is total profit divided by total revenue. Month-over-month growth is calculated within each product line and guards against zero prior revenue. Figures in the sample are synthetic INR training values; not actual performance or a forecast.

**Author:** Nikita Gulia · **License:** educational portfolio sample.

---

# Monte Carlo Portfolio Scenario Simulation

A reproducible NumPy simulation of two hypothetical return profiles. It generates seeded paths and reports outcomes, volatility and maximum drawdown to demonstrate simulation concepts.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Install `requirements.txt`, then run `python src/simulate.py`. By default this creates 2,000 paths × 252 synthetic trading steps per profile with seed 42, writes scenario rows to `data/scenario_summary.csv` and a summary to `output/simulation_summary.json`. Open `dashboard/` using a local HTTP server, or visit [the hosted scenario dashboard](https://nikitagulia.github.io/monte-carlo-stock-risk-portfolio-simulation/dashboard/).

## Limitations
All assumptions are invented. The paths are not forecasts, investment recommendations, calibrated market models or guarantees. Percentiles describe only this simulated sample. Not investment advice.

**Author:** Nikita Gulia · **License:** educational portfolio sample.

---

# Relational Database Connector Interface

A safe database-access demo showing schema constraints, repeatable import, parameterized regional filtering and a small repository layer. Uses SQLite locally so it runs without a database server; a MySQL-compatible schema is included.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Run `python src/demo.py --region North`. The script imports the fictional CSV into `output/orders.sqlite` and executes a bound-parameter query. `sql/schema.mysql.sql` shows equivalent MySQL DDL. Keep credentials outside source control; never commit secrets. Open `dashboard/` with an HTTP server or visit [the hosted sample dashboard](https://nikitagulia.github.io/relational-database-connector-interface/dashboard/).

**Author:** Nikita Gulia · **License:** educational portfolio sample.

---

# Automated SQL CRUD & Inventory Pipeline

Transactional inventory CRUD demonstration with constraints, safe stock adjustments and an append-only movement log. SQLite is the runnable backend; MySQL DDL is included.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
`python src/inventory.py` seeds fictional inventory and lists current stock. Example: `python src/inventory.py --adjust P100 -2 "demo sale"`. The transaction rolls back for missing products or negative stock. Open `dashboard/` with an HTTP server or visit [the hosted inventory dashboard](https://nikitagulia.github.io/automated-sql-crud-pipeline/dashboard/).

**Author:** Nikita Gulia · **License:** educational portfolio sample.

---

# Synthetic Transaction Review Rules

Transparent amount-threshold and short-window velocity review rules for fabricated transaction rows. Flags request human review; they are not fraud determinations or a production service.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Run `python src/review_rules.py`; results are written to `output/review_results.csv`. Defaults are ₹25,000 and three same-account transactions within 60 minutes. Open `dashboard/` with an HTTP server or visit [the hosted review dashboard](https://nikitagulia.github.io/banking-fraud-detection-stored-procedures/dashboard/).

**Author:** Nikita Gulia · **License:** educational portfolio sample.

---

# Student Management System — Console

Python CLI for adding, listing and deleting fictional student records in local SQLite. Input is validated and SQL values are parameterized.

![Sample records dashboard](screenshots/dashboard-overview.png)

## Run
`python src/student_cli.py list` seeds and lists records. Add: `python src/student_cli.py add ST011 "Demo Student" BCA 2025-S1 84`. Delete: `python src/student_cli.py delete ST011`. Open the sample dashboard at `dashboard/` using an HTTP server or [visit the hosted dashboard](https://nikitagulia.github.io/student-management-system-console/dashboard/).

All names and records are fabricated. Do not use this sample for real student data.

---

# Student Management System — Tkinter GUI

Desktop CRUD interface for fictional student records backed by local SQLite. Supports adding, selecting, editing and confirming deletion, with score validation.

![Sample records dashboard](screenshots/dashboard-overview.png)

## Run
Python 3.10+ and Tk/Tcl required. Run `python src/student_gui.py`. The generated local database is in ignored `output/`. The dashboard is a sample summary; editing occurs in the local GUI. [Hosted dashboard](https://nikitagulia.github.io/student-management-system-gui/dashboard/).

Do not use the demo for real personal student records.

---

# Retail Inventory & Billing Desktop App

Tkinter point-of-sale learning demo with product selection, quantity validation, a 5% example tax calculation and atomic SQLite checkout that reduces stock and records sale lines.

![Sample inventory dashboard](screenshots/dashboard-overview.png)

## Run
Python 3.10+ and Tk/Tcl required. Run `python src/retail_app.py`. Product rows seed into ignored `output/retail.sqlite`; choose an item and complete a sale to update stock. [Hosted catalog dashboard](https://nikitagulia.github.io/retail-inventory-billing-desktop-app/dashboard/).

Prices and tax rate are synthetic examples only. Not a payment system or tax advice.
