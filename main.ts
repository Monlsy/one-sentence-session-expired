// Your Session Has Expired: The One-Line Version That Hurts —
// make.fun entry.
//
// The program writes a single painfully relatable one-liner about a
// session expiring to $MAKEFUN_OUTPUT_DIR/entry.txt (the file the
// sealed gate reads). The line: an hour spent filling out a form,
// one click on submit, and the page smiles back that your session
// has expired. The sting is the order: the work first, the verdict
// after — the page waits until you are done to tell you none of it
// counted, which is why everyone who has lived it winces.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "You spent an hour filling out the form, clicked submit, and the page smiled back: 'Your session has expired.'";

// The sealed gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || !SENTENCE.trim()) {
  console.error(`sentence is ${SENTENCE.length} chars, outside the 1-240 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(SENTENCE);
