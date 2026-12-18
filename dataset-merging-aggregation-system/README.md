# Dataset Merging & Aggregation System

A complete Pandas/CSV case study that combines fictional order facts with product, region and customer lookup tables, validates keys, and generates an interactive dashboard dataset.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
1. Install Python 3.10+; this project uses the standard library only.
2. From this repository root run `python src/merge_data.py`.
3. Review `data/merged_sales.csv` and `output/merge_audit.json`.
4. [Open the interactive dashboard](https://nikitagulia.github.io/dataset-merging-aggregation-system/dashboard/). Filters recalculate KPIs and charts from the committed merged CSV.

## Data model
`orders.csv` is the fact grain (one order line); `products.csv`, `regions.csv` and `customers.csv` are unique-key dimensions. Many-to-one lookups are validated before the joins. Unknown keys and duplicate dimension keys fail loudly rather than disappearing silently.

## Sample finding
The 20 synthetic order lines merge with zero unmatched keys and total ₹168,639 in sample revenue. These fabricated records are not actual sales. See `docs/DATA_MODEL.md` for join-grain and relationship notes.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
