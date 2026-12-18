# Data model & analysis notes

## Grain and fields
`data/sample.csv` has one fictional order line per `OrderID`. Ordered/shipped units and order value are facts; supplier, product, warehouse and region are descriptive dimensions. `OrderDate` is the order date; delivery timing is represented by lead days and the on-time flag.

## Recommended Power BI star schema
- `FactOrders`: OrderID, OrderDateKey, ProductKey, SupplierKey, WarehouseKey, ordered units, shipped units, lead days, on-time flag and order value.
- `DimDate`, `DimProduct`, `DimSupplier`, `DimWarehouse`, `DimRegion` with unique keys.

Create one-to-many, single-direction relationships from each dimension to `FactOrders`. Keep the fact grain at one order line. Avoid bidirectional filters and duplicate dimension keys. DAX examples are in `dax/measures.dax`.

For a quick Power BI model from the flat CSV (rename the imported table `Orders`), create unique dimensions:

```DAX
DimDate = CALENDAR(MIN(Orders[OrderDate]), MAX(Orders[OrderDate]))
DimRegion = DISTINCT(SELECTCOLUMNS(Orders, "Region", Orders[Region]))
DimWarehouse = DISTINCT(SELECTCOLUMNS(Orders, "Warehouse", Orders[Warehouse]))
DimSupplier = DISTINCT(SELECTCOLUMNS(Orders, "Supplier", Orders[Supplier]))
DimProduct = DISTINCT(SELECTCOLUMNS(Orders, "Product", Orders[Product]))
```

In Model view, relate each dimension label/key one-to-many to the matching `Orders` column, with single-direction filters into `Orders`. Mark `DimDate[Date]` as the date table if adding date-intelligence measures.

## Verified sample
Metrics can be recomputed in the live dashboard from 18 fictional rows. The sample intentionally includes both fully fulfilled and late/short shipments to demonstrate fill-rate and on-time measures. A small synthetic sample is not a supplier service-level estimate.
