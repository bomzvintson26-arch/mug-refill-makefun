// Empty Mug, 3 PM: The Refill Text — under 159 characters.
// Writes the mug refill text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "3 PM. I'm empty, you're fading, and this desk has seen things. One refill and we both pretend we're productive again.";
if (line.length >= 159) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
