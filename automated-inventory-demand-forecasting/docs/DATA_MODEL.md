# Data model

`data/sample.csv` grain: one product × warehouse × week. `ClosingStock` is a precomputed weekly ending balance for this training extract. For a production pipeline, derive ending inventory from opening stock + receipts − demand and validate it against the next period's opening balance.

Recommended model: `FactInventoryWeekly` with WeekKey, ProductKey, WarehouseKey, opening stock, demand, receipts, ending stock, lead days and stockout flag. Add unique `DimWeek`, `DimProduct` and `DimWarehouse` dimensions and one-to-many, single-direction relationships into the fact.

A reorder point normally uses average demand during lead time plus safety stock; the safety-stock method and demand variability assumptions are not estimated from this tiny sample. No purchase recommendation should be based on these rows.
