// shots.js — frozen scenes for the entry's screenshots. The page is opened
// with ?shot=<name>&seed=<n>; each scene deals a real game state, poses it at
// the moment that shows the game best, and stops the clock:
//   start — the title screen, with the how-to-play panel that carries the
//           rules, the controls and the twist to the judge
//   play  — a round in progress: BLAZE built on the cast bar, a fireball in
//           flight, the beast's doom charge nearly full
//   relic — the spoils draft after a kill: three relic cards to choose from
//   end   — the gate fallen: the game-over screen with the run's stats

import { startSiege, beginRound, addLetter } from './battle.js';
import { RELICS } from './relics.js';
import { LETTER_VALUES } from './letters.js';

let serial = 7000;
function setRack(state, letters) {
  state.rack = [...letters].map((letter) => {
    serial += 1;
    return { id: serial, letter, value: LETTER_VALUES[letter] ?? 0 };
  });
  state.rackSize = letters.length;
}

export function stageShot(state, shot, view) {
  const scene = document.querySelector('.scene');
  if (shot === 'play') {
    startSiege(state);
    state.round = 3;
    beginRound(state);
    setRack(state, 'STARBLZE');
    for (const ch of 'BLAZE') addLetter(state, ch);
    state.beast.hp = Math.round(state.beast.hpMax * 0.52);
    state.beast.charge = 0.68;
    state.hp = 4;
    state.score = 340;
    state.message = 'QUIET = 14 letter points · +8 for length 5 · ×2 CRITICAL — an ember letter burns';
    view.sync();
    const ball = document.createElement('div');
    ball.className = 'fireball';
    ball.style.left = '47%'; ball.style.top = '36%';
    scene.append(ball);
    const floater = document.createElement('div');
    floater.className = 'floater crit';
    floater.textContent = '-44 CRIT!';
    floater.style.left = '71%'; floater.style.top = '30%';
    scene.append(floater);
  } else if (shot === 'relic') {
    startSiege(state);
    state.round = 2;
    beginRound(state);
    state.beast.hp = 0;
    state.score = 515;
    state.phase = 'relic';
    state.draft = RELICS.filter((r) => ['ember-brand', 'deep-pouch', 'time-sigil'].includes(r.id));
    state.message = 'The Moss Golem falls! Choose a relic from its hoard.';
    view.sync();
  } else if (shot === 'end') {
    startSiege(state);
    state.round = 7;
    beginRound(state);
    state.hp = 0;
    state.score = 1240;
    state.stats = { casts: 41, kills: 6, bestWord: 'QUARTZ', bestDamage: 68 };
    state.relics = RELICS.filter((r) => ['ember-brand', 'vowel-charm'].includes(r.id));
    state.phase = 'over';
    state.beast.hp = Math.round(state.beast.hpMax * 0.4);
    state.message = `The ${state.beast.epithet} ${state.beast.name} breaks the gate. The siege ends at round 7.`;
    view.sync();
  } else {
    // 'start' and anything else: the title screen, exactly as a player meets it.
    view.sync();
  }
}
