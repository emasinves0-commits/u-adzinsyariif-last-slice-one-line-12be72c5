// Last Slice, One Line — make.fun bounty entry.
// Writes the single one-liner, spoken by the last slice of pizza nobody
// took, to /output/entry.txt (falls back to ./entry.txt when /output is
// not writable, e.g. local runs). Node and Bun compatible: node:fs only.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// The turn: the slice was never rejected for taste. Seven hands hovered
// and retreated and the lid closed, because taking the last slice looks
// greedy — everyone wanted to be *seen* not taking it. Politeness, not
// dislike, is what left it in the box, and the second meaning lands on
// the final words.
const ENTRY =
  "Seven hands hovered over me tonight, then the lid closed; nobody rejected me — they just all wanted to be seen not taking the last slice.";

function writeEntry(): void {
  const targets = ["/output/entry.txt", "entry.txt"];
  for (const target of targets) {
    try {
      const dir = dirname(target);
      if (dir !== ".") mkdirSync(dir, { recursive: true });
      writeFileSync(target, ENTRY, "utf8");
      return;
    } catch {
      // try the next target
    }
  }
  throw new Error("could not write entry.txt to any target");
}

writeEntry();
