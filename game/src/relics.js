// relics.js — the spoils of a slain beast. After every kill the Warden picks
// one of three relics, so every siege bends a little differently: a bigger
// rack, hotter crits, a slower doom, a second life. Each relic says exactly
// what it does on its card; there are no hidden mechanics in WORDWARDEN.

export const RELICS = [
  {
    id: 'deep-pouch', name: 'Deep Pouch', icon: '🧰',
    text: 'Your rack holds one more tile, forever.',
    once: true, canOffer: (s) => s.rackSize < 10,
    apply(s) { s.rackSize += 1; },
  },
  {
    id: 'ember-brand', name: 'Ember Brand', icon: '🔥',
    text: 'Critical casts burn for ×3 damage instead of ×2.',
    once: true, canOffer: () => true,
    apply(s) { s.critMult = 3; },
  },
  {
    id: 'vowel-charm', name: 'Vowel Charm', icon: '🌀',
    text: 'Vowels (A E I O U) are worth +2 points each in every cast.',
    once: true, canOffer: () => true,
    apply(s) { s.vowelBonus = 2; },
  },
  {
    id: 'time-sigil', name: 'Time Sigil', icon: '⏳',
    text: 'Every beast\'s doom charge fills 25% slower.',
    once: true, canOffer: () => true,
    apply(s) { s.chargeRate *= 0.75; },
  },
  {
    id: 'swift-quill', name: 'Swift Quill', icon: '🪶',
    text: 'Casting no longer stirs the beast — its charge only grows with time.',
    once: true, canOffer: () => true,
    apply(s) { s.stirFree = true; },
  },
  {
    id: 'echo-stone', name: 'Echo Stone', icon: '🔔',
    text: 'Every third cast echoes, striking again for half damage.',
    once: true, canOffer: () => true,
    apply(s) { s.echo = true; },
  },
  {
    id: 'phoenix-feather', name: 'Phoenix Feather', icon: '🪶',
    text: 'The first time your hearts run out, rise again with 2 hearts.',
    once: true, canOffer: () => true,
    apply(s) { s.phoenix = true; },
  },
  {
    id: 'golden-tongue', name: 'Golden Tongue', icon: '👅',
    text: 'Every point of score you earn is worth half again as much.',
    once: true, canOffer: () => true,
    apply(s) { s.scoreMult = 1.5; },
  },
  {
    id: 'wild-rune', name: 'Wild Rune', icon: '✦',
    text: 'A wild rune tile joins your bag — it can be cast as any letter.',
    once: false, canOffer: (s) => s.wildRunes < 2,
    apply(s) { s.wildRunes += 1; s.bag.unshift({ id: 9000 + s.wildRunes, letter: '✦', value: 0 }); },
  },
  {
    id: 'healing-draught', name: 'Healing Draught', icon: '🧪',
    text: 'Drink now: restore 2 hearts.',
    once: false, canOffer: (s) => s.hp < s.hpMax,
    apply(s) { s.hp = Math.min(s.hpMax, s.hp + 2); },
  },
];

/** Three distinct relics the state can still take, drawn on the random stream. */
export function draftRelics(state, random) {
  const owned = new Set(state.relics.map((r) => r.id));
  const pool = RELICS.filter((r) => r.canOffer(state) && !(r.once && owned.has(r.id)));
  return random.shuffled(pool).slice(0, 3);
}
