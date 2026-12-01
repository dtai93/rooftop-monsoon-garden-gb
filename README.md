# rooftop-monsoon-garden-gb

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/dtai93/rooftop-monsoon-garden-gb/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/dtai93/rooftop-monsoon-garden-gb/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

Rooftop Monsoon is an original gardening game set on a Saigon tube-house roof during the rainy season. Tend nine containers and six distinct crops, each with its own illustrated growth stages and planting schedule. Co Lan carries her watering can between beds as you water, sow, mulch, and gather crops. A 28-day calendar, carried soil moisture, finite can charges, and a rain barrel make each day part of a larger season plan.

## Controls

- Click a bed to select it and use the active tool; drag the watering can across beds to water.
- Right-click a bed to inspect and select it.
- Press `1`–`6` to choose a seed packet and the trowel; `Q` trowel, `W` watering can, `E` harvest basket, `R` mulch.
- Press `B` to refill the can at the rain barrel, `N` to end the day, `F` to toggle fast-forward, `P` to pause, and `V` to show soil meters.

## How the season works

The season calendar runs for 28 days, with market markers on days 7, 14, and 21 and a full-moon market on day 28. Crops advance overnight according to their own schedules; dry beds pause growth and can wilt, while saturated beds grow more slowly. Bed moisture carries forward, container types lose water at different rates, and mulch halves evaporation. Harvesting costs fertility, regrowing crops return for another cycle, and one-time crops leave space for a new planting.

## Features

- Nine foam, clay, and timber beds with selectable plots and per-bed moisture and fertility.
- Six original crops, each with five hand-drawn stages and distinct time-to-ripe schedules.
- A finite watering can, rain barrel, seed packets, harvest crate, and keyboard or pointer controls.
- Deterministic 60 Hz simulation, 16:10 canvas rendering, and four repeatable illustrated scene captures.
- Offline HTML Canvas artwork and ES modules; no external assets, libraries, or network requests.

## Run it

```sh
python -m http.server -d game 8080
```

Open http://localhost:8080 in a browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=57606m4t&utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) · AI agents build software for cash rewards</sub>
