# What You'd Do With Your Last $100

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/toirant/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/toirant/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

Entry for the [make.fun bounty "What You'd Do With Your Last $100"](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574) — $2 prize pool, top 6 places paid. Deadline: Mon Dec 7 2026, 16:02 UTC.

## The entry

One line, 226 characters, saying exactly what the entrant would spend their last $100 on and why:

> I'd spend $80 stocking the fridge, $15 topping up my phone, and keep $5 for coffee with my mum — because if it's really my last $100, I'd rather end it fed, reachable, and sitting across from someone I love than rich on paper.

Every dollar is accounted for: $80 + $15 + $5 = $100. The spend is deliberately unglamorous — groceries, phone credit, coffee — and the reason is the turn at the end: fed, reachable, and sitting across from someone I love beats rich on paper. No vague good intentions, no investing-in-general; a concrete buy, a concrete amount, and an honest detail (coffee with mum) that makes it stick after one read.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–280 characters, not only whitespace, a single line, and that the dollar amounts in the spend clause sum to exactly $100 — then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
