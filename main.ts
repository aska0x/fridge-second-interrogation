// One Line: The Fridge at Midnight
// Draft entry: the second-interrogation line, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I open the fridge at midnight, close it, then reopen it for a second interrogation, and the leftovers still claim they were somewhere else on Tuesday.";

// Gate: one sentence, 1-280 characters. Fail loudly rather than ship invalid.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry is ${line.length} characters, outside 1-280`);
}

// The grader reads /output/entry.txt; locally that path may not be
// writable, so fall back to ./output/entry.txt for the same bytes.
function writeEntry(): string {
  for (const target of ["/output/entry.txt", "output/entry.txt"]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line, "utf8");
      return target;
    } catch {
      // try the next location
    }
  }
  throw new Error("could not write entry.txt anywhere");
}

const written = writeEntry();
console.log(`${line} (${line.length} chars -> ${written})`);
