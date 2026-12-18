# Data model

`data/sample.csv` has one row per synthetic e-commerce order line. `Revenue` is gross value and `NetRevenue` excludes the sample discount/cancellation adjustment. Do not mix gross and net measures.

Recommended Power Pivot design: `FactOrders` with OrderDateKey, ProductKey, RegionKey, ChannelKey, status, units, gross revenue and net revenue. Relate unique `DimDate`, `DimProduct`, `DimRegion` and `DimChannel` dimensions one-to-many into the fact with single-direction filters.

Use order-line count rather than distinct invoices because the provided OrderID is line-unique. In a real multi-line order dataset, count distinct OrderID at order grain. All included records are fabricated.
