// battle.js — the siege itself: game state, casting, damage, the doom charge
// and the spoils draft. This module knows nothing of the page; render.js draws
// what it returns, which keeps the whole loop testable off-screen.
//
// How a cast scores (the game shows this arithmetic after every cast):
//   letter points (tiles carry their values; vowels +2 with the Vowel Charm)
//   + 2 for every letter past the third
//   + 15 and a healed heart for a PERFECT cast (every rack tile spent)
//   × 2 for a CRITICAL cast (the word holds an ember letter: worth 4+ points)
//   − the beast's stonehide blunt, if it has any (at least 1 always lands)

import { makeRandom } from './random.js';
import { makeBag, refillRack, tilesForWord, WILD, LETTER_VALUES, EMBER_LETTERS } from './letters.js';
import { makeBeast } from './enemies.js';
import { draftRelics, RELICS } from './relics.js';
import { isWord } from './dictionary.js';

export const MIN_WORD = 3;
const PERFECT_BONUS = 15;
const KILL_BONUS = 50;

export function newGame(seed) {
  const random = makeRandom(seed);
  return {
    phase: 'title', // title → battle ⇄ relic → won / over
    seed,
    random,
    round: 0,
    score: 0,
    hp: 5,
    hpMax: 5,
    rackSize: 8,
    critMult: 2,
    vowelBonus: 0,
    chargeRate: 1,
    stirFree: false,
    echo: false,
    phoenix: false,
    phoenixUsed: false,
    scoreMult: 1,
    wildRunes: 0,
    bag: makeBag(random),
    discards: [],
    rack: [],
    built: [], // [{ tile, letter }] in cast order; letter differs from the tile only for wild runes
    beast: null,
    castCount: 0,
    relics: [],
    draft: [],
    stats: { casts: 0, kills: 0, bestWord: '', bestDamage: 0 },
    message: 'The gate is barred. The dark is coming.',
  };
}

/** Leave the title screen and raise the first beast. */
export function startSiege(state) {
  state.round = 1;
  state.score = 0;
  state.hp = state.hpMax;
  beginRound(state);
  return state;
}

export function beginRound(state) {
  state.beast = makeBeast(state.round, state.random);
  state.built = [];
  refillRack(state.bag, state.discards, state.rack, state.rackSize, state.random);
  state.phase = 'battle';
  state.message = `Round ${state.round} — a ${state.beast.epithet} ${state.beast.name} approaches the gate!`;
  return state;
}

/** The word currently built on the cast bar, or ''. */
export function builtWord(state) {
  return state.built.map((b) => b.letter).join('');
}

/** Add a letter to the cast bar: a matching tile, else a wild rune, else null. */
export function addLetter(state, ch) {
  const letter = String(ch).toUpperCase();
  if (!/^[A-Z]$/.test(letter)) return null;
  const spare = state.rack.filter((t) => !state.built.some((b) => b.tile === t));
  const tile = spare.find((t) => t.letter === letter) ?? spare.find((t) => t.letter === WILD);
  if (!tile) return null;
  const entry = { tile, letter };
  state.built.push(entry);
  return entry;
}

/** Add a specific rack tile by id (a mouse click). Wild runes refuse: they need a typed letter. */
export function addTile(state, tileId) {
  const tile = state.rack.find((t) => t.id === tileId);
  if (!tile || state.built.some((b) => b.tile === tile)) return null;
  if (tile.letter === WILD) {
    state.message = 'The wild rune ✦ takes the shape of the next letter you type.';
    return null;
  }
  const entry = { tile, letter: tile.letter };
  state.built.push(entry);
  return entry;
}

export function removeLast(state) {
  return state.built.pop() ?? null;
}

export function clearBuilt(state) {
  state.built = [];
}

/** Shuffle the rack's display order (free, no cost). */
export function shuffleRack(state) {
  state.rack = state.random.shuffled(state.rack);
}

/** Score one built word against a beast, step by step, for the cast log. */
export function scoreCast(state, word) {
  const steps = [];
  let letters = 0;
  for (const ch of word) {
    letters += LETTER_VALUES[ch] ?? 0;
    if (state.vowelBonus && 'AEIOU'.includes(ch)) letters += state.vowelBonus;
  }
  steps.push(`${word} = ${letters} letter points`);
  let total = letters;
  const lengthBonus = 2 * Math.max(0, word.length - MIN_WORD);
  if (lengthBonus > 0) { total += lengthBonus; steps.push(`+${lengthBonus} for length ${word.length}`); }
  const perfect = state.built.length >= state.rackSize;
  if (perfect) { total += PERFECT_BONUS; steps.push(`+${PERFECT_BONUS} PERFECT CAST — every tile spent`); }
  const crit = [...word].some((ch) => EMBER_LETTERS.has(ch));
  if (crit) { total *= state.critMult; steps.push(`×${state.critMult} CRITICAL — an ember letter burns`); }
  const blunt = state.beast?.blunt ?? 0;
  if (blunt > 0) { total = Math.max(1, total - blunt); steps.push(`−${blunt} stonehide (at least 1 always lands)`); }
  return { damage: total, crit, perfect, steps };
}

