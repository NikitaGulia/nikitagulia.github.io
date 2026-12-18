# Advanced Data Wrangling Framework

Reproducible Pandas workflow for validating, standardizing and profiling synthetic sales CSV rows. The raw sample intentionally contains whitespace, case variations, a duplicate and a missing region; the pipeline produces a clean CSV and machine-readable quality report.

![Data quality dashboard overview](screenshots/dashboard-overview.png)

## Run
1. Use Python 3.10+ and install `requirements.txt`.
2. Run `python src/wrangle.py` from the repository root.
3. Inspect `data/cleaned_sales.csv` and `output/quality_report.json`.
4. [Open the interactive clean-data dashboard](https://nikitagulia.github.io/advanced-data-wrangling-framework/dashboard/).

## Pipeline
`src/wrangle.py` preserves raw input, trims text, normalizes category labels, validates dates and positive quantities, removes exact duplicate records, and reports rows removed or unresolved. It does not silently invent missing regions.

## Data & interpretation
`data/messy_sales.csv` is entirely fictional. The dashboard reads the committed cleaned example. Review `docs/DATA_MODEL.md` for field definitions and transformation notes. Never upload customer-identifiable or confidential source data.

The reproducible run reads 17 rows, removes 1 exact duplicate, labels 1 missing region as `Unknown`, and writes 16 cleaned rows with ₹1,33,550 total sample revenue. See `output/quality_report.json` for the run report.

**Author:** Nikita Gulia · **License:** portfolio/educational sample.
