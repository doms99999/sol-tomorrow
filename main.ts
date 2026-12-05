// Entry for "SOL Tomorrow: The Sharpest Call Wins" (make.fun).
// Writes the one-call forecast to entry.txt in the harness output dir.
// The text is fixed at build time from the fresh Saturday-evening market
// read (Sat 5 Dec, OKX) so every grader run emits identical bytes.
//
// Thesis drivers behind the $52.50 settle call (292 chars, ≤300 limit):
// - Failed bounce: Saturday's relief bounce stalled at $58.14 and faded
//   to $56.04, hourly closes capped at $57.80 — buyers never held it.
// - Crowded longs remain: funding is back at +0.01%/8h and accounts
//   still sit ~3.5 long (about 80% long top traders), so crowded
//   dip-buyers stay fuel for a second leg down.
// - BTC $43k hold caps bounces: BTC held above $43k all day, so the
//   crash tailwind is gone — but that hold only caps relief bounces;
//   it does not rescue crowded SOL longs.
// - Thin Sunday books: no fresh bid under those longs into thin
//   Sunday liquidity favors a second leg to the $51.64 flush low and
//   a $52.50 settle; only a close above $58.50 proves the failed
//   bounce wrong.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL settles at $52.50 tomorrow: Saturday's bounce failed at $58.14 and faded to $56.04, funding is back at +0.01% with accounts still 3.5 long, and BTC's $43k hold caps bounces — crowded dip-buyers fuel a second leg to the $51.64 flush low on thin Sunday books. Wrong on a close above $58.50.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
