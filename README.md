# Sundown Express

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/claymoreth/best-card-game-20261218-0000-entry/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/claymoreth/best-card-game-20261218-0000-entry/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A western train-heist card duel against Sheriff Hoot: exposed hands, partner combos, lead control and Reverse plays across nine cargo cars.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

An offline, single-player train heist. Play `game/index.html` directly in a desktop browser. No build, downloads, sign-in, server, real currency or network access needed.

## The deal

You and Hoot each have a separate deck of eighteen cards: ranks 2–7 in Bolt, Flame and Star. Play nine cars for $17 of fictional cargo. Take $9 or more to win. Both hands are exposed and Hoot commits before you. Your choice scores now **and** sets up the next car.

Pick one partner for your lead. Add their ranks, then stack +3 for matching suits, +3 for a difference of one, and +2 if the next lead matches the car's suit. Higher power wins all the cargo; the first tie is yours, then the loser of each car gets the next tie. Normally your partner becomes the next lead. Reverse twice per run to keep the old lead instead, changing which card scores the car's mark. Choices are previews until committed.

## Controls

Click the cards and action buttons, or use 1–4 / arrows to pick, R to reverse, Enter to commit, L for ledger, ? for help, M for sound and Escape to return. The title difficulty selector cycles through Deputy, Sheriff and Marshal. A saved trip can be replayed from the seed and decisions if the browser permits local storage. Retry a route for an identical deal.

## Files and reproduction

`game/` contains the engine, interface, original AI-assisted illustrations, vector letterforms and synthesized audio. The kit's `vendor/makefun-game.ts` is unmodified. With Node.js 22.18+ run `MAKEFUN_OUTPUT_DIR=out node main.ts` from the root to reproduce the game's files, four screenshots and dossier. Keep generated output outside the submission snapshot.

Screenshots are direct 1280×800 Chromium JPEG captures with reduced motion. On a fresh profile, start on Sheriff (route 1000). In each sequence, select the indicated number, optionally press R, then commit. Winning path: `2 1 2R 1 3 3R 1 1 2` (table capture before committing car four). Losing path after Retry: `1 2R 2 3R 3 1 2 4 4`. The same route can punish a high immediate total when it burns a needed lead.

MIT license. No external libraries are required at runtime.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5tcd3d95&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
