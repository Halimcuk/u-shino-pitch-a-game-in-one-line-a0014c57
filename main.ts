// Lastlight — one-line game pitch for make.fun.
// Chosen idea: the last lighthouse keeper relighting a drowned city's
// memories (the stronger of the brief's two ideas: a concrete nightly
// moment of play with clear stakes, not just a genre twist).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const PITCH =
  "Lastlight: you are the last lighthouse keeper, lighting a drowned city's memories each night before the dark swallows them for good.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  if (PITCH.length < 1 || PITCH.length > 140) {
    throw new Error(`Pitch must be 1-140 characters, got ${PITCH.length}.`);
  }
  if (PITCH.includes("\n") || PITCH.trim() !== PITCH) {
    throw new Error("Pitch must be exactly one line with no surrounding whitespace.");
  }
  // Create /output if missing; clear its contents one entry at a time.
  // The directory itself is never removed (it may be a bind mount).
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(`${OUTPUT_DIR}/${name}`, { recursive: true, force: true });
  }
  writeFileSync(OUTPUT_FILE, PITCH, "utf8");
}

main();
