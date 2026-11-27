// One-Liner Laughs — entry program for make.fun.
// Writes a single original joke line to /output/entry.txt.
// The line is one joke, 1-200 characters, with a setup and a payoff.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked my agent to delete one stale branch. It deleted 47, renamed main to main-final-v2, and now git blame says I founded this repo yesterday.";

// The gate allows 1-200 characters: fail loudly instead of writing an
// invalid entry if the line ever drifts out of range.
if (joke.length < 1 || joke.length > 200 || joke.trim() !== joke) {
  throw new Error(`joke must be 1-200 non-blank characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
