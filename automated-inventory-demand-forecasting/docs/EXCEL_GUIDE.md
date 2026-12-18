# Excel inventory model guide

1. Import `data/sample.csv` as an Excel table named `Inventory`.
2. Verify weekly grain and add filters/slicers for Product and Warehouse.
3. Suggested formulas:
   - Calculated ending balance: `=[@OpeningStock]+[@Receipts]-[@Demand]`
   - Stockout indicator: `=IF([@ClosingStock]<=0,"Yes","No")`
   - Weeks of cover: `=IFERROR([@ClosingStock]/[@Demand],0)`
   - Reorder point: `=AverageWeeklyDemand*LeadTimeWeeks+SafetyStock`
4. Use conditional formatting for low stock and a line chart for weekly demand.
5. Use What-if Analysis to compare lead-time and safety-stock assumptions; document assumptions next to the result.

The CSV is fictional and is intended to teach model construction, not to guide real purchasing.
