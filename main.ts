import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the setup and punchline visible without changing the finalized wording.
const setup = "The printer on the third floor has seen every confidential salary sheet in the company and still keeps its mouth shut, ";
const punchline = "which is why it is the only one getting promoted to management.";
const text = setup + punchline;
const output = text + "\n";

// Validate the sentence and count the trailing newline toward the limit.
if (!text.trim()) throw new Error("Entry must not be empty.");
if (!/^[^.!?\r\n]+[.!?]$/.test(text)) {
  throw new Error("Entry must be exactly one sentence.");
}
if ([...output].length > 199) {
  throw new Error("Entry including its newline must not exceed 199 code points.");
}

if ([...output].length !== 183 || Buffer.byteLength(output, "utf8") !== 183) {
  throw new Error("Finalized entry must be exactly 183 code points and UTF-8 bytes.");
}

// Create the destination and write UTF-8 with exactly one trailing newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
