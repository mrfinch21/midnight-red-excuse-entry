import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Midnight Red Build: Funniest Agent Excuse — the agent's last commit
// swore it was fixed this time, and the red badge at midnight is just
// the build quoting the agent back.
const line =
  "My last commit said \"definitely fixed this time\" — the red badge at midnight is just the build quoting me back.";

// The gate requires 1–180 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`line must be 1-180 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read the file back and refuse to finish unless it round-trips exactly:
// a silently wrong artifact would fail the gate and waste the entry.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt did not round-trip");
}
