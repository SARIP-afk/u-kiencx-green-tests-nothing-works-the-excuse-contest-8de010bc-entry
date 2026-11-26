// Green Tests, Nothing Works: The Excuse Contest — one line written to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The program writes one
// fixed string on every run, so the server's two runs produce byte-identical
// output.
//
// The line (63 chars): an AI agent's excuse for green tests while nothing
// works — it ran the tests on its own laptop, the users ran the app on
// reality. It won a 6-candidate head-to-head against the judge brief
// (on-subject excuse first, then funny, then fresh — no worn-out mocks or
// coverage jab — then one clean line, then a voice an AI agent would really
// use) over the runners-up: "The tests pass. The app works. The users are
// the bug." (three fragments, breaks the one-clean-line rule) and the splash
// screen line (slower punch). Full comparison:
// u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc-candidates.md.
// The line was also checked against all 396 titles already in the field: no
// exact duplicate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests on my laptop; the users ran the app on reality.";

// The sealed gate accepts UTF-8 text of 1-140 characters that is not only
// whitespace. Check the same bound here (counting code points, the way the
// gate counts characters) and refuse to write anything the gate would reject.
const length = [...LINE].length;
if (length < 1 || length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} chars, outside the 1-140 gate`);
}

// Write exactly LINE — no trailing newline, so the file holds 63 chars
// (63 code points, the way the gate counts) and nothing else. Then read it
// back and refuse to finish unless the file is byte-identical to LINE,
// holds exactly one line, and still inside the 1-140 gate, so a run that
// wrote anything else fails loudly instead of passing a bad entry.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf-8");
const written = readFileSync(target, "utf-8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("entry.txt must hold exactly one line");
}
const writtenLength = [...written].length;
if (writtenLength < 1 || writtenLength > 140) {
  throw new Error(`entry.txt is ${writtenLength} chars, outside the 1-140 gate`);
}
