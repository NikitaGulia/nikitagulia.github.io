# Relational Database Connector Interface

A safe database-access demo showing schema constraints, repeatable import, parameterized regional filtering and a small repository layer. Uses SQLite locally so it runs without a database server; a MySQL-compatible schema is included.

![Dashboard screenshot](screenshots/dashboard-overview.png)

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Run `python src/demo.py --region North`. The script imports the fictional CSV into `output/orders.sqlite` and executes a bound-parameter query. `sql/schema.mysql.sql` shows equivalent MySQL DDL; no live MySQL server is bundled. Never commit credentials.

[Open the sample data dashboard](https://nikitagulia.github.io/relational-database-connector-interface/dashboard/). Dataset has 12 fabricated order rows.

## Security notes
Queries use bound parameters; schemas constrain quantity and price; database credentials are not stored in code. The local demonstration does not claim a live MySQL server connection.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
