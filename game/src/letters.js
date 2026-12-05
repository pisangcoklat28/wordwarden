// letters.js — the tile bag, letter values and the player's rack.
// WORDWARDEN deals physical-feeling letter tiles from a finite bag, the way a
// tabletop game does: when the bag runs dry the spent tiles are swept back in
// and reshuffled, so a long siege never starves the rack.

/** Point value of each letter when it lands in a cast word. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/** How many of each letter go into a fresh bag (98 tiles). */
const BAG_COUNTS = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4, M: 2,
  N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
};

/** Letters worth 4 or more are EMBER letters: casting one makes the spell crit. */
export const EMBER_LETTERS = new Set(Object.keys(LETTER_VALUES).filter((l) => LETTER_VALUES[l] >= 4));

export const WILD = '✦'; // a wild rune tile: stands for any letter when cast

let tileSerial = 0;
function makeTile(letter) {
  tileSerial += 1;
  return { id: tileSerial, letter, value: letter === WILD ? 0 : LETTER_VALUES[letter] };
}

/** A fresh, shuffled bag of tiles on the given random stream. */
export function makeBag(random) {
  const tiles = [];
  for (const [letter, count] of Object.entries(BAG_COUNTS)) {
    for (let i = 0; i < count; i++) tiles.push(makeTile(letter));
  }
  return random.shuffled(tiles);
}

/**
 * Draw tiles from the bag until the rack holds `size`. When the bag empties,
 * the discard pile is shuffled back in; when both run out the rack just stays
 * short (it cannot happen in a normal siege: 98 tiles, rack of 8-10).
 */
export function refillRack(bag, discards, rack, size, random) {
  while (rack.length < size) {
    if (bag.length === 0) {
      if (discards.length === 0) break;
      bag.push(...random.shuffled(discards.splice(0, discards.length)));
    }
    rack.push(bag.pop());
  }
  return rack;
}

/** Can `word` be built from the rack's tiles (wild runes cover any letter)? */
export function canBuild(word, rack) {
  const pool = rack.map((t) => t.letter);
  for (const ch of word) {
    let at = pool.indexOf(ch);
    if (at === -1) at = pool.indexOf(WILD);
    if (at === -1) return false;
    pool.splice(at, 1);
  }
  return true;
}

/**
 * The tiles a word would spend, in word order, or null when it cannot be
 * built. A real letter tile is always preferred over a wild rune.
 */
export function tilesForWord(word, rack) {
  const pool = [...rack];
  const spent = [];
  for (const ch of word) {
    let at = pool.findIndex((t) => t.letter === ch);
    if (at === -1) at = pool.findIndex((t) => t.letter === WILD);
    if (at === -1) return null;
    spent.push(pool.splice(at, 1)[0]);
  }
  return spent;
}
