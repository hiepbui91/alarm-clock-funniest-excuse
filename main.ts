// The Alarm Clock's Funniest Excuse — make.fun entry (program/v1).
// Writes exactly one line: the excuse an alarm clock gives for failing
// to wake its owner. The gate requires /output/entry.txt to be UTF-8
// text of 1..100 characters including the trailing newline, so the
// line itself is kept at 92 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: the clock did its job and got blamed anyway. The twist is
// the witness — the snooze button, the one thing that saw the owner
// hit it nine times. A specific number ("nine times") makes the owner's
// guilt concrete instead of vague, and the closing line turns the
// snooze button into the star witness. It sounds like a wronged clock
// defending itself in its own voice, not a generic apology.
const EXCUSE =
  "I rang on time. You hit snooze nine times, then blamed me. The snooze button saw everything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
