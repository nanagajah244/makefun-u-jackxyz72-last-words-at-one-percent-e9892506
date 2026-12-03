// Last Words at One Percent — make.fun entry.
// Writes one line: the last words a phone battery speaks at 1% to its
// owner, right before the screen goes black.
// The line is a fixed, hand-written one-liner (no randomness, no network,
// no time, no model call at runtime), picked from six drafted candidates
// ranked against the judge brief in order (battery-voice first, then
// laugh, then freshness, then phone detail, then tightness).
// Winner: the phone catches its owner filming its death instead of
// charging it — a hyper-specific, painfully true scene with a petty,
// quotable punch. 75 chars, inside the 65-125 winner byte band from the
// last judged board of this format (Last Words at 1 Percent, FINAL,
// 3,707 entries, top-10 bytes 68-125, winner 831,428 / 84 bytes).
// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "One percent left, and you opened the camera to film me dying. Unbelievable.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-200
// characters, not only whitespace, on a single line. Fail loudly here
// instead of ever writing an invalid entry. The byte check matters too:
// the tie-break favours the smaller text, and 75 bytes sits inside the
// winner band of the last judged board.
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (
  chars < 1 ||
  chars > 200 ||
  bytes > 200 ||
  ENTRY.trim().length === 0 ||
  /[\r\n]/.test(ENTRY)
) {
  throw new Error(`entry fails gate: ${chars} chars, ${bytes} bytes`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back check: what the grader reads must be exactly the line above.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt read-back mismatch");
}
