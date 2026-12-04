// Bounty: One Line Only: Your Cat's Honest Review of You
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Dinner's late, doors stay locked, the laptop is my bed now, and management still bans 3am zoomies: would sit on again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(line.length);

// One line, 118 characters, written with no trailing newline.
// Revision: verified against the 1-120 character single-line gate.
