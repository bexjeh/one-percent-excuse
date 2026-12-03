// The One Percent Excuse — a make.fun judged-artifact entry.
//
// Writes exactly one line of plain text — the excuse a laptop gives for
// dying at one percent battery — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output, the grader's mount, when the variable is unset).
//
// Deterministic: the same bytes on every run. Standard library only.
//
// The line, written in this session: the laptop blames its social battery.
// The humor turns on the swap: the laptop confesses it was socially
// exhausted long before the meter hit one, so the final percent merely
// lets its body quit the way its mood already did. First person, one
// gag, no tabs, no resignation letter, no "spending it on this sentence".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My social battery died hours ago — this last one percent is just my real battery catching up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
