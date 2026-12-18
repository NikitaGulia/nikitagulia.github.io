# Statistical GroupBy Processing Tool

Descriptive statistical summaries for fully synthetic monthly sales observations. The project includes a reusable Python report and filterable dashboard.

![Dashboard screenshot](screenshots/dashboard-overview.png)

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Install Python 3.10+, then run `python src/summarize.py` at the repository root. The script writes grouped metrics to `output/groupby_summary.json`. Open `data/observations.csv` to review the input; use `python -m http.server 8000` for a local dashboard preview, or [open the hosted dashboard](https://nikitagulia.github.io/statistical-groupby-processing-tool/dashboard/).

## Analysis
Compare regions and categories using count, total, mean, median, standard deviation, minimum and maximum. The Python summary groups by region; the dashboard allows interactive segment filters. Descriptive summaries do not establish significance or cause.

## Data
20 invented rows, no customer identifiers. East has the largest sample revenue total (₹40,291) across five rows; this small constructed sample demonstrates grouped statistics only and must not be generalized to a real market.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
