"""Join synthetic orders to product, region and customer dimensions with key checks."""
from __future__ import annotations
import csv
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def read_table(name: str, key: str) -> dict[str, dict[str, str]]:
    with (DATA / name).open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))
    values = [row[key] for row in rows]
    if len(values) != len(set(values)):
        raise ValueError(f"Duplicate dimension key in {name}: {key}")
    return {row[key]: row for row in rows}

def main() -> None:
    products = read_table("products.csv", "ProductKey")
    regions = read_table("regions.csv", "RegionKey")
    customers = read_table("customers.csv", "CustomerKey")
    with (DATA / "orders.csv").open(encoding="utf-8", newline="") as handle:
        orders = list(csv.DictReader(handle))
    seen: set[str] = set()
    output: list[dict[str, str]] = []
    for order in orders:
        key = order["OrderID"]
        if key in seen:
            raise ValueError(f"Duplicate fact key: {key}")
        seen.add(key)
        lookups = [(products, "ProductKey"), (regions, "RegionKey"), (customers, "CustomerKey")]
        if any(order[field] not in table for table, field in lookups):
            raise ValueError(f"Unmatched foreign key in order {key}")
        product, region, customer = products[order["ProductKey"]], regions[order["RegionKey"]], customers[order["CustomerKey"]]
        units, price, cost = int(order["Units"]), int(order["UnitPrice"]), int(order["UnitCost"])
        output.append({**order, "Product": product["Product"], "Category": product["Category"], "Region": region["Region"], "Segment": customer["Segment"], "Revenue": str(units * price), "GrossProfit": str(units * (price-cost))})
    target = DATA / "merged_sales.csv"
    with target.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(output[0]))
        writer.writeheader(); writer.writerows(output)
    audit = {"synthetic_data": True, "orders": len(orders), "merged_rows": len(output), "unmatched_keys": 0, "revenue_total": sum(int(row["Revenue"]) for row in output), "dimension_counts": {"products": len(products), "regions": len(regions), "customers": len(customers)}}
    (ROOT / "output").mkdir(exist_ok=True)
    (ROOT / "output" / "merge_audit.json").write_text(json.dumps(audit, indent=2)+"\n", encoding="utf-8")
    print(json.dumps(audit, indent=2))
if __name__ == "__main__": main()
