// Funniest One-Line Review of Being Human Wins
// Writes a single-sentence product review of being human to entry.txt
// in MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Three stars: beautiful graphics, no save points, and the tutorial ends right when the bills start.";

// Self-check against the gate: 1-180 UTF-8 chars, at most 25 words.
const words = review.trim().split(/\s+/).length;
if (review.length < 1 || review.length > 180 || words > 25) {
  throw new Error(`review out of bounds: ${review.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
