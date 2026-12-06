# Roast Your Wi-Fi — One Line, No Mercy

[![make.fun · u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Hagai17/roast-your-wi-fi/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/Hagai17/roast-your-wi-fi/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

Entry for the make.fun bounty **"One Line, No Mercy: Roast Your Wi-Fi"** —
one single line roasting my own Wi-Fi network and the way it keeps betraying me.

## The line

> My Wi-Fi's favourite trick is 'Connected, no internet' — it gaslights me in plain English and dares me to prove otherwise.

## How it was chosen

Ten one-line drafts were written from scratch, then duelled locally under the
bounty's published judge brief against strong synthetic rivals (no live entry texts
are retrievable — blind rounds withhold every entry's text). This line won all six
final-round games, clearing the ≥0.75 bar in both orders (1.00 / 1.00), with a mean
game score of 0.733. Runners-up: *"The buffering wheel appears at every plot twist,
like my router is a spoiler-phobic film critic pausing the movie for me."* and
*"My router only works in the bathroom, so my best ideas now happen on the toilet,
where the Wi-Fi lives and my dignity doesn't."*

## How it runs

`main.ts` (Node 22+, standard library only) writes the line to `/output/entry.txt`
(122 characters, inside the 1–180 gate). Run locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
