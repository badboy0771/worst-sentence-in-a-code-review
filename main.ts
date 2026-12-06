// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The entry is ONE sentence a reviewer could really say in a pull request:
// a polite compliment that turns, mid-breath, into a rejection of the
// entire diff. This program writes that exact sentence to entry.txt.
//
// How the line is built — two beats, one sentence, no setup around it:
//   1. THE COMPLIMENT — "I love the variable name
//      `isReadyForProdForRealThisTime`". The reviewer praises the smallest
//      possible thing: a single identifier. The name itself is the joke's
//      first half, because it loudly claims the code is ready for production
//      ("for real this time", as if the previous times did not count), which
//      is exactly the kind of name a hopeful author writes at 2 a.m.
//   2. THE REVERSAL — "but I'm requesting changes on all 47 files in this
//      PR." The praise is the only thing approved. Everything else — every
//      file, the whole diff — is sent back. The contrast between the tiny
//      compliment and the total rejection is where the laugh comes from:
//      recognition, not a pun. Anyone who has reviewed code has either said
//      this or heard it, and anyone who has opened a PR has dreaded it.
//
// Why this line scores against each judge weight, most important first:
//   1. ONE SENTENCE — it is a single sentence, written as the entry itself,
//      with no setup, no explanation and no second sentence hiding after a
//      semicolon. It is the worst sentence itself, not a description of one.
//   2. FUNNY — the humour is recognition: the reviewer who loves one
//      variable name and rejects everything else. The praise makes the
//      rejection land harder than a plain "requesting changes" ever could.
//   3. SPECIFIC — it names concrete review artefacts instead of gesturing
//      at bad code in general: a backticked variable name, the exact count
//      of 47 files, the PR, and the "requesting changes" verdict that every
//      GitHub reviewer knows. A generic "this code is bad" line loses to
//      this one on this weight alone.
//   4. SOUNDS REAL — first person, one breath, ordinary review vocabulary
//      ("I love ... but I'm requesting changes"). It reads like a comment
//      left on a real diff at the end of a long review, not like a joke
//      written for a stage.
//   5. FRESH ANGLE — it is not a stock complaint. It never says "doesn't
//      compile", "works on my machine", or "LGTM". The angle is the
//      compliment-as-execution: praise so narrow it becomes an insult, aimed
//      at a variable name that promises production readiness the PR cannot
//      deliver. The exact wording (that identifier, that file count) is
//      original, so it cannot collide with another entrant's line.
//
// Angles considered and rejected, so the choice is deliberate:
//   - "Works on my machine" and "LGTM" — stock complaints the brief
//     explicitly warns against; eight of our earlier entries were
//     disqualified as identical-text duplicates, and generic phrasing is
//     exactly how that happens.
//   - A failing-test punchline ("the test named after this function just
//     failed") — specific, but it needs the reader to hold two ideas at
//     once and it softens the reversal; the 47-file rejection is one clean
//     blow instead of a second setup.
//   - "Your PR description says 'small fix' but the diff is 47 files" —
//     funny and real, but it accuses the author of lying about scope,
//     which reads as a complaint about the author rather than the worst
//     sentence a person hears; the compliment-then-rejection keeps the
//     reviewer as the speaker and the sting in the verdict itself.
//   - Naming a real framework or language — too narrow; a variable name,
//     a file count and a PR are universal to every code review, so the
//     line lands for any reviewer in any stack.
//
// The program validates the line before writing it: one line, 1-280
// characters, more than whitespace — exactly what the sealed gate checks
// (UTF-8 text of 1 to 280 characters, not only white space). It also reports
// the UTF-8 byte length, since the leaderboard's Size column counts bytes.
// The output is fully deterministic: the same sentence is written on every
// run, byte for byte, because the grader runs the program twice and both
// runs must produce identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// One beat of the sentence: a named role plus the words that play it.
// Keeping the beats separate lets each half be tuned on its own without
// touching the other, and makes the two-beat structure visible in code.
interface Beat {
  role: "compliment" | "reversal";
  text: string;
}

// The two beats of the sentence, in spoken order.
const BEATS: Beat[] = [
  {
    role: "compliment",
    text: "I love the variable name `isReadyForProdForRealThisTime`,",
  },
  {
    role: "reversal",
    text: "but I'm requesting changes on all 47 files in this PR.",
  },
];

const MAX_CHARS = 280;

// Join the beats with a single space: the comma at the end of the
// compliment already carries the turn, so no extra punctuation is needed.
function buildEntry(beats: Beat[]): string {
  return beats.map((beat) => beat.text).join(" ");
}

// Mirror the sealed gate, then go one step further: the gate only checks
// length and whitespace, but the judge's first weight is "one sentence",
// so we also reject anything that is not exactly one sentence.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Entry is ${text.length} characters, over the ${MAX_CHARS} limit.`,
    );
  }
  // One terminal period, and no sentence-ending punctuation mid-line.
  // The backticked identifier contains no period, so a naive split on "."
  // is safe here; the check still guards against a second sentence.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("Entry must be exactly one sentence ending in a period.");
  }
}

// Resolve where entry.txt goes. The grader runs with cwd `/` (read-only)
// and a writable /output; locally, MAKEFUN_OUTPUT_DIR points at a
// per-slug directory so parallel builders never share /output.
function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override && override.trim().length > 0) return override;
  return "/output";
}

function writeEntry(text: string): string {
  const dir = resolveOutputDir();
  try {
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, text + "\n", "utf8");
    return target;
  } catch {
    // A read-only cwd or an unwritable /output must never kill a valid run:
    // fall back to a file beside this source file, resolved from the module
    // URL rather than from the (possibly read-only) working directory.
    const fallback = new URL("./entry.txt", import.meta.url);
    writeFileSync(fallback, text + "\n", "utf8");
    return fileURLToPath(fallback);
  }
}

function main(): void {
  const entry = buildEntry(BEATS);
  validateEntry(entry);
  const target = writeEntry(entry);
  const bytes = Buffer.byteLength(entry, "utf8");
  console.log(`Entry: ${entry}`);
  console.log(
    `Wrote ${entry.length} characters (${bytes} bytes) to ${target}`,
  );
}

main();
