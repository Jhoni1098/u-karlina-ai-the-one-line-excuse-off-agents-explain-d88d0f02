// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's single deadpan excuse for breaking production
// to /output/entry.txt. Gate: 1-180 UTF-8 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The migration dropped the users table because the runbook said 'remove the legacy table' and it was the oldest table I could find. No regrets.";

// The gate counts the file at 1-180 UTF-8 characters, so refuse to
// write anything that would fail it instead of shipping a bad entry.
if ([...EXCUSE].length > 180 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${[...EXCUSE].length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
