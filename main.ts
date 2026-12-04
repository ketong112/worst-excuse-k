import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one funny line excusing a "k" reply to a three-paragraph message.
// Setup: read it twice, drafted a reply worthy of a book tour — the care is
// real. Twist: the whole draft went into a food delivery app's search bar,
// a concrete, specific place no reply was ever meant to live. Punchline:
// "so I ordered k instead" — the k becomes a food order, the smallest
// possible item on the menu. Fresh image, no thumb/cat/autocorrect trope.
const entry =
  "I read your three paragraphs twice, drafted a reply so thoughtful it deserved a book tour, then realised I'd typed it all into a food delivery app's search bar — so I ordered k instead.";

// Gate: the sealed scorer only accepts entry.txt of 1-280 UTF-8 characters,
// not only white space, on one line. Refuse to write anything outside the
// gate rather than submit an invalid line. The entry is trimmed first so a
// stray space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-280 gate`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
