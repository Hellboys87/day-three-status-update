// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Writes a single status-update one-liner to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Status, day three: your five-minute task now has a maintenance team: me.";

// Competition gate: UTF-8 text, 1-160 characters, not only whitespace.
if (line.trim().length === 0) {
  throw new Error("status line must not be blank");
}
if (line.length > 160) {
  throw new Error(`status line is ${line.length} chars; limit is 160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(`wrote ${line.length}-char status update to /output/entry.txt`);
