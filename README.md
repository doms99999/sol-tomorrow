# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/doms99999/sol-tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/doms99999/sol-tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One exact settle price for tomorrow, the positioning evidence that forces it, and the single close that proves it wrong — a call built to be checked, not just read.

## The call

SOL settles at $64.50 tomorrow: Thursday's flush to $62.61 built open interest instead of clearing it, funding stayed positive, accounts still 2.93 long, and today's $70.68 bounce failed as a lower high, so thin Saturday liquidity drags price back to retest the flush. Wrong on a close above $70.70.

## Why this number

- Thursday 3 Dec flushed SOL from $72.76 to $62.61 on 3.6x normal volume, yet open interest rose into the drop ($241M to $253M on OKX) instead of clearing — positioning got heavier, not cleaner.
- Funding stayed positive (+0.01%) through a 14% intraday fall and long/short accounts still sit at 2.93, so crowded longs were never forced out.
- Friday's bounce died at $70.68, a lower high under the two-week $72–74 supply shelf, with BTC below $51k pressing its own invalidation.
- Saturday books are thin: with no fresh bid under a crowded long, price drifts back to retest the flush zone and settles near $64.50. A close above $70.70 breaks the lower-high structure and kills the call.

## How it was chosen

24 candidate calls (bearish, bullish, neutral) were judged blind, pairwise, in both label orders against the published brief. The champion went 5-0 in a six-way final round-robin, then a revision pass added the positive-funding evidence and a close-based invalidation; the revised text beat the champion and both sibling revisions 2-0 in every pairing.

## Run

`node main.ts` writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
