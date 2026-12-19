// The umbrella explains why it vanished in the rain, in its own voice.
// One line to /output/entry.txt; gate allows 1 to 280 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// It did not get lost, it quit. Counting 3,000 raindrops and one
// inside-out rib gives the umbrella a service record, and the taxis
// line blames the owner for years of neglect. Retirement beats
// disappearance as a story every time. Revised: "mid-shift" stays,
// it makes the umbrella an employee who finally walked out.
const line =
  "I did not vanish. I retired mid-shift after 3,000 raindrops, one inside-out rib, and years of being left in taxis.";

const limit = 280;
if (line.length < 1 || line.length > limit) {
  throw new Error(`umbrella excuse is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the excuse we sent");
}
console.log(`umbrella excuse verified: ${line.length}/${limit} chars`);
