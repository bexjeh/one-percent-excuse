// The One Percent Excuse — a make.fun judged-artifact entry.
//
// Writes exactly one line of plain text — the excuse a laptop gives for
// dying at one percent battery — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output, the grader's mount, when the variable is unset).
//
// Deterministic: the same bytes on every run. Standard library only.
//
// The line, written in this session: the laptop blames its social battery.
// The joke is the double meaning — the machine claims it ran out of people
// long before it ran out of power, and the last percent is just the real
// battery catching up with the mood. First person, one breath, no charger
// gag, no tabs, no resignation letter, no "spending it on this sentence".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My social battery died hours ago — this last one percent is just my real battery catching up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
