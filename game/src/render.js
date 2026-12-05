// render.js — everything the player sees: the twilight battlefield, the Dawn
// Gate, the Warden, the beasts (one inline-SVG portrait per species), the HUD,
// the tile rack, spell effects and the overlay screens (title & how-to, the
// relic draft, victory and defeat). It draws state; it never changes it.

import { LETTER_VALUES, EMBER_LETTERS, WILD } from './letters.js';
import { builtWord, scoreCast } from './battle.js';
import { makeRandom } from './random.js';

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

/* ---------------- beast portraits (original inline SVG) ---------------- */

function impArt(hue) {
  return `<svg class="art" viewBox="0 0 200 170" aria-hidden="true">
    <path d="M40 150 Q100 128 160 150 L168 168 L32 168 Z" fill="#241233"/>
    <path d="M58 62 Q30 30 22 8 Q52 16 70 44 Z" fill="${hue}"/>
    <path d="M142 62 Q170 30 178 8 Q148 16 130 44 Z" fill="${hue}"/>
    <ellipse cx="100" cy="98" rx="52" ry="56" fill="#5a2d20"/>
    <ellipse cx="100" cy="112" rx="40" ry="40" fill="#74402a"/>
    <circle cx="80" cy="92" r="9" fill="#ffd23c"/><circle cx="120" cy="92" r="9" fill="#ffd23c"/>
    <circle cx="80" cy="92" r="4" fill="#1a0b06"/><circle cx="120" cy="92" r="4" fill="#1a0b06"/>
    <path d="M74 122 L86 112 L96 124 L106 112 L118 124 L128 114 L124 134 Q100 146 76 134 Z" fill="#fff3cf"/>
    <path d="M52 128 Q30 150 44 160 Q60 148 66 134 Z" fill="#5a2d20"/>
    <path d="M148 128 Q170 150 156 160 Q140 148 134 134 Z" fill="#5a2d20"/>
    <path d="M156 150 Q186 138 178 112 Q196 140 168 162 Z" fill="${hue}"/>
  </svg>`;
}

function golemArt(hue) {
  return `<svg class="art" viewBox="0 0 200 170" aria-hidden="true">
    <path d="M30 150 Q100 132 170 150 L176 168 L24 168 Z" fill="#1d2b18"/>
    <rect x="52" y="66" width="96" height="86" rx="14" fill="#5c6650"/>
    <rect x="64" y="26" width="72" height="52" rx="10" fill="#6b7760"/>
    <rect x="30" y="80" width="26" height="66" rx="10" fill="#525d47"/>
    <rect x="144" y="80" width="26" height="66" rx="10" fill="#525d47"/>
    <circle cx="84" cy="52" r="6" fill="#ffe98a"/><circle cx="116" cy="52" r="6" fill="#ffe98a"/>
    <rect x="82" y="66" width="36" height="5" rx="2" fill="#39412f"/>
    <path d="M60 92 q14 -8 26 0 M112 104 q14 -8 26 0 M66 128 q12 -7 24 0" stroke="#39412f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M58 40 q-8 -16 6 -22 q4 10 12 12 q-2 -12 8 -16 q6 12 20 14 q-16 10 -24 20 q-12 -2 -22 -8Z" fill="${hue}"/>
    <circle cx="140" cy="120" r="9" fill="${hue}" opacity=".8"/><circle cx="52" cy="110" r="6" fill="${hue}" opacity=".8"/>
  </svg>`;
}

function wraithArt(hue) {
  return `<svg class="art" viewBox="0 0 200 170" aria-hidden="true">
    <path d="M100 12 C58 12 44 52 46 92 L38 158 Q56 142 66 158 Q78 140 90 158 Q100 142 110 158 Q122 140 134 158 Q144 142 162 158 L154 92 C156 52 142 12 100 12Z" fill="#2c3a6e"/>
    <path d="M100 26 C70 26 58 56 60 88 L56 140 Q100 122 144 140 L140 88 C142 56 130 26 100 26Z" fill="#3c4f96"/>
    <ellipse cx="82" cy="76" rx="9" ry="13" fill="${hue}"/><ellipse cx="118" cy="76" rx="9" ry="13" fill="${hue}"/>
    <ellipse cx="100" cy="106" rx="10" ry="15" fill="#131c3f"/>
    <path d="M60 120 Q40 132 30 128 Q44 146 62 140Z" fill="#2c3a6e"/>
    <path d="M140 120 Q160 132 170 128 Q156 146 138 140Z" fill="#2c3a6e"/>
  </svg>`;
}

