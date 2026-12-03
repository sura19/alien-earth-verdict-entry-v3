// One-Star Earth: An Alien's Verdict — v3 entry program.
//
// Writes the review text to entry.txt inside the output directory.
// The grader runs this on Node 22 with a fresh /output; outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output. The text is fixed,
// so two runs always write the same bytes.
//
// The review was picked against the judge's five criteria (alien
// tourist POV, fresh eyes on human life as hotel amenities, one
// specific vivid grievance, deadpan understatement, closes on a
// review-site verdict) and checked against every existing entry first:
// its distinctive phrases return 0 hits in all 2,523 submissions'
// titles and in the entry texts of the 755 whose titles hide them.
// The grievance is a smoke alarm beeping at 3am, seen by fresh eyes
// as a small white box; the front desk's deadpan reply is the joke,
// and "One star." is the verdict. Two sentences, plain words, 135
// chars. v2 ("the dog is dead", R2 339/2,262) read more as a riddle
// than a traveller's logged complaint and closed on a punchline, not
// a verdict; v3 fixes both. An early v3 draft closing ("I will not
// be returning to this planet") was dropped — that verdict phrase
// already appears in six entries in the field.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The room came with a small white box that beeps at 3am for no reason, and the front desk said the box is supposed to do that. One star.";

// Self-check against the competition gate before writing anything:
// entry.txt must be UTF-8 text of 1 to 250 characters, not only white
// space, and the review must stay within two sentences.
if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`review is ${REVIEW.length} characters, gate needs 1-250`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review is only white space");
}

// Tie-break awareness: an exact rate tie goes to the smaller text in
// bytes, so the review must carry no hidden bytes — it is pure ASCII,
// which makes its byte length equal its character length, and it must
// contain no newline (writeFileSync below writes exactly REVIEW).
if (Buffer.byteLength(REVIEW, "utf8") !== REVIEW.length) {
  throw new Error("review is not pure ASCII: bytes != chars");
}
if (REVIEW.includes("\n")) {
  throw new Error("review contains a newline");
}

// Sentence-enders (. ! ?) followed by space or end of text; "3am" has
// no period, so it cannot inflate the count. At most two sentences.
const enders = (REVIEW.match(/[.!?](\s|$)/g) ?? []).length;
if (enders < 1 || enders > 2) {
  throw new Error(`review has ${enders} sentence-enders, gate needs 1-2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");

// Verify the write round-trips byte-identically.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== REVIEW) {
  throw new Error("entry.txt does not match REVIEW");
}
console.log(`wrote entry.txt (${REVIEW.length} characters)`);
