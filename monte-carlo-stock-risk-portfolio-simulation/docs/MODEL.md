# Simulation design & limitations

`src/simulate.py` uses `numpy.random.default_rng(seed)` and a simple independent normal daily-return assumption. Each path compounds 252 daily returns from a ₹100,000 notional start. Volatility is annualized with √252; maximum drawdown is calculated relative to each path's running peak. The output is a pedagogical assumption experiment, not a calibrated model.

Changing the seed creates a different sample. A fixed seed gives reproducibility, not predictive accuracy. Real returns can have fat tails, autocorrelation, regime shifts, fees, liquidity constraints and other effects omitted here. Never use these scenarios as personal investment advice.
