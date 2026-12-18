# Automated SQL CRUD & Inventory Pipeline

A transactional inventory CRUD demonstration with constraints, safe stock adjustments and an append-only movement log. SQLite is the runnable local backend; a MySQL DDL equivalent and parameterized patterns are included.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
`python src/inventory.py` seeds fictional inventory in `output/inventory.sqlite` and lists current stock. Example adjustment: `python src/inventory.py --adjust P100 -2 "demo sale"`. The transaction rolls back if the product is missing or stock would become negative. [Open the inventory dashboard](https://nikitagulia.github.io/automated-sql-crud-pipeline/dashboard/).

## Data & safeguards
CSV contains eight fictional products, three at/below the sample reorder level. Database checks prohibit negative stock and invalid costs. All SQL is parameterized in the Python example. This educational sample is not a production inventory system.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
