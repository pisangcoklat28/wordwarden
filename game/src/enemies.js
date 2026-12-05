// enemies.js — the beasts that march on the Dawn Gate, and how each round's
// beast is raised. Every species has one readable trait, printed on its name
// plate in the game, so a player always knows what a beast does before it acts:
//   imp    — quick to anger: its doom charge fills fast
//   golem  — stonehide: every cast against it is blunted by 3 (at least 1 lands)
//   wraith — restless: it advances (charges) even while you cast
//   drake  — a boss: its strike tears away 2 hearts instead of 1

export const SPECIES = {
  imp: {
    kind: 'imp', name: 'Ember Imp', trait: 'Quick to anger — its doom charge fills fast.',
    chargeMs: 6200, strike: 1, blunt: 0, stirsOnCast: 0.10, hue: '#ff9a3c',
  },
  golem: {
    kind: 'golem', name: 'Moss Golem', trait: 'Stonehide — every cast is blunted by 3.',
    chargeMs: 9800, strike: 1, blunt: 3, stirsOnCast: 0.08, hue: '#8fce62',
  },
  wraith: {
    kind: 'wraith', name: 'Gloom Wraith', trait: 'Restless — it advances even while you cast.',
    chargeMs: 8600, strike: 1, blunt: 0, stirsOnCast: 0.16, hue: '#9db8ff',
  },
  drake: {
    kind: 'drake', name: 'Cinder Drake', trait: 'Boss beast — its strike tears away 2 hearts.',
    chargeMs: 11800, strike: 2, blunt: 0, stirsOnCast: 0.08, hue: '#ff5d5d',
  },
};

const EPITHETS = ['Ancient', 'Rabid', 'Howling', 'Pale', 'Thornback', 'Ashen', 'Grim', 'Starved'];

/** The species order a siege marches through; round 5, 10, 15... are drakes. */
export function speciesForRound(round) {
  if (round % 5 === 0) return SPECIES.drake;
  return [SPECIES.imp, SPECIES.golem, SPECIES.wraith][(round - 1) % 3];
}

/** Raise the beast for a round: hit points grow every round, tempers shorten. */
export function makeBeast(round, random) {
  const base = speciesForRound(round);
  const hp = Math.round(26 + (round - 1) * 14 + random.int(7));
  const chargeMs = Math.max(4200, Math.round(base.chargeMs * (1 - Math.min(0.35, (round - 1) * 0.03))));
  return {
    ...base,
    epithet: random.pick(EPITHETS),
    round,
    hp,
    hpMax: hp,
    chargeMs,
    charge: 0, // 0..1, the doom charge; at 1 the beast strikes
  };
}
