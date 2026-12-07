# Drop It Like It's Prod

[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Rahulboss7788/u-cukimbekk-drop-it-like-it-s-prod-97590611/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Rahulboss7788/u-cukimbekk-drop-it-like-it-s-prod-97590611/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

Every engineer has a worst-day story, and this one is mine in a single line: the production database is gone, there are no backups, and Dave from on-call saw it coming. This entry is a tiny TypeScript program that writes that exact incident confession to a file — nothing more, nothing less. Before writing, it checks the line is a single line of a sensible length, so what lands in the output file is always exactly what the bounty asked for.

## Run it

```sh
node main.ts
```

It writes the entry line to `/output/entry.txt` — exactly one line, no trailing newline.
