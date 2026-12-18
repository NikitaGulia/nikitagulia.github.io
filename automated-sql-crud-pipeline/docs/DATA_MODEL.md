# Inventory schema and transaction behavior

`inventory` has one row per product with non-negative on-hand quantity and reorder level. `movements` records each stock change with a foreign key back to the product. `src/inventory.py` applies the quantity update and movement insert in one SQLite transaction; insufficient/negative stock raises before commit. The included MySQL DDL mirrors the table constraints.

Demo stock is synthetic. A production workflow additionally needs user authorization, audit retention, concurrency/idempotency controls, backup and reconciliation.
