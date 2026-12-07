// doomsday-disney-2b — "The End Is Nigh: Funniest Doomsday Prediction"
// make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// v2 entry: Disney serves Earth's orbit a cease-and-desist so 2033 never arrives.
// Plain Node.js, standard library only. No arguments, no network, no clock.
// Writes the one locked line verbatim to <output dir>/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "December 31, 2032: Minutes before Snow White hits public domain, Disney serves Earth's orbit a cease-and-desist so 2033 never arrives.";

// The gate accepts 1–200 characters. This entry is locked at exactly 134.
if (ENTRY.length !== 134) {
  throw new Error(`ENTRY must be exactly 134 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}

// The grader's gate path is /output. A local run may point elsewhere by
// setting MAKEFUN_OUTPUT_DIR; nothing else changes the destination.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), ENTRY, "utf8");

// Read-back: the file on disk must be byte-identical to the locked text,
// or the run fails loudly instead of shipping a silent mismatch.
if (readFileSync(join(OUT_DIR, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
