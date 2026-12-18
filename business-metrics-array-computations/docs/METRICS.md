# Metric definitions

For each monthly product-line row: gross profit = revenue − cost; target variance = revenue − target. Aggregate gross margin is (sum revenue − sum cost) / sum revenue, with a zero-denominator guard. Growth is period-over-period revenue change divided by prior revenue; the code returns 0 when a prior value is zero. Cumulative revenue uses NumPy `cumsum`.

Values are synthetic INR training examples, not statements or forecasts. Period growth is computed in the row order provided; sort/validate month chronology before using a new input.
