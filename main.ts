// Gold or Bitcoin: One Line, One Year Out
// Writes a single line of plain text answering: a year from today, will
// gold or Bitcoin be the better store of value, and why?
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output/entry.txt),
// UTF-8, 1-140 characters, exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin wins: issuance halves while gold mines add ~1.5% a year, and ETF demand absorbs the float — swings aside, scarcity beats supply.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
