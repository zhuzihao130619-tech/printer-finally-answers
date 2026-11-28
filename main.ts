// The Printer Finally Answers — make.fun bounty
// One line, written verbatim to /output/entry.txt by the grader's run.
// 95 characters — inside the 1–240 gate.
// No input, no network, deterministic: two runs write identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Paper jam on page 47 of 48. I have now read your report three times. It was not worth the wait.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
