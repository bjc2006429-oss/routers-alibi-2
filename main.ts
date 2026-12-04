// The Router's Alibi — a one-line entry for make.fun.
// The router insists it never dropped anyone: the microwave called for a
// commercial break mid-finale and outvoted it 2–1. This program writes that
// alibi to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output by default) and
// prints it together with its character count.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't drop you. Your microwave and I agreed the finale deserved a commercial break, and I was outvoted 2–1.";

// The competition allows a single line of 1-140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  fail(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${ENTRY.length}`);
}

if (ENTRY.includes("\n")) {
  fail("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars)`);
