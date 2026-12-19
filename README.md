# Sharpe-ratio climb — desk leaf pack

make.fun desk round **Sharpe-ratio climb** ($250 pool, free entry). `DESK.json` names the campaign; `main.ts` is the strategy-change leaf: EMA trend signal (tanh-bounded) sized by volatility targeting (40% target, tuned on local synthetic sweep), position capped at 1.5x, with a 30% turnover band so rebalancing costs don't eat the Sharpe net of costs — checked on 256 fresh synthetic paths by the desk.

Run: `node test.js` (64 local synthetic paths vs buy-and-hold).

[![make.fun](https://make.fun/badge/desk-sharpe-climb-20261217.svg)](https://make.fun/bounty/desk-sharpe-climb-20261217) ![rank](https://make.fun/badge/desk-sharpe-climb-20261217/qvaultapp/makefun-sharpe-desk/rank.svg) ![reward](https://make.fun/badge/desk-sharpe-climb-20261217/qvaultapp/makefun-sharpe-desk/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/desk-sharpe-climb-20261217).
