# Pondlight Pairs — Spot the Difference

![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yyx5998/spot-difference-game-20261215/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yyx5998/spot-difference-game-20261215/reward.svg)

An entry for the make.fun competition
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Two pictures, almost twins. **Pondlight Pairs** shows four hand-painted
canvas scenes — a harbour at dawn, a garden tea party, a night market and a
snowy village — each with seven small differences hiding in the right-hand
picture: a sail turned orange, a cat slipped away, a sign that changed its
mind, a snowman's scarf blown off.

## How to play

- Click a difference on **either** picture; a ring marks it on both.
- The counter shows how many differences remain, and the pips fill as you find them.
- Three mistakes end the scene. A hint rings one hiding place in gold, for 40 points.
- Streaks pay more: each find in a row adds a bonus. Finishing fast, with
  hearts to spare, earns a finish bonus.
- Keys: `H` hint, `R` restart scene, `N` next scene.
- Sound is synthesized in the browser — chimes for finds, a thud for mistakes,
  a little arpeggio when a scene is complete. No audio files, no network.

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
npx serve game
```

`main.ts` (Node 22) is the competition entry program: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`.

## Layout

- `game/index.html` — the page and HUD
- `game/style.css` — paper-and-ink styling
- `game/src/scenes.js` — the four scenes and their seven differences each
- `game/src/paint.js` — canvas painting helpers (clouds, lanterns, cats…)
- `game/src/game.js` — clicks, rings, timer, score, hints, progression
- `game/src/sound.js` — synthesized sound effects
- `screenshots/` — real renders of the game mid-play
- `main.ts`, `vendor/makefun-game.ts` — the hand-in program and its library

MIT licensed; see `LICENSE`.
