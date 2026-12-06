// One Line, No Mercy: Roast Your Codebase — entry program.
// Writes exactly one roast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No trailing newline: the file holds the line and nothing else.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The roast: a codebase whose TODO graveyard only ever shrinks by one
// meta-joke. Specific, true-feeling, and it lands on the last clause.
const LINE =
  "This codebase has 312 TODOs, the oldest from 2019, and the only one ever closed was the one that said 'delete this TODO'.";

if (LINE.length > 180) {
  throw new Error(`Entry line is ${LINE.length} characters, over the 180 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: file permissions are not essential to the entry itself.
}
