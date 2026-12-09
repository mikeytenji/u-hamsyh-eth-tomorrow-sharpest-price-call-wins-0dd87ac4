# ETH Tomorrow: Sharpest Price Call Wins

Entry for the make.fun bounty **"ETH Tomorrow: Sharpest Price Call Wins"** — one sharp ETH price call for the next trading day: a firm direction, one checkable catalyst, and one exact invalidation price.

[![make.fun bounty](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/mikeytenji/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/mikeytenji/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

## The call

> Tomorrow ETH drops to $1,380 as Wednesday's Fed hike to 4.00-4.25% keeps risk off and the ETF outflow streak extends. Invalidated above $1,470.

- **Direction:** SHORT — ETH drops, consistent with a -13.75% seven-day downtrend and spot near $1,433-1,437.
- **Catalyst:** the Fed decision on Wednesday 9 Dec (14:00 ET), with markets pricing a 25bp hike to 4.00-4.25% at 93-95% probability.
- **Invalidation:** a single exact price — above $1,470, just over the 24-hour high of ~$1,467.

## How it works

`main.ts` (Node.js stdlib only, no network, no exec, no wallet) writes the call to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` when set) and prints it to stdout. It validates the call first: 1-240 characters and 1-2 sentences.

```sh
node main.ts
```
