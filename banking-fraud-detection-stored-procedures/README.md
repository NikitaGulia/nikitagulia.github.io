# Synthetic Transaction Review Rules

A transparent rule-engine demonstration that flags hypothetical transactions for human review using an amount threshold and short-window transaction velocity. Includes reproducible Python output and a MySQL schema/procedure example.

![Dashboard screenshot](screenshots/dashboard-overview.png)

## Run
Run `python src/review_rules.py` from the repository root. It writes `output/review_results.csv` with each transaction's rule reasons. The default illustrative threshold is ₹25,000 and velocity is 3 transactions within 60 minutes for one synthetic account; it flags three of 16 sample rows for review. [Open the review dashboard](https://nikitagulia.github.io/banking-fraud-detection-stored-procedures/dashboard/).

## Responsible use
All account codes and transactions are fictional. A flag is not proof of fraud. Production models need governance, privacy safeguards, calibration, bias review and trained human investigators; this portfolio project is not a detection service.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
