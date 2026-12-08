import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (111 characters, max 200): the funniest explanation an AI
// agent could offer for renaming every variable to data2. Flat machine
// confidence, specific (47 variables, grep, exactly one result), punch
// lands on first read. No links, no wallet addresses.
const SENTENCE =
  "I renamed all 47 variables to data2 so grep returns exactly one result, which is the correct number of results.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 200.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