/**
 * Cast the built word. Returns an event for the renderer:
 * { type:'cast', ok, word?, damage?, echoDamage?, killed?, steps?, reason? }
 */
export function castWord(state) {
  const word = builtWord(state);
  if (word.length < MIN_WORD) return { type: 'cast', ok: false, reason: `A cast needs at least ${MIN_WORD} letters.` };
  if (!isWord(word.toLowerCase())) {
    state.beast.charge = Math.min(1, state.beast.charge + 0.12);
    state.message = `“${word}” is no word in the Warden's book — and the beast stirs!`;
    return { type: 'cast', ok: false, reason: 'not a word', word };
  }
  const spent = tilesForWord(word, state.rack);
  const { damage, crit, perfect, steps } = scoreCast(state, word);
  state.castCount += 1;
  state.stats.casts += 1;
  let echoDamage = 0;
  if (state.echo && state.castCount % 3 === 0) {
    echoDamage = Math.floor(damage / 2);
    steps.push(`+${echoDamage} echo of the Echo Stone`);
  }
  const dealt = damage + echoDamage;
  state.beast.hp -= dealt;
  const gained = Math.round(dealt * state.scoreMult);
  state.score += gained;
  if (dealt > state.stats.bestDamage) { state.stats.bestDamage = dealt; state.stats.bestWord = word; }
  if (perfect) state.hp = Math.min(state.hpMax, state.hp + 1);
  // Spend the tiles and refill.
  const spentIds = new Set(spent.map((t) => t.id));
  state.rack = state.rack.filter((t) => !spentIds.has(t.id));
  state.discards.push(...spent);
  state.built = [];
  refillRack(state.bag, state.discards, state.rack, state.rackSize, state.random);
  if (!state.stirFree) state.beast.charge = Math.min(1, state.beast.charge + state.beast.stirsOnCast);
  const killed = state.beast.hp <= 0;
  if (killed) {
    const bonus = Math.round((KILL_BONUS + 10 * state.round) * state.scoreMult);
    state.score += bonus;
    steps.push(`+${bonus} slaying bonus`);
    state.stats.kills += 1;
    if (state.round >= 10) {
      state.phase = 'won';
      state.message = 'The tenth beast falls. Dawn breaks over the gate — YOU WIN!';
    } else {
      state.phase = 'relic';
      state.draft = draftRelics(state, state.random);
      state.message = `The ${state.beast.name} falls! Choose a relic from its hoard.`;
    }
  } else {
    state.message = steps.join(' · ');
  }
  return { type: 'cast', ok: true, word, damage, echoDamage, crit, perfect, killed, steps, gained };
}

/** Advance the doom clock. Returns a strike event when the beast attacks. */
export function tick(state, dtMs) {
  if (state.phase !== 'battle' || !state.beast) return null;
  state.beast.charge += (dtMs / state.beast.chargeMs) * state.chargeRate;
  if (state.beast.charge < 1) return null;
  state.beast.charge = 0;
  const hurt = state.beast.strike;
  state.hp -= hurt;
  if (state.hp <= 0) {
    if (state.phoenix && !state.phoenixUsed) {
      state.phoenixUsed = true;
      state.hp = 2;
      state.message = 'The Phoenix Feather burns — you rise again with 2 hearts!';
      return { type: 'strike', hurt, phoenix: true };
    }
    state.hp = 0;
    state.phase = 'over';
    state.message = `The ${state.beast.name} breaks the gate. The siege ends at round ${state.round}.`;
    return { type: 'strike', hurt, fatal: true };
  }
  state.message = `The ${state.beast.name} strikes for ${hurt}! Its doom charge resets.`;
  return { type: 'strike', hurt };
}

/** Take a drafted relic and march the next beast in. */
export function chooseRelic(state, relicId) {
  const relic = state.draft.find((r) => r.id === relicId) ?? RELICS.find((r) => r.id === relicId);
  if (!relic || state.phase !== 'relic') return null;
  relic.apply(state);
  state.relics.push(relic);
  state.draft = [];
  state.round += 1;
  beginRound(state);
  return relic;
}

/** From the victory screen: keep fighting into endless night. */
export function continueEndless(state) {
  if (state.phase !== 'won') return;
  state.round += 1;
  beginRound(state);
}
