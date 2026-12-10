// u-pad1221-the-one-sentence-dev-horror-story-767a61c9 — entrypoint.
// Node 22, standard library only. Writes one developer horror story in a
// single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt, or to
// /output/entry.txt when the variable is unset. The output directory is
// created first so the write also works on a fresh path rather than only
// on the grader's mounted /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 126 characters, inside the 200-character cap.
const LINE =
  "On Friday at 5 PM I deployed to production, the database had no backup, and the only error log was a single line: 'good luck.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

// The scare is the stack of small sins — Friday deploy, no backup — capped
// by a log line that offers no help at all.
