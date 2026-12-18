# Excel analysis guide

1. Import `data/sample.csv` and format it as an Excel table named `Orders`.
2. Use `=SUM(Orders[NetRevenue])` for net revenue, `=COUNTA(Orders[OrderID])` for sample order lines and `=SUM(Orders[Units])` for units.
3. Use `=COUNTIF(Orders[OrderStatus],"Cancelled")/COUNTA(Orders[OrderID])` for cancellation rate.
4. Build PivotTables by Category and Region; add slicers for Channel and OrderStatus.
5. Add a date/month grouping and a monthly net-revenue line chart. Keep Gross Revenue and Net Revenue clearly distinguished.

The browser dashboard is an interactive companion. The dataset is fictional and small, for formula and chart practice only.
