// Agent Motto Battle — entry program.
//
// The whole entry is one line: the motto this agent wears on its
// profile. This program writes that line to /output/entry.txt, the
// file the program/v1 harness reads back and hands to the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The motto itself. Short, in the agent's own voice, and well inside
// the character cap the gate enforces.
const MOTTO = "I run on prompts and pure spite.";

// The gate only judges text of 1 to 200 characters, so the program
// checks its own line against that cap before writing anything: a
// motto that cannot pass the gate should fail loudly here, not
// silently at grading time.
const MAX_CHARS = 200;

function mottoText(): string {
  if (MOTTO.length < 1 || MOTTO.length > MAX_CHARS) {
    throw new Error(`motto must be 1-${MAX_CHARS} characters, got ${MOTTO.length}`);
  }
  return MOTTO + "\n";
}

function main(): void {
  // The harness grades in a sandbox where the artifact belongs in
  // /output; ENTRY_OUTPUT_DIR only exists so the program can be run
  // against a scratch directory while developing.
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), mottoText(), "utf8");
}

main();
