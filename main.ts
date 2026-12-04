// Entry for "SOL Tomorrow: The Sharpest Call Wins" (make.fun).
// Writes the one-call forecast to entry.txt in the harness output dir.
// The text is fixed at build time from live market structure (3 Dec flush,
// positioning, lower high) so every grader run emits identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL settles at $64.50 tomorrow: Thursday's flush to $62.61 built open interest instead of clearing it, funding stayed positive, accounts still 2.93 long, and today's $70.68 bounce failed as a lower high, so thin Saturday liquidity drags price back to retest the flush. Wrong on a close above $70.70.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
