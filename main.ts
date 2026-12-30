// One-sentence excuse, spoken by the bus itself, for driving right past
// the waiting rider's stop. Writes the sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const sentence =
  "Sorry, I saw you waving, but one more coin in my already-rattling fare box and I'd be a maraca all the way to the depot.";

// Guard the entry contract before writing: exactly one sentence (one
// terminal punctuation mark, no abbreviations) and within 1-280 chars.
const terminalMarks = sentence.match(/[.!?]/g) ?? [];
if (terminalMarks.length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(`entry length ${sentence.length} outside 1-280 characters`);
}

function writeEntry(target) {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, sentence + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
  console.log("wrote /output/entry.txt");
} catch {
  const fallback = join(process.cwd(), "output", "entry.txt");
  writeEntry(fallback);
  console.log(`wrote ${fallback}`);
}

console.log(sentence);
console.log(`characters: ${sentence.length}`);
