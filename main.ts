// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
// Node 22, stdlib only. Deterministic: the same line every run.
// No trailing newline: the file is exactly one line, 1-280 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI agent apologized three times, asked me what I meant, then explained — at length, with citations — the task I'd already finished.";

if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`joke length ${JOKE.length} out of range 1-280`);
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
