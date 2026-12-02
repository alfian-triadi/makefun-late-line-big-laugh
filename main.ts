// Late Line, Big Laugh — the funniest excuse for being late to work.
// One line, 1-140 characters, written to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My five alarms formed a union and went on strike, so I stayed in bed out of solidarity.";

// Gate: the entry must be 1-140 characters of real text, never only whitespace.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Where the entry goes: /output by default, overridable through
// MAKEFUN_OUTPUT_DIR so the run can be checked locally.
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), ENTRY, "utf8");

// Round-trip self-check: read the file back and confirm it is byte-identical.
const roundTrip = readFileSync(join(destination, "entry.txt"), "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt differs from ENTRY");
}

console.log(ENTRY);
