# E-Commerce Customer Segmentation — RFM

A small, transparent Recency–Frequency–Monetary segmentation example derived from fictional orders. Includes deterministic Python transformation, segment dashboard and documented rule definitions.

![Dashboard screenshot](screenshots/dashboard-overview.png)

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
From the repository root run `python src/rfm.py`; it rebuilds `data/rfm_customers.csv` and `output/rfm_summary.json` from `data/transactions.csv`. Then [open the interactive dashboard](https://nikitagulia.github.io/ecommerce-customer-rfm-segmentation/dashboard/) or use the dashboard folder with a local HTTP server.

## Segment rules
As of 2025-06-30, Champions have recency ≤10 days and frequency ≥3; Loyal have frequency ≥3; Potential are recent (≤30 days) with fewer purchases; remaining customers are At risk. This simple rule-based illustration is not a validated marketing model.

All eight customer codes and 20 transactions are synthetic. The fixed rules classify two as Champions, two as Loyal, three as Potential, and one as At risk. This is sample-only and does not infer actual customer behavior.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
