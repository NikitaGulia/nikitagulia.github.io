# Data model & analysis notes

## Grain
`data/sample.csv` contains one row per month × department × account. Revenue, expense, profit and budget are monthly aggregated facts. Keep actuals and budget at the same grain before comparing.

## Star schema
Create `FactFinance` with MonthKey, DepartmentKey, AccountKey, Revenue, Expense, Profit and Budget. Add `DimDate`, `DimDepartment` and `DimAccount`; each dimension has a unique key and a one-to-many, single-direction relationship into the fact. Mark `DimDate[Date]` as the date table for YTD calculations. Measures are in `dax/measures.dax`.

For the flat-file starter, rename the imported table `Finance` and create `MonthDate` as the first day of each month:

```DAX
MonthDate = DATE(VALUE(LEFT(Finance[Month], 4)), VALUE(RIGHT(Finance[Month], 2)), 1)
DimDate = CALENDAR(MIN(Finance[MonthDate]), MAX(Finance[MonthDate]))
DimDepartment = DISTINCT(SELECTCOLUMNS(Finance, "Department", Finance[Department]))
DimAccount = DISTINCT(SELECTCOLUMNS(Finance, "Account", Finance[Account]))
```

Create one-to-many, single-direction links from each dimension to `Finance`; use `DimDate[Date]` → `Finance[MonthDate]` and the matching Department/Account columns.

## Interpretation
Margin is weighted: total profit divided by total revenue. Revenue variance is actual revenue less the sample budget. Figures are generated for demonstration and are not forecasts, actual financial statements or investment advice.
