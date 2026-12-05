# Build notes — WORDWARDEN (Siege of the Dawn Gate)

Entry for make.fun's "Build a Word Game People Want to Play" bounty
(slug `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).
Everything below was written from scratch in one session; the only file
carried over from the competition kit is `vendor/makefun-game.ts`, the
dossier library the rules say to vendor unchanged.

## The game

A word game where words are ammunition in a siege:

- You hold a rack of 8 letter tiles dealt from a 98-tile bag. Type or click to
  build a word (3+ letters), Enter casts it as a spell at the beast marching
  on the Dawn Gate.
- Damage is printed arithmetic, never hidden: letter points, +2 per letter
  past the third, ×2 when the word holds an ember letter (tile value 4+),
  +15 and a healed heart for a Perfect Cast (every tile spent), minus a
  golem's stonehide blunt.
- The beast's doom charge fills in real time and stirs with every cast; at
  full it strikes (1 heart; the drake takes 2). A rejected word stirs it more.
- Four species rotate with one readable trait each (imp / golem / wraith /
  drake boss every 5th round); health and temper scale per round. Round 10's
  fall wins the game; endless mode follows.
- Each kill opens a draft of 3 relics from a pool of 10 (bigger rack, ×3
  crits, vowel charm, slower doom, echo casts, a phoenix revival, wild rune
  tiles, …), so runs bend differently.
- The dictionary is a hand-built list of ~3,300 common English words that
  grows itself at load with regular endings (-s/-es/-ies/-ed/-ing/-er/-est/
  -ly/-ness) to ~29,700 accepted forms — no dictionary file was copied in.

## Layout

- `main.ts` — the hand-in: copies `game/` + `screenshots/` to the output dir
  and writes `dossier.json` via the vendored library.
- `serve.ts` — tiny local static server for playing the entry.
- `game/index.html` — the page and all styling.
- `game/src/main.js` — boot, keyboard/mouse input, the doom-clock loop.
- `game/src/battle.js` — the siege state machine: casting, damage, strikes,
  drafts (DOM-free, unit-tested in Node).
- `game/src/dictionary.js` — the word list and its growth rules.
- `game/src/letters.js` — tile bag, values, rack building (incl. wild runes).
- `game/src/enemies.js` — species, traits, per-round beast raising.
- `game/src/relics.js` — the relic pool and the draft.
- `game/src/render.js` — the battlefield, beast portraits (inline SVG), HUD,
  rack, spell effects, overlay screens.
- `game/src/shots.js` — frozen `?shot=` scenes used to take the screenshots.
- `game/src/random.js` — a seeded RNG (mulberry32); a run replays from its seed.
- `screenshots/` — 1-title (rules/controls/twist), 2-battle (BLAZE built, a
  fireball in flight, doom nearly full), 3-relic (the draft), 4-gameover.
- `shots.json` — the shot list (name + query) the screenshots were taken with.

## Verification done before hand-in

- The pure modules were exercised in Node: full simulated sieges (kills,
  drafts, phoenix revival, defeat), the not-a-word path (+12% doom), Perfect
  Cast healing, the round-10 win and endless continuation.
- A real interactive playtest in headless Chromium (DevTools protocol, real
  key/mouse events): title → begin → four casts → beast falls → relic chosen
  by mouse click → round 2 → doom strike lands on its own. Zero console errors.
- `node main.ts` run twice into separate output dirs: byte-identical trees,
  exit 0, dossier written under the gate caps (4 screenshots ≤ 256 KiB each).