function drakeArt(hue) {
  return `<svg class="art" viewBox="0 0 200 170" aria-hidden="true">
    <path d="M28 60 Q6 18 44 6 Q66 26 58 62 Q44 74 28 60Z" fill="#7e2434"/>
    <path d="M172 60 Q194 18 156 6 Q134 26 142 62 Q156 74 172 60Z" fill="#7e2434"/>
    <ellipse cx="100" cy="104" rx="46" ry="48" fill="#93333f"/>
    <ellipse cx="100" cy="118" rx="30" ry="34" fill="#c96a4a"/>
    <path d="M100 152 q-4 10 -14 12 M100 152 q4 10 14 12" stroke="#5f1d29" stroke-width="5" fill="none"/>
    <path d="M78 62 L70 30 L92 50 L104 22 L114 50 L134 32 L128 64 Q100 78 78 62Z" fill="#5f1d29"/>
    <circle cx="86" cy="84" r="7" fill="#ffd23c"/><circle cx="114" cy="84" r="7" fill="#ffd23c"/>
    <circle cx="86" cy="84" r="3" fill="#1a0505"/><circle cx="114" cy="84" r="3" fill="#1a0505"/>
    <path d="M84 108 L92 118 L100 108 L108 118 L116 108 L112 124 Q100 130 88 124Z" fill="#fff3cf"/>
    <circle cx="100" cy="140" r="7" fill="${hue}"><animate attributeName="opacity" values="1;.4;1" dur="1.6s" repeatCount="indefinite"/></circle>
  </svg>`;
}

const BEAST_ART = { imp: impArt, golem: golemArt, wraith: wraithArt, drake: drakeArt };

