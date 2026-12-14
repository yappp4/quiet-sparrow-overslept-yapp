// SPDX-License-Identifier: MIT
// One line of comedy for "The Funniest Excuse You Overslept With":
// a promise kept nineteen times, five minutes at a time.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here; // anchor: never resolve entry files from the working directory

const line =
  "I promised my 6:20 alarm five more minutes, kept that promise 19 times, and woke at 7:55 a man of my word.";

// The arithmetic is part of the joke: 6:20 + 19 x 5 minutes = 7:55.
const snoozedMinutes = 19 * 5;
if (6 * 60 + 20 + snoozedMinutes !== 7 * 60 + 55) {
  throw new Error("snooze arithmetic no longer lands on 7:55");
}

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-120 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
console.log(`${line} (${line.length} characters)`);
