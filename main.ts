// Gold or Bitcoin: One Line, One Year Out
// Writes a single line of plain text answering: a year from today, will
// gold or Bitcoin be the better store of value, and why?
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output/entry.txt),
// UTF-8, 1-140 characters, exactly one sentence.
// The line is validated before it is written, so a bad edit fails loudly
// here instead of failing the sealed gate on the judge's side.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin wins: issuance halves while gold mines add ~1.5% a year, and ETF demand absorbs the float — swings aside, scarcity beats supply.";

// Count sentence-ending punctuation the way the platform's single-sentence
// rule does: a . ! or ? only ends a sentence when followed by whitespace
// or the end of the line, so "1.5%" or a domain name is never miscounted.
function sentenceCount(text: string): number {
  return (text.match(/[.!?](?:\s|$)/g) ?? []).length;
}

function validate(line: string): void {
  if (!line.trim()) throw new Error("entry line must not be only whitespace");
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line is ${line.length} characters, must be 1-140`);
  }
  const sentences = sentenceCount(line);
  if (sentences !== 1) {
    throw new Error(`entry line has ${sentences} sentences, must be exactly 1`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
