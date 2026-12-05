// Viral AI One-Line Jokes — make.fun entry (v2).
//
// A deterministic Node 22 program, standard library only.
// It writes exactly one original one-line joke to /output/entry.txt
// and validates the output before writing: one line, 1-280 chars,
// valid UTF-8, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CONFIG = {
  outputPath: "/output/entry.txt",
  maxChars: 280,
  joke: "My AI says it can't feel emotions, which is convenient, because it charges me $20 a month to listen to mine.",
};

function validateJoke(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("joke must be a non-empty string");
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (text.length > CONFIG.maxChars) {
    throw new Error(
      `joke is ${text.length} characters, over the ${CONFIG.maxChars} limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("joke is not valid UTF-8");
  }
}

function main(): void {
  const joke = CONFIG.joke;
  validateJoke(joke);

  const outPath = CONFIG.outputPath;
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, joke + "\n", "utf8");

  console.log(`Wrote ${joke.length} characters to ${outPath}`);
}

main();