function wardenArt() {
  return `<svg viewBox="0 0 120 150" width="110" aria-hidden="true">
    <path d="M60 14 C38 14 30 40 32 66 L24 138 L96 138 L88 66 C90 40 82 14 60 14Z" fill="#31437c"/>
    <path d="M60 26 C46 26 40 44 42 62 L40 96 L80 96 L78 62 C80 44 74 26 60 26Z" fill="#3f57a0"/>
    <circle cx="60" cy="52" r="11" fill="#e8c9a0"/>
    <path d="M44 40 Q60 22 76 40 L74 30 Q60 16 46 30Z" fill="#22335f"/>
    <rect x="88" y="18" width="5" height="104" rx="2" fill="#8a6a34"/>
    <path d="M90 4 L99 16 L90 28 L81 16Z" fill="#7df0ff"/>
    <circle cx="90" cy="16" r="12" fill="#7df0ff" opacity=".25"/>
    <path d="M78 84 Q90 78 92 66" stroke="#e8c9a0" stroke-width="6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function gateArt() {
  return `<svg viewBox="0 0 300 190" aria-hidden="true">
    <rect x="18" y="58" width="42" height="132" fill="#4a3a63"/>
    <rect x="240" y="58" width="42" height="132" fill="#4a3a63"/>
    <path d="M10 66 Q150 -28 290 66 L290 88 Q150 4 10 88Z" fill="#57467a"/>
    <rect x="8" y="46" width="58" height="16" fill="#5d4c82"/><rect x="234" y="46" width="58" height="16" fill="#5d4c82"/>
    <path d="M132 44 L150 26 L168 44 L150 62Z" fill="#ffc95e"/>
    <path d="M84 52 L98 40 L112 52 L98 64Z" fill="#7df0ff" opacity=".85"/>
    <path d="M188 52 L202 40 L216 52 L202 64Z" fill="#7df0ff" opacity=".85"/>
    <rect x="30" y="90" width="18" height="10" fill="#3a2a52"/><rect x="252" y="90" width="18" height="10" fill="#3a2a52"/>
    <rect x="30" y="120" width="18" height="10" fill="#3a2a52"/><rect x="252" y="120" width="18" height="10" fill="#3a2a52"/>
  </svg>`;
}

function hillsArt() {
  return `<svg class="hills" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 200 L0 120 Q160 40 340 104 Q520 168 700 92 Q880 18 1040 84 Q1140 122 1200 96 L1200 200Z" fill="#1d0f38"/>
    <path d="M0 200 L0 158 Q220 96 460 142 Q700 186 940 128 Q1100 92 1200 130 L1200 200Z" fill="#170b2c"/>
  </svg>`;
}

/* ---------------- the view ---------------- */

export function createView(app, state, handlers) {
  const status = document.getElementById('status');
  app.innerHTML = '';
  const scene = el('div', 'scene');
  const stars = el('canvas', 'stars');
  stars.width = 1280; stars.height = 800;
  const sctx = stars.getContext('2d');
  const srng = makeRandom(99);
  sctx.fillStyle = '#ffeec2';
  for (let i = 0; i < 130; i++) {
    sctx.globalAlpha = 0.25 + srng.next() * 0.75;
    const r = srng.next() * 1.6 + 0.4;
    sctx.beginPath(); sctx.arc(srng.next() * 1280, srng.next() * 430, r, 0, 7); sctx.fill();
  }
  scene.append(stars, el('div', 'moon'));
  scene.insertAdjacentHTML('beforeend', hillsArt());
  const gate = el('div', 'gate'); gate.innerHTML = gateArt();
  const ground = el('div', 'ground');
  const warden = el('div', 'warden'); warden.innerHTML = wardenArt() + '<div class="bar-label">The Warden — you</div>';
  const beastBox = el('div', 'beast');
  const flash = el('div', 'flash');
  scene.append(gate, ground, warden, beastBox, flash);

  const hud = el('div', 'hud');
  const heartsBox = el('div', 'box');
  const heartsEl = el('div', 'hearts');
  heartsBox.append(heartsEl, el('div', 'who', 'Warden’s hearts'));
  const banner = el('div', 'box round-banner');
  const roundEl = el('div', 'round');
  const scoreEl = el('div', 'score');
  banner.append(roundEl, scoreEl);
  const trayBox = el('div', 'box relic-tray');
  hud.append(heartsBox, banner, trayBox);

  const dock = el('div', 'dock');
  const messageEl = el('div', 'message');
  const castbar = el('div', 'castbar');
  const castwordEl = el('div', 'castword');
  const previewEl = el('div', 'preview');
  castbar.append(castwordEl, previewEl);
  const rackEl = el('div', 'rack');
  const buttons = el('div', 'buttons');
  const castBtn = el('button', 'primary', '⚔ CAST');
  const clearBtn = el('button', '', 'Clear');
  const shuffleBtn = el('button', '', 'Shuffle rack');
  castBtn.addEventListener('click', handlers.cast);
  clearBtn.addEventListener('click', handlers.clear);
  shuffleBtn.addEventListener('click', handlers.shuffle);
  buttons.append(castBtn, clearBtn, shuffleBtn);
  const hints = el('div', 'hints', 'Type letters or click tiles · Enter casts · Backspace takes a letter back · Ember tiles (4+ pts) make a cast CRIT');
  dock.append(messageEl, castbar, rackEl, buttons, hints);

  const overlay = el('div', 'overlay');
  app.append(scene, hud, dock, overlay);

  let lastPhase = null;
  let doomFill = null; // kept between syncs so the clock can move just the bar
  let doomBar = null;

  function syncHearts() {
    heartsEl.innerHTML = '';
    for (let i = 0; i < state.hpMax; i++) {
      const s = el('span', i < state.hp ? '' : 'spent', '♥');
      heartsEl.append(s);
    }
  }

  function syncBeast() {
    if (!state.beast) { beastBox.innerHTML = ''; return; }
    const b = state.beast;
    beastBox.innerHTML = BEAST_ART[b.kind](b.hue);
    const plate = el('div', 'nameplate');
    plate.append(el('div', 'bname', `${b.epithet} ${b.name}`), el('div', 'trait', b.trait));
    const hpBar = el('div', 'bar hp');
    const hpFill = el('i'); hpFill.style.width = `${Math.max(0, (b.hp / b.hpMax) * 100)}%`;
    hpBar.append(hpFill);
    plate.append(hpBar, el('div', 'bar-label', `Beast health — ${Math.max(0, b.hp)} / ${b.hpMax}`));
    const doom = el('div', 'bar doom' + (b.charge > 0.72 ? ' hot' : ''));
    doomFill = el('i'); doomFill.style.width = `${Math.min(100, b.charge * 100)}%`;
    doomBar = doom;
    doom.append(doomFill);
    plate.append(doom, el('div', 'bar-label', 'Doom charge — when it fills, the beast strikes'));
    beastBox.append(plate);
  }

  function syncRack() {
    rackEl.innerHTML = '';
    const usedIds = new Set(state.built.map((b) => b.tile.id));
    for (const tile of state.rack) {
      const t = el('div', 'tile' + (tile.letter === WILD ? ' wild' : EMBER_LETTERS.has(tile.letter) ? ' ember' : '') + (usedIds.has(tile.id) ? ' used' : ''));
      t.append(el('div', 'ch', tile.letter), el('div', 'val', tile.letter === WILD ? 'any' : String(tile.value)));
      t.title = tile.letter === WILD ? 'Wild rune — type the letter it should be' : `${tile.letter}, worth ${tile.value}`;
      t.addEventListener('click', () => handlers.tile(tile.id));
      rackEl.append(t);
    }
  }

  function syncCastbar() {
    const word = builtWord(state);
    castwordEl.textContent = word;
    if (word.length === 0) { previewEl.textContent = ''; return; }
    if (word.length < 3) { previewEl.textContent = 'needs 3+ letters'; return; }
    const { damage } = scoreCast(state, word);
    previewEl.textContent = `≈ ${damage} damage`;
  }

  function syncTray() {
    trayBox.innerHTML = '';
    if (state.relics.length === 0) { trayBox.append(el('span', 'none', 'no relics yet')); return; }
    for (const r of state.relics) {
      const s = el('span', '', r.icon + ' ');
      s.title = `${r.name} — ${r.text}`;
      trayBox.append(s);
    }
  }

  /* ------- overlays ------- */

  function howtoPanel() {
    const box = el('div', 'howto');
    box.innerHTML = `
      <p><b>THE TWIST:</b> words are ammunition. Every word you cast from your letter
      tiles is a spell that wounds the beast marching on the Dawn Gate.</p>
      <p><b>CAST:</b> type letters (or click tiles) to build a word of 3+ letters, then
      press <b>Enter</b>. Letter points + length deal the damage. A word holding an
      <b>ember letter</b> (worth 4+) lands a <b>CRITICAL ×2</b>. Spending every tile is a
      <b>PERFECT CAST</b>: +15 damage and a heart back.</p>
      <p><b>BUT THE BEAST IS COMING:</b> its <b>doom charge</b> fills with time — and stirs
      with every cast. When it fills, it strikes your hearts. A word the book rejects
      stirs it more. Slay the beast, choose a <b>relic</b> from its hoard, and face the
      next, stronger one. Hold the gate through <b>round 10</b> to see the dawn.</p>`;
    return box;
  }

  function statsLine() {
    const s = state.stats;
    return `Score <b>${state.score}</b> · Beasts slain <b>${s.kills}</b> · Casts <b>${s.casts}</b>` +
      (s.bestWord ? ` · Mightiest cast <b>${s.bestWord}</b> for <b>${s.bestDamage}</b>` : '');
  }

  function syncOverlay() {
    overlay.innerHTML = '';
    if (state.phase === 'battle' || state.phase === 'relic' && false) { overlay.style.display = 'none'; return; }
    if (state.phase === 'battle') { overlay.style.display = 'none'; return; }
    overlay.style.display = 'flex';
    const panel = el('div', 'panel');
    if (state.phase === 'title') {
      panel.append(el('h1', '', 'WORDWARDEN'));
      panel.append(el('div', 'tag', 'Siege of the Dawn Gate — a word game of spells, beasts and bad decisions at 3 a.m.'));
      panel.append(howtoPanel());
      const begin = el('button', 'primary', '⚔ BEGIN THE SIEGE');
      begin.addEventListener('click', handlers.begin);
      panel.append(begin);
    } else if (state.phase === 'relic') {
      panel.append(el('h2', '', 'THE BEAST FALLS'));
      panel.append(el('div', 'tag', state.message));
      const cards = el('div', 'cards');
      for (const relic of state.draft) {
        const card = el('div', 'card');
        card.append(el('div', 'icon', relic.icon), el('div', 'rname', relic.name), el('div', 'rtext', relic.text));
        card.addEventListener('click', () => handlers.relic(relic.id));
        cards.append(card);
      }
      panel.append(cards);
      panel.append(el('div', 'tag', 'Choose one — the next beast is already marching.'));
    } else if (state.phase === 'won') {
      panel.append(el('h2', '', '🌅 DAWN BREAKS — YOU WIN!'));
      panel.append(el('div', 'tag', 'Ten beasts lie at the gate and the sun comes up on your words.'));
      const stats = el('div', 'stats'); stats.innerHTML = statsLine();
      panel.append(stats);
      const endless = el('button', 'primary', 'Fight on — endless night');
      endless.addEventListener('click', handlers.endless);
      const again = el('button', '', 'New siege');
      again.addEventListener('click', handlers.again);
      panel.append(endless, again);
    } else if (state.phase === 'over') {
      panel.append(el('h2', '', '💀 THE GATE FALLS'));
      panel.append(el('div', 'tag', state.message));
      const stats = el('div', 'stats'); stats.innerHTML = statsLine();
      panel.append(stats);
      const again = el('button', 'primary', '⚔ New siege');
      again.addEventListener('click', handlers.again);
      panel.append(again);
    }
    overlay.append(panel);
  }

  function sync() {
    syncHearts();
    roundEl.textContent = state.round > 0 ? `ROUND ${state.round}` : 'WORDWARDEN';
    scoreEl.textContent = `Score ${state.score}`;
    syncBeast();
    syncRack();
    syncCastbar();
    syncTray();
    messageEl.textContent = state.message;
    status.textContent = state.message;
    if (state.phase !== lastPhase) { syncOverlay(); lastPhase = state.phase; }
    dock.style.visibility = state.phase === 'title' ? 'hidden' : 'visible';
    hud.style.visibility = state.phase === 'title' ? 'hidden' : 'visible';
  }

  /* ------- effects ------- */

  function anchorOf(node) {
    const r = node.getBoundingClientRect();
    const sr = scene.getBoundingClientRect();
    return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 3 };
  }

  function playCast(event) {
    return new Promise((resolve) => {
      if (!event.ok) {
        castwordEl.animate(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'translateX(0)' }],
          { duration: 240 },
        );
        resolve();
        return;
      }
      const from = anchorOf(warden);
      const to = anchorOf(beastBox);
      const ball = el('div', 'fireball');
      ball.style.left = `${from.x - 15}px`; ball.style.top = `${from.y - 15}px`;
      scene.append(ball);
      const flight = ball.animate(
        [{ transform: 'translate(0,0) scale(1)', opacity: 1 },
         { transform: `translate(${to.x - from.x}px, ${to.y - from.y - 60}px) scale(1.25)`, opacity: 1, offset: 0.7 },
         { transform: `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(.4)`, opacity: .9 }],
        { duration: 430, easing: 'cubic-bezier(.2,.7,.3,1)' },
      );
      flight.onfinish = () => {
        ball.remove();
        beastBox.classList.add('hurt');
        setTimeout(() => beastBox.classList.remove('hurt'), 190);
        const rng = makeRandom(event.damage * 31 + 7);
        for (let i = 0; i < 12; i++) {
          const spark = el('div', 'spark');
          spark.style.background = ['#ffd98a', '#ff7a2f', '#fff3cf'][i % 3];
          spark.style.left = `${to.x}px`; spark.style.top = `${to.y}px`;
          scene.append(spark);
          const dx = (rng.next() - 0.5) * 190, dy = (rng.next() - 0.7) * 150;
          spark.animate(
            [{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${dx}px, ${dy + 90}px)`, opacity: 0 }],
            { duration: 480 + rng.next() * 260, easing: 'ease-out' },
          ).onfinish = () => spark.remove();
        }
        const floater = el('div', 'floater' + (event.crit ? ' crit' : ''), `-${event.damage + (event.echoDamage || 0)}${event.crit ? ' CRIT!' : ''}`);
        floater.style.left = `${to.x - 30}px`; floater.style.top = `${to.y - 56}px`;
        scene.append(floater);
        floater.animate(
          [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-64px)', opacity: 0 }],
          { duration: 950, easing: 'ease-out' },
        ).onfinish = () => floater.remove();
        resolve();
      };
    });
  }

  function playStrike(event) {
    return new Promise((resolve) => {
      beastBox.classList.add('lunge');
      flash.classList.add('on');
      const floater = el('div', 'floater hurt', event.phoenix ? 'PHOENIX!' : `-${event.hurt} ♥`);
      const w = anchorOf(warden);
      floater.style.left = `${w.x - 24}px`; floater.style.top = `${w.y - 60}px`;
      scene.append(floater);
      floater.animate(
        [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-52px)', opacity: 0 }],
        { duration: 900, easing: 'ease-out' },
      ).onfinish = () => floater.remove();
      setTimeout(() => { beastBox.classList.remove('lunge'); flash.classList.remove('on'); resolve(); }, 330);
    });
  }

  /** Move only the doom bar — called every animation frame while battling. */
  function syncDoom() {
    if (!state.beast || !doomFill) return;
    doomFill.style.width = `${Math.min(100, state.beast.charge * 100)}%`;
    doomBar.classList.toggle('hot', state.beast.charge > 0.72);
  }

  sync();
  return { sync, syncDoom, playCast, playStrike };
}
