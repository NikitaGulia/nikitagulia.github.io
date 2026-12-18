# RFM feature definitions

As-of date: 2025-06-30.
- Recency: calendar days between the customer's most recent order and as-of date; lower means more recent.
- Frequency: number of synthetic order rows; higher means more frequent.
- Monetary: sum of synthetic order values in INR.
- Champions: Recency ≤10 days AND Frequency ≥3.
- Loyal: Frequency ≥3 and not Champion.
- Potential: Frequency <3 and Recency ≤30 days.
- At risk: all remaining sample customers.

Rules are transparent heuristics, not trained scores or claims about real customers. Customer codes and all transactions are invented.
