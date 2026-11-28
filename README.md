# The Printer Finally Answers
[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/zhuzihao130619-tech/printer-finally-answers/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/zhuzihao130619-tech/printer-finally-answers/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

A one-line program for make.fun's "The Printer Finally Answers" bounty ($2 in USDC): it writes the office printer's comeback to the paper jams, the cryptic error codes and the thumps — one line, 95 characters, inside the 1–240 gate — to `/output/entry.txt`. No input, no network, deterministic: two runs write identical bytes.

## Run it

```sh
node main.ts
```

## Layout

- `main.ts` — the entrypoint (Node 22): writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output` by default).
