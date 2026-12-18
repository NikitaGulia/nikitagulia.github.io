# Automated Inventory & Demand Forecasting Model

Excel-oriented stock planning case study with weekly synthetic demand, receipts, supplier lead times, ending stock and stockout indicators. Values are invented for demonstration; no actual inventory is represented.

![Inventory planning dashboard overview](screenshots/dashboard-overview.png)

## Use the project
1. Open `data/sample.csv` in Excel and convert it to a table.
2. Use `docs/EXCEL_GUIDE.md` for inventory formulas, conditional formatting and what-if reorder planning.
3. [Open the interactive dashboard preview](https://nikitagulia.github.io/automated-inventory-demand-forecasting/dashboard/).
4. For local preview, run `python -m http.server 8000` and open `/dashboard/`; the hosted dashboard engine and Chart.js require internet.

## Measures & model
Dashboard filters compare product and warehouse; KPIs include closing stock, average demand, stockout count and lead time. `docs/DATA_MODEL.md` documents the product-location-week grain and recommended date/product/warehouse dimensions.

Reorder policies require service-level, demand-variability and lead-time assumptions. The sample is too small to recommend real purchases or claim forecast accuracy.

Sample output across 18 rows: 505 closing-stock units, 30.3 average weekly demand, 3 stockout rows and 5.7 average lead days. These figures illustrate calculations only.

**Author:** Nikita Gulia · **License:** portfolio/educational sample.
