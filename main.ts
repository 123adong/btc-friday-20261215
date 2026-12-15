// Bitcoin Next Friday: One Number, One Reason — entry for make.fun
// Bounty: https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c
//
// Writes exactly one line to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// The call, made on Tuesday Dec 15, 2026 with BTC near $45,700 after a
// roughly 4% daily drop: one exact number for Friday Dec 18, and the
// single reason — a long-liquidation cascade through the $46,500 shelf
// into thin holiday liquidity, leaving the $43,900 shelf as the magnet.
const ENTRY =
  "BTC $44,180 on Friday, Dec 18: $463M in long liquidations just broke $46,500 support, and thin holiday liquidity leaves $43,900 as the next shelf.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateGate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read back and verify byte-for-byte: a silent truncation or encoding
// surprise would void the entry, so fail loudly instead.
const written = readFileSync(OUTPUT_PATH);
const roundTripped = written.toString("utf8");
if (roundTripped !== ENTRY || !written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt is not the entry");
}
validateGate(roundTripped);
console.log(`wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
