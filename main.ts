import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve punctuation and spaces when joining the three joke beats.
const setup = "Our new hire shadowed me for one day, ";
const turn = "documented 37 of my shortcuts as 'process', ";
const kicker = "and by Friday I was taking the training on how I work.";
const entry = setup + turn + kicker;

if (entry.length < 1 || entry.length > 199) {
  throw new Error("Entry must contain 1–199 characters.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
if (!entry.endsWith(".")) {
  throw new Error("Entry must end with a period.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
