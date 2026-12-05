// Entry for "SOL Tomorrow: The Sharpest Call Wins" (make.fun).
// Writes the one-call forecast to entry.txt in the harness output dir.
// The text is fixed at build time from the fresh overnight market read
// (Sat 5 Dec morning, OKX) so every grader run emits identical bytes.
//
// Thesis drivers behind the $52.50 settle call:
// - Overnight capitulation flush: SOL flushed to $51.64 through the
//   prior base — downside momentum, not a base build.
// - OI cut without a washout of longs: open interest fell from $253M
//   to $151M in the flush, yet accounts still sit 3.58 long
//   dip-buying, so crowded dip-buyers remain fuel for a second leg.
// - BTC shelf break: BTC broke its $50,732 shelf and flushed to
//   $41,540, removing the market-wide bid that held SOL's prior base.
// - Momentum into thin books: price already bleeding again from
//   $57.56 into thin Sunday liquidity favors a retest of the flush
//   low and a $52.50 settle; only a close above $57.90 proves the
//   breakdown failed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL settles at $52.50 tomorrow: the overnight flush to $51.64 cut open interest from $253M to $151M yet accounts still sit 3.58 long dip-buying, BTC broke its $50,732 shelf and flushed to $41,540, and price is already bleeding again from $57.56 on thin Sunday books. Wrong on a close above $57.90.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
