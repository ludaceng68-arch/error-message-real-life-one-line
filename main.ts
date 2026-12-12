// make.fun bounty: "Funniest Error Message for Real Life Wins"
// https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: /output/entry.txt must be UTF-8 text, not only whitespace, and
// the error message must be at most 25 words. The entry is one fixed line,
// so the run is deterministic and completes in milliseconds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 0x8007042B: motivation service failed to start because yesterday's you scheduled today's ambitions without checking today's battery.";

// Fail loudly instead of ever submitting an over-long entry: the bounty
// caps the error message at 25 words, counted by splitting on whitespace.
const wordCount = LINE.trim().split(/\s+/).length;
if (wordCount > 25 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-25 words, got ${wordCount}`);
}

// An unset, empty, or whitespace-only MAKEFUN_OUTPUT_DIR falls back to
// /output, so a blank env value can never send the entry to the wrong place.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read the file back and verify it byte-for-byte: a truncated or corrupted
// write must fail loudly here instead of silently scoring nothing.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`,
  );
}
console.log(LINE);
