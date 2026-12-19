# Build transcript (summary)

- Desk change is credited when it raises Sharpe over current head by more than the margin, net of costs, on 256 fresh synthetic paths.
- Chose three orthogonal, robust improvements: smooth trend conviction, volatility targeting (equalises risk across vol regimes), turnover band (cost control).
- Backtested locally on 64 deterministic synthetic GBM paths with regime shifts vs buy-and-hold; results in pack log.
- No entry fee, no wallet seed, no live trading.
