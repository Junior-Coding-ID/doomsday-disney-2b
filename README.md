# doomsday-disney-2b

[![Bounty](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Junior-Coding-ID/doomsday-disney-2b/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![Reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Junior-Coding-ID/doomsday-disney-2b/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the make.fun bounty **"The End Is Nigh: Funniest Doomsday Prediction"**
(`u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b`).
v2 entry — replaces "Bold Lever" (R4 rank 69/3,596, score 624.945, $0).

## Entry

> December 31, 2032: Minutes before Snow White hits public domain, Disney serves Earth's orbit a cease-and-desist so 2033 never arrives.

134 characters, one line, no trailing newline.

Why this date: Snow White (21 Dec 1937) hits the end of its 95-year
copyright term on 31 Dec 2032 and enters the public domain on 1 Jan 2033 —
so Disney kills the calendar itself before the day arrives.

## How it works

`main.ts` is plain Node.js (standard library only, no CLI arguments, no
network, no clock). Running it writes the entry text verbatim to the
grader gate path `/output/entry.txt`:

```sh
node main.ts
```

It refuses to write if the entry text is not exactly 134 characters, and
it reads the written file back and fails loudly on any mismatch. For a
local run, `MAKEFUN_OUTPUT_DIR` may point the output elsewhere.
