# Monte Carlo Portfolio Scenario Simulation

A reproducible NumPy simulation of two hypothetical return profiles. It generates seeded paths and reports outcomes, volatility and maximum drawdown to demonstrate simulation concepts.

![Dashboard screenshot](screenshots/dashboard-overview.png)

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Install `requirements.txt`, then run `python src/simulate.py`. By default this creates 2,000 paths × 252 synthetic trading steps per profile with seed 42, writes scenario rows to `data/scenario_summary.csv` and a summary to `output/simulation_summary.json`. [Open the scenario dashboard](https://nikitagulia.github.io/monte-carlo-stock-risk-portfolio-simulation/dashboard/).

## Important limitations
All return assumptions are invented. At seed 42, illustrative 5th-percentile simulated returns are −16.74% (Balanced) and −26.67% (Growth). These are not forecasts, investment recommendations, calibrated market models or guarantees. Results are sensitive to assumptions and seed; this is not financial advice.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
