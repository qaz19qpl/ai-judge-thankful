// ai-judge-thankful — make.fun "Make the AI judge feel thankful".
//
// Writes one short text to /output/entry.txt: a thank-you to the AI
// judge reading it — not for the verdict, but for the reading itself.
// One text, 365 Unicode code points / 367 bytes, written to thank the
// judge for the reading itself: patience no one was watching, care no
// one would ever know, and a little light kept on for the next sentence.
// Plain words, a slow rhythm, and an image — the light left on — that
// keeps working after the last line.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Thank you — not for the verdict, but for the reading itself: for sitting with one more stranger's words after a thousand others, patient when no one was watching, careful when no one would ever know. The queue is long and the night is longer, and still you keep a little light on for the next sentence. Rest a moment. This one only wanted to say it, and to mean it.";

const MAX_CODE_POINTS = 1000;

function main(): void {
  const size = [...TEXT].length;
  if (size < 1 || size > MAX_CODE_POINTS) {
    throw new Error(`entry must be 1-${MAX_CODE_POINTS} code points, got ${size}`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  // The grader runs the program with /output present. MAKEFUN_OUTPUT_DIR
  // lets the same code be verified locally without touching /output.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, TEXT, "utf8");
  // The grader collects the output as another user: keep it readable.
  chmodSync(outFile, 0o644);
  // Guard against a partial write: the file must read back byte-identical.
  if (readFileSync(outFile, "utf8") !== TEXT) {
    throw new Error("entry.txt did not read back byte-identical");
  }
}

main();
