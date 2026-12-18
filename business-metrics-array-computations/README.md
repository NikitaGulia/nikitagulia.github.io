# Business Metrics Array Computations

A NumPy vectorization exercise for revenue, gross profit, margin, target variance, growth and cumulative totals over fictional monthly product-line data.

![Dashboard screenshot](screenshots/dashboard-overview.png)

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Install Python 3.10+ and dependencies with `pip install -r requirements.txt`, then run `python src/metrics.py`. The script saves `output/metrics_report.json`. [Open the interactive dashboard](https://nikitagulia.github.io/business-metrics-array-computations/dashboard/) for product-line filters and trend charts.

## Measures
Revenue and cost arrays are summed separately; margin uses total profit / total revenue (weighted, not an average of row percentages). Month growth is calculated within each product line with a zero-denominator guard. The 12 fictional rows total ₹47,72,000 revenue, ₹16,37,000 profit, 34.3% weighted margin and ₹1,57,000 above target; not business reporting.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
