// random.js — a tiny seeded random number generator (mulberry32).
// Every shuffle, tile draw and beast in WORDWARDEN comes from one seeded
// stream, so a run can be replayed exactly from its seed and the scripted
// screenshot scenes (?shot=...&seed=1) always stage the same moment.

export function makeRandom(seed) {
  let state = (seed >>> 0) || 1;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    /** Integer in [0, n). */
    int(n) {
      return Math.floor(next() * n);
    },
    /** One item from a list. */
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    /** A shuffled copy of a list (Fisher-Yates on the seeded stream). */
    shuffled(list) {
      const out = [...list];
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    },
  };
}
