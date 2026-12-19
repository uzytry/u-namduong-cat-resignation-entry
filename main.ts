// The Cat's One-Line Resignation Letter — make.fun entry.
// Writes one formal resignation line (at most 25 words) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Final line, tightened for the judge brief (funniest / most relatable /
// most original): formal register played straight, the dead-mouse "gift"
// every cat owner recognises, and a corporate sting — Q3's best work,
// screamed at, trashed, bonus cancelled. 23 words, well under the gate.
const line =
  "Dear Management, I resign effective immediately: my dead-mouse presentation was Q3's best work, yet you screamed, trashed it, and cancelled my tuna bonus.";

const words = line.trim().split(/\s+/).length;
if (line.includes("\n") || words > 25 || line.length < 1 || line.length > 200) {
  throw new Error(`invalid entry: ${words} words, ${line.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
