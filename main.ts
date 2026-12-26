// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse
// Writes a single-sentence excuse, in the umbrella's own voice, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse: shameless blame-shifting, specific everyday neglect
// (gas-station price, bent rib, a hundred drizzles), punchline last.
const LINE =
  "Look, you bought me for three dollars at a gas station, ignored my bent rib through a hundred drizzles, and only acted betrayed when the real storm came to collect the debt.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must not contain a newline");
  }
  if (line !== line.trim() || / {2}/.test(line)) {
    throw new Error("line must not have leading, trailing, or double spaces");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("line must be plain printable ASCII");
  }
  // Exactly one terminal period, and no internal sentence-ending
  // punctuation (. ! ?) that would read as a second sentence.
  if (!line.endsWith(".")) {
    throw new Error("line must end with a period");
  }
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("line must be a single sentence");
  }
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");
}

main();
