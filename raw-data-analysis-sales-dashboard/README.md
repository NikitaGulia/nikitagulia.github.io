# Raw Data Analysis & Sales Dashboard

Excel-oriented sales analysis project with a clean synthetic order-line dataset and an interactive dashboard preview. The data are generated for this portfolio and do not describe real sales.

![Sales analysis dashboard overview](screenshots/dashboard-overview.png)

## Use the project
1. Open `data/sample.csv` in Excel and convert it to a table.
2. Follow `docs/EXCEL_GUIDE.md` to build PivotTables, formula checks, charts and region/category/channel slicers.
3. [Open the interactive dashboard preview](https://nikitagulia.github.io/raw-data-analysis-sales-dashboard/dashboard/).
4. For local preview, clone the repo and serve it with `python -m http.server 8000`; open `/dashboard/`. Internet is needed for the hosted engine and Chart.js.

## Dataset & analysis
Each row is a fictional order line with date, region, category, channel, units, revenue and discount. Dashboard filters recalculate revenue, order lines, units, average discount, regional totals and monthly trend.

## Modeling
Recommended Excel tables and Power Pivot relationships are described in `docs/DATA_MODEL.md`. Keep one row per order line; use a date dimension and product/region/channel lookup tables for reusable slicers.

All sample findings are descriptive of this small constructed dataset only; do not treat them as commercial results.

The 16 generated order lines total ₹1,33,550 revenue and 54 units; average row discount is 3.4%. West is the largest regional segment at ₹60,180. These are calculated sample values, not actual sales.

**Author:** Nikita Gulia · **License:** portfolio/educational sample.
