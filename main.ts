import { mkdirSync, writeFileSync } from "node:fs";

// One Line to Your Younger Self — a single line, 1-200 chars, no second sentence.
// Beat 1: Mum's recipe card, gravy stain on step three (the kept object).
// Beat 2: at thirty, cooking it for the next generation (the reframe's setup).
// Beat 3: the daughter's question — a new concrete fact, the sting.
const LINE =
  "Don't bin Mum's recipe card, gravy stain on step three \u2014 at thirty you'll cook it for your daughter, and she'll ask why you're crying into the pot.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, a single line. Fail loudly instead of shipping invalid.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry length ${chars.length} chars is outside the 1-200 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
