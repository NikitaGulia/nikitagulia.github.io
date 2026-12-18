# Financial Revenue & Profit Margin KPI Dashboard

Interactive financial case study covering fictional monthly department revenue, expense, profit and budget comparisons. All values are invented for learning; this is not company financial reporting or investment advice.

![Financial KPI dashboard overview](screenshots/dashboard-overview.png)

## Open and run
- [Open the interactive dashboard](https://nikitagulia.github.io/financial-revenue-profit-margin-dashboard/dashboard/).
- Local preview: clone the repo, run `python -m http.server 8000`, then open `http://localhost:8000/dashboard/`. Internet is needed for the shared dashboard engine and Chart.js.
- For Power BI, import `data/sample.csv`, rename its table to `Finance`, add measures from `dax/measures.dax` and follow `docs/DATA_MODEL.md`.

## Dashboard & KPIs
Department and account filters update revenue, gross profit, profit margin and budget variance. Charts compare revenue across departments and months; the table shows the selected sample records.

## Data model
The CSV grain is one month × department × account. Add a unique month/date dimension and account and department dimensions. Relate each dimension one-to-many to the finance fact with single-direction filters. Keep actuals and budget at the same grain before comparing them.

## Sample findings
Use the dashboard to inspect the fictional sample. Any differences are intentionally illustrative and should not be read as real company performance or a forecast. Measures use aggregated values; margin is weighted as total profit divided by total revenue.

The 18 sample rows sum to ₹68,53,000 revenue, ₹22,66,000 profit, 33.1% weighted margin and ₹1,43,000 positive budget variance. Sales is the largest department in this sample. All values are synthetic.

## Files
`data/sample.csv`, `dashboard/`, `dax/measures.dax`, `docs/DATA_MODEL.md`, `screenshots/`.

**Author:** Nikita Gulia · **License:** portfolio/educational sample.
