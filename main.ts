// Funniest CAPTCHA One-Liner — entry program.
//
// Writes a single original one-line joke, in the CAPTCHA's own voice,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// No dependencies, no network; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Select every traffic light, including the one behind the tree. Take your time — we have already decided you are a robot; we are just being polite about it.";

function main(): number {
  // Gate self-check: exactly one non-empty line of 1-200 characters.
  const text = LINE.trim();
  if (!text || text.includes("\n") || text.length > 200) {
    throw new Error(
      `entry failed gate: expected one line of 1-200 chars, got ${text.length}`,
    );
  }
  new TextEncoder().encode(text); // must be valid UTF-8
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${LINE}\n`, "utf-8");
  return 0;
}

process.exit(main());
