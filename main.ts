// One Line, 2027: The Bold Bitcoin and AI Call
// Writes one bold, checkable 2027 prediction about Bitcoin and AI to
// /output/entry.txt — a single line of at most 180 characters.
//
// The call: by 30 June 2027 Bitcoin tops $250,000 after the first $1bn
// single Bitcoin buy by an AI-run fund. Live BTC at build time was
// ~$44,130 (CoinGecko, -12.4% in 24h) after a ~29% four-day crash, so
// $250,000 is a bold ~5.7x call — and the named event (the first $1bn
// single buy by an AI-run fund) makes it falsifiable, not just a number.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "By 30 June 2027 Bitcoin tops $250,000 after the first $1bn single Bitcoin buy by an AI-run fund.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: 1–180 UTF-8 characters, not only whitespace.
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > 180) {
    throw new Error(`entry is ${charCount} chars, must be 1-180`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The line must name Bitcoin, AI and 2027 together.
  for (const token of ["Bitcoin", "AI", "2027"]) {
    if (!LINE.includes(token)) {
      throw new Error(`entry must name ${token}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the line above.
  const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
  if (roundTrip !== LINE) {
    throw new Error("round-trip mismatch: file content differs from the line");
  }
  console.log(`wrote ${charCount} chars to ${OUTPUT_PATH}`);
}

main();
