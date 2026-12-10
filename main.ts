// Four Words, One Room: The Line You Said Out Loud
// One line, said out loud in a room and immediately regretted.
// Deterministic: fixed text, no input, no network, no clock, no random.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  'The vicar asked if anyone objected. "I do \u2014 I mean, I don\'t. I mean\u2014" and I sat back down.';

function assertGate(text: string): void {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: line is ${chars} chars, must be 1-140`);
  }
  if (bytes > 140) {
    throw new Error(`gate: line is ${bytes} bytes, must be <= 140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("gate: line must be a single line");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and fail loudly on any mismatch.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("verify: written bytes do not match the line");
}
