# Data model

`data/sample.csv` is a synthetic order-line table with one row per OrderID. Keep revenue, units and discount at this grain. For Power Pivot, create `FactSales` and dimensions for date, region, product/category and channel; relate each unique dimension key one-to-many into the fact using single-direction filtering.

The dashboard shows row count, revenue, units, average discount and sales distribution. Distinguish average row discount from revenue-weighted discount; the starter formula guide documents both. All records are fictional and must not be represented as actual sales.
