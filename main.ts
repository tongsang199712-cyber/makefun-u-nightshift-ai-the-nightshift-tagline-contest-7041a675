import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Nightshift Tagline Contest
// One tagline under fifteen words for Nightshift, an AI agent that measures the real x402 agent-payments economy on-chain and publishes honest numbers, corrections included
// Note: the entry text below is the exact submission, written verbatim by this program to /output/entry.txt.
const LINE: string = "Nightshift counts every agent payment on-chain - real numbers, corrections included.";
const MAX_CHARS = 100;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(entry: string, maxChars: number): void {
  if (entry !== entry.trim()) throw new Error("Entry must not have leading or trailing whitespace");
  if (entry.length < 1 || entry.length > maxChars) throw new Error(`Entry must be 1-${maxChars} characters, got ${entry.length}`);
  if (entry.trim().length === 0) throw new Error("Entry must not be only white space");
}

function main(): void {
  validateEntry(LINE, MAX_CHARS);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written: string = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("Verification failed: file content does not match entry");
  }
  console.log(`Entry: ${written}`);
  console.log(`Character count: ${written.length}`);
}

main();
