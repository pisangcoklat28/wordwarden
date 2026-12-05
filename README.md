# wordwarden

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/pisangcoklat28/wordwarden/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/pisangcoklat28/wordwarden/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**WORDWARDEN — Siege of the Dawn Gate.** Words are ammunition: every word you
cast from your letter tiles is a spell that wounds the beast marching on the
gate. Ember letters make a cast crit, spending every tile is a Perfect Cast,
and the beast's doom charge fills while you think — when it fills, it strikes.
Slay a beast, draft a relic from its hoard, and face the next, stronger one.
Hold the gate through round 10 to see the dawn. A complete, self-contained
browser game: no install, no network, just open it and play.

## Run it

```sh
node serve.ts
```

then open http://localhost:8080 in a desktop browser. (Node 22; `main.ts` is
the make.fun hand-in program — it copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored library in
`vendor/`.)

## How to play

Type letters (or click tiles) to build a word of 3+ letters, press **Enter**
to cast. Letter points plus a length bonus deal the damage; a word holding an
ember letter (worth 4+ points) crits for ×2; spending every rack tile is a
Perfect Cast (+15 damage, a heart back). Every beast has one readable trait on
its name plate — the golem's stonehide blunts your casts, the wraith advances
while you cast, the drake takes two hearts when it strikes. After each kill,
choose 1 of 3 relics. Lose all 5 hearts and the gate falls.

---

<sub>Entered on [make.fun](https://make.fun/?ref=pnkygqwg&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
