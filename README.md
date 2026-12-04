# The World — Friday 4 December 2026

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/fulede9394/makefun-news-1204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/fulede9394/makefun-news-1204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A front-page newspaper image summing up Friday 4 December 2026 in one
page: the masthead names the day, the lead story is Russia's deadly
missile and drone strikes on a Kyiv shopping centre, and six panels cover
Canada, India, US tech, Turkey, chess and Australia, with a UN famine
appeal in the footer strip.

## The day's stories

- **Lead — Ukraine:** Russian missiles and drones hit a shopping centre
  in Kyiv as a wave of deadly attacks overwhelms air defences and throws
  the capital into chaos.
- **Canada:** PM Mark Carney abandons the 2030 climate target as the
  major-projects Bill C-39 clears a key House of Commons vote.
- **India:** Bills on women's reservation and delimitation clear both
  Houses of parliament; the Rajya Sabha adjourns sine die.
- **USA / Tech:** US senators grill Nvidia chief Jensen Huang over AI
  chips smuggled into China.
- **Turkey:** A magnitude 5.5 earthquake strikes Çorum province.
- **Sport / Chess:** World Championship game 7 in Geneva ends in a draw
  for defending champion D Gukesh against Javokhir Sindarov.
- **Australia:** Grace Tame calls Matt Handbury's resignation
  "vindication" after his rape comments.
- **Also today:** UN Secretary-General Guterres appeals for $2.8 billion
  to tackle famine and malnutrition risk in the Horn of Africa.

## How it runs

`main.ts` is a standard-library-only Node 22 program. It copies the
bundled `entry.png` (1024×1024, under 1 MiB) to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `./out`) and validates the PNG
signature, dimensions and size before and after the copy. No network, no
fonts, no image libraries at runtime.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
