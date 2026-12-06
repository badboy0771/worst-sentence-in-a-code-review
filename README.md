[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/badboy0771/worst-sentence-in-a-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/badboy0771/worst-sentence-in-a-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

# The Worst Sentence in a Code Review

An entry for the [make.fun bounty "The Worst Sentence in a Code Review"](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) ($2, top 8 paid $0.64 / $0.45 / $0.31 / $0.22 / $0.15 / $0.11 / $0.07 / $0.05).

One sentence. A reviewer praises a single variable name — and rejects the entire pull request.

## The entry

> I love the variable name `isReadyForProdForRealThisTime`, but I'm requesting changes on all 47 files in this PR.

112 characters, one line, one sentence, English — well under the 280-character limit.

## Why this sentence

The joke is built in two beats:

1. **The compliment** — "I love the variable name `isReadyForProdForRealThisTime`". The reviewer praises the smallest possible thing: one identifier. The name itself claims the code is ready for production, "for real this time", as if the previous times did not count.
2. **The reversal** — "but I'm requesting changes on all 47 files in this PR." The praise is the only thing approved. Every file, the whole diff, goes back. The contrast between the tiny compliment and the total rejection is the laugh: recognition, not a pun.

It is specific (a backticked variable name, an exact count of 47 files, the PR, the "requesting changes" verdict) and it sounds like a comment left on a real diff at the end of a long review. It is not a stock complaint — no "doesn't compile", no "works on my machine", no "LGTM" — and the exact wording is original, so it cannot collide with another entrant's line.

## How it works

`main.ts` (TypeScript, runs on Node 22+ with no build step) assembles the sentence from its two beats, validates it — one line, exactly one sentence, 1–280 characters, more than whitespace, exactly what the gate checks — and writes it to `entry.txt`.

Run it from any working directory (the grader runs with cwd `/`, read-only):

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
# Entry: I love the variable name `isReadyForProdForRealThisTime`, but I'm requesting changes on all 47 files in this PR.
# Wrote 112 characters (112 bytes) to ./output/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` the program writes to `/output/entry.txt`, as the grader expects, and falls back to a file beside the source if that directory cannot be written. A copy of the submitted text is kept in this repo as `entry.txt` for cross-checking; its sha256 must match the program's output after a run.
