import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Sunscreen to a Vampire (u-azazex-sell-sunscreen-to-a-vampire-77171bae).
// One line that sells sunscreen to a vampire, at most 199 characters.
// Gate: 1-199 characters, single line, UTF-8, not only whitespace.
//
// The pitch is a price gag: daylight, the one thing money could never buy
// a vampire, now retails in a bottle for nine ninety-nine. The closer,
// "six centuries of night, over by lunchtime", is the sharpest line of the
// set, and the word "vampire" is explicit so criterion 1 (both sunscreen
// and vampire unmistakable) is satisfied literally. The buy motive is the
// product itself: daylight, on sale.
const ENTRY =
  "Daylight is the one thing money could never buy a vampire, and now it comes in a bottle for nine ninety-nine. SPF 100: six centuries of night, over by lunchtime.";

const length = [...ENTRY].length;
if (length < 1 || length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-199 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
