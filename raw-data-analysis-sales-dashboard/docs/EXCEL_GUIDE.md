# Excel analysis guide

1. Import `data/sample.csv`; convert the range to a table named `Sales`.
2. Validate that OrderID is unique, Units are positive and Revenue is numeric.
3. Add a calculated `Month` column with `=TEXT([@OrderDate],"yyyy-mm")`.
4. Add PivotTables for Revenue by Region, Category and Month; add slicers for Region, Category and Channel.
5. Useful formulas:
   - Revenue: `=SUM(Sales[Revenue])`
   - Units: `=SUM(Sales[Units])`
   - Order lines: `=COUNTA(Sales[OrderID])`
   - Average discount: `=AVERAGE(Sales[DiscountPct])`
   - Revenue-weighted discount: `=SUMPRODUCT(Sales[Revenue],Sales[DiscountPct])/SUM(Sales[Revenue])`
6. Add a line chart for monthly revenue and a bar chart for region revenue. Label the currency INR.

The interactive browser dashboard is a companion preview; the formulas above can be reproduced in Excel using the supplied sample.
