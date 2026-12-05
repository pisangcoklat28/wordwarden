// main.js — boots WORDWARDEN: wires the keyboard and mouse to the battle,
// runs the doom clock, and plays the renderer's effects for each event.
// With ?shot=<scene>&seed=<n> in the URL it stages a frozen scene instead
// (see shots.js) — that is how the entry's screenshots are taken.

import { newGame, startSiege, addLetter, addTile, removeLast, clearBuilt, castWord, tick, chooseRelic, continueEndless, shuffleRack } from './battle.js';
import { createView } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seedParam = Number(params.get('seed'));
let seed = Number.isInteger(seedParam) && seedParam > 0 ? seedParam : (Date.now() % 90000) + 10;

const state = newGame(seed);
const app = document.getElementById('app');
let busy = false; // an effect is playing; the doom clock holds its breath

const view = createView(app, state, {
  begin() {
    if (state.phase !== 'title') return;
    startSiege(state);
    view.sync();
  },
  async cast() {
    if (busy || state.phase !== 'battle') return;
    busy = true;
    const event = castWord(state);
    await view.playCast(event);
    view.sync();
    busy = false;
  },
  clear() {
    if (state.phase !== 'battle') return;
    clearBuilt(state);
    view.sync();
  },
  shuffle() {
    if (state.phase !== 'battle') return;
    shuffleRack(state);
    view.sync();
  },
  tile(id) {
    if (busy || state.phase !== 'battle') return;
    addTile(state, id);
    view.sync();
  },
  relic(id) {
    if (state.phase !== 'relic') return;
    chooseRelic(state, id);
    view.sync();
  },
  again() {
    seed += 1;
    Object.assign(state, newGame(seed));
    view.sync();
  },
  endless() {
    continueEndless(state);
    view.sync();
  },
});

if (shot) {
  stageShot(state, shot, view);
} else {
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (state.phase === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      startSiege(state);
      view.sync();
      return;
    }
    if (state.phase !== 'battle' || busy) return;
    if (/^[a-zA-Z]$/.test(e.key)) {
      if (addLetter(state, e.key)) view.sync();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      if (removeLast(state)) view.sync();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      document.querySelector('.buttons .primary')?.click();
    } else if (e.key === 'Escape') {
      clearBuilt(state);
      view.sync();
    }
  });

  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(250, now - last);
    last = now;
    if (!busy && state.phase === 'battle') {
      const event = tick(state, dt);
      if (event) {
        busy = true;
        view.playStrike(event).then(() => { view.sync(); busy = false; });
      } else {
        view.syncDoom(); // keep the doom bar creeping, cheaply
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
