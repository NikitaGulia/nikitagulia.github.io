# Dataset model & join checks

`orders.csv` is the fact table at order-line grain. `products`, `regions` and `customers` each have one unique dimension row per key. Join direction is fact foreign key → unique lookup key; validated many-to-one joins preserve fact row count. The loader raises on duplicate order keys, duplicate dimension keys or orphan foreign keys.

`merged_sales.csv` includes descriptive attributes and calculated `Revenue = Units × UnitPrice`, `GrossProfit = Units × (UnitPrice − UnitCost)`. The audit JSON reports input/output row counts and unmatched-key count. All values are fictional.
