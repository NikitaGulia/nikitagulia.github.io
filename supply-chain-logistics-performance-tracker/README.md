# Supply Chain & Logistics Performance Tracker

Interactive portfolio dashboard for supplier reliability, warehouse fulfillment, order lead times and on-time delivery. Every row is fictional and generated for demonstration; no real supplier or company data is used.

![Supply chain dashboard overview](screenshots/dashboard-overview.png)

## Open and run
- [Open the interactive dashboard](https://nikitagulia.github.io/supply-chain-logistics-performance-tracker/dashboard/).
- Or run locally: clone this repository, start `python -m http.server 8000`, and open `http://localhost:8000/dashboard/`. Internet is needed for the hosted dashboard engine and Chart.js.
- Import `data/sample.csv` into Power BI, rename the table to `Orders`, and create the measures in `dax/measures.dax` to reproduce the analytical view.

## Dashboard
Filter by region, warehouse and supplier. KPI cards show order count, weighted fill rate, on-time delivery and average lead time. Charts compare order value by region and monthly order value. The records table exposes the selected synthetic rows.

## Data & model
`data/sample.csv` has one row per fictional order. The recommended star schema and relationship directions are documented in `docs/DATA_MODEL.md`. Use one-to-many, single-direction relationships from Date, Supplier, Product, Warehouse and Region dimensions into the order-line fact.

## Measures & interpretation
Measures include orders, ordered/shipped units, weighted fill rate, on-time rate, lead time and order value. Review the small sample counts before comparing segments; the data are illustrative and do not support real procurement decisions.

## Verified sample findings
In the 18 generated rows, weighted fill rate is 97.1%, on-time delivery is 66.7%, and average lead time is 6 days. The North sample segment has ₹741,600 order value. These describe only the constructed data, not a real supplier's performance.

## Repository map
- `dashboard/` — dashboard entry point
- `data/` — synthetic CSV
- `dax/` — Power BI measures
- `docs/` — model guidance and sample findings
- `screenshots/` — captured dashboard overview

**Author:** Nikita Gulia · **License:** portfolio/educational sample.
