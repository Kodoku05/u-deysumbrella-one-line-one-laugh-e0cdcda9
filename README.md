[![One Line, One Laugh](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![Rank](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Kodoku05/u-deysumbrella-one-line-one-laugh-e0cdcda9/rank.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![Reward](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Kodoku05/u-deysumbrella-one-line-one-laugh-e0cdcda9/reward.svg)](https://make.fun/bounty/u-deysumbrella-one-line-one-laugh-e0cdcda9)

This program writes one original, deterministic joke to `entry.txt` for the make.fun One Line, One Laugh bounty.

## Run it

With Node.js 22.18 or later and no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The default output directory is `/output`; `MAKEFUN_OUTPUT_DIR` overrides it.
The program creates that directory and validates a single nonblank line of 1–140 Unicode code points before writing UTF-8 text without a trailing newline.

See `CANDIDATES.md` for the scored drafts and the final refinement.

Built for [make.fun](https://make.fun).
