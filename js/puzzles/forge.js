/**
 * Room 6 — The Forge.
 *
 * All five routes end at a dormant forge. Waking it runs its shutdown in
 * reverse, one short stage at a time, each lit on the forge's schematic:
 *
 *   1. Solar draw: the five coordinates on the star, in the order collected,
 *      following its one-stroke line. Any starting point, either direction.
 *   2. Battery: six person-sized pods; connect the three life worlds
 *      (Dantooine's lesson): Grassland, Oceanic, Arboreal.
 *   3. Foundry floor, "the murdered settler" (Kashyyyk's table of years).
 *      Seven echoes, a droid's log and a body in one berth; the console
 *      wants the years four workers were held. Code 1052.
 *
 * When all three are online the puzzle closes. The station powers up in the
 * room scene and a dialogue with the Jedi Student plays over it (js/finale.js,
 * with the lines below): Korriban's "room for one more", the empty seat.
 * Your thoughts are the choices; only the dark one wakes the forge.
 *
 * Progress is saved per stage. Hints follow the stage you are on.
 */

import { el, readMs, continueButton } from '../ui.js';
import { ITEMS, ITEM_ORDER } from '../items.js';

export const STAGES = [
  { id: 'sun', name: 'Solar draw' },
  { id: 'battery', name: 'Battery' },
  { id: 'floor', name: 'Foundry floor' },
];

/* --- 1: the star ----------------------------------------------------------- */

// Point 0 is the crown; the rest run clockwise.
const POINTS = [
  { x: 50, y: 8, label: 'top node' },
  { x: 89.9, y: 37, label: 'upper right node' },
  { x: 74.7, y: 84, label: 'lower right node' },
  { x: 25.3, y: 84, label: 'lower left node' },
  { x: 10.1, y: 37, label: 'upper left node' },
];
// One continuous stroke: crown → lower right → upper left → upper right → lower left.
export const STROKE = [0, 2, 4, 1, 3];

/** Do the coordinates follow the stroke in the order collected, from any start, either way? */
export function starIsRight(onStar) {
  return [1, -1].some((dir) => [0, 1, 2, 3, 4].some((k) =>
    ITEM_ORDER.every((id, step) => onStar[STROKE[(((k + dir * step) % 5) + 5) % 5]] === id)));
}

const starPath = () => [...STROKE, STROKE[0]]
  .map((p, i) => `${i ? 'L' : 'M'}${POINTS[p].x} ${POINTS[p].y}`).join(' ');

/** The world's own name, for labels: "Coordinates — Tatooine" → "Tatooine". */
export const worldName = (id) => ITEMS[id].name.split(' — ').pop();

/**
 * The star as a sun: a burning disc in the middle whose five long rays are the
 * one-stroke line, each ending at a collector node on the hull. The disc
 * covers where the strokes cross, so it reads as a sun, not a drawn sign.
 */
function sunSvg(online) {
  const rays = Array.from({ length: 20 }, (_, k) => {
    const a = (k / 20) * Math.PI * 2;
    const r1 = 18.5; const r2 = k % 2 ? 21 : 23;
    return `M${(50 + r1 * Math.cos(a)).toFixed(2)} ${(50 + r1 * Math.sin(a)).toFixed(2)}L${(50 + r2 * Math.cos(a)).toFixed(2)} ${(50 + r2 * Math.sin(a)).toFixed(2)}`;
  }).join('');
  const hot = online ? '#ffb347' : '#c8741c';
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="forge-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${online ? '#fff6d8' : '#e8b070'}"/>
        <stop offset=".55" stop-color="${online ? '#ffc04a' : '#b8641c'}"/>
        <stop offset="1" stop-color="${online ? '#e8741c' : '#6a3410'}"/>
      </radialGradient>
      <radialGradient id="forge-corona" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ffb347" stop-opacity="${online ? 0.5 : 0.22}"/>
        <stop offset="1" stop-color="#ffb347" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="34" fill="url(#forge-corona)"/>
    <path d="${starPath()}" fill="none" stroke="${hot}" stroke-width="2.4" opacity="${online ? 0.25 : 0.12}" stroke-linejoin="round"/>
    <path d="${starPath()}" fill="none" stroke="${hot}" stroke-width=".7" opacity="${online ? 0.95 : 0.6}" stroke-dasharray="${online ? 'none' : '2 1.4'}" stroke-linejoin="round"/>
    <path d="${rays}" stroke="${hot}" stroke-width=".9" stroke-linecap="round" opacity="${online ? 0.9 : 0.55}"/>
    <circle cx="50" cy="50" r="17.5" fill="url(#forge-sun)"${online ? ' class="forge-sun-on"' : ''}/>
  </svg>`;
}

/* --- 2: the battery -------------------------------------------------------- */

export const WORLDS = ['Grassland', 'Barren', 'Oceanic', 'Desert', 'Arboreal', 'Volcanic'];
export const LIFE = ['Grassland', 'Oceanic', 'Arboreal'];

/* --- 3: the foundry floor -------------------------------------------------- */

const SIGILS = {
  circle:   { colour: '#4da3ff', label: 'blue circle',    svg: '<circle cx="12" cy="12" r="8.5"/>' },
  square:   { colour: '#5fd068', label: 'green square',   svg: '<rect x="4" y="4" width="16" height="16"/>' },
  star:     { colour: '#ffd23f', label: 'yellow star',    svg: '<polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"/>' },
  triangle: { colour: '#ff5050', label: 'red triangle',   svg: '<polygon points="12,3 22,20 2,20"/>' },
  diamond:  { colour: '#b77bff', label: 'purple diamond', svg: '<polygon points="12,2 21,12 12,22 3,12"/>' },
  crescent: { colour: '#f2f2f2', label: 'white crescent', svg: '<path d="M15 4A9 9 0 1 0 15 20A10 10 0 0 1 15 4Z"/>' },
  hexagon:  { colour: '#ff9a3c', label: 'orange hexagon', svg: '<polygon points="12,2 20.7,7 20.7,17 12,22 3.3,17 3.3,7"/>' },
  cross:    { colour: '#3fe0d0', label: 'teal cross',     svg: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>' },
};
const sigil = (id, cls = 'forge-sigil') =>
  `<svg class="${cls}" viewBox="0 0 24 24" style="color:${SIGILS[id].colour}" role="img" aria-label="${SIGILS[id].label}">${SIGILS[id].svg}</svg>`;

// The pods, laid out like the Kashyyyk table with no headings.
const SPODS = [[1, 1], [5, 0], [0, 5], [2, 2]];
// The console asks for these four, in this order.
const ASK = ['square', 'triangle', 'crescent', 'cross'];
export const CODE = '1052';

export const ECHOES = [
  { tag: 'circle',   name: 'Tilla', says: 'I never said a word, and neither did Oren. They let us out on the same morning.' },
  { tag: 'square',   name: 'Oren',  says: 'Venn was alive at shift change. I saw him at the vats with the one who wears the red triangle. Shouting, the pair of them.' },
  { tag: 'triangle', name: 'Brask', says: 'My partner sold me out the first night. The one with the yellow star. I never said a thing. Neither did Kel, mind. He’s a good one.' },
  { tag: 'diamond',  name: 'Dace',  says: 'Yes, I talked. I gave them Mira the moment they sat me down. I walked out that same day, and I’ve never looked her in the eye since.' },
  { tag: 'crescent', name: 'Mira',  says: 'I said nothing. Not one word. Dace said enough for us both.' },
  { tag: 'hexagon',  name: 'Juna',  says: 'I named Kel. I knew he’d name me too. Two years. I counted every day of them.' },
  { tag: 'cross',    name: 'Kel',   says: 'Juna gave them my name, so I gave them hers. Anyone who says I kept quiet is lying for a reason.' },
];

const LOG = [
  'CARGO UNIT 7 · LOG · SHIFT 31, END',
  'Vat three. Foreman Venn. Worker, patch: red triangle.',
  'Raised voices. A blow. Foreman Venn does not get up.',
  'Red triangle leaves by the east door. Red triangle returns with the overseers.',
  'Red triangle, to the overseers: "Ask the yellow star. She was here."',
  'Unit 7 is not asked. Unit 7 is not asked. Unit 7 is not',
];

/* --- the command seat: the dialogue after the last stage (js/finale.js) ----- */

export const HANG_BACK = 'Whoever shut this place down meant it to stay shut. If you sit there, I don’t think either of us walks out the same.';
export const SIT = 'Take the empty seat.';
export const SAT = 'You sit at the front console. Deep below you, something huge hums once, then goes quiet.';
export const STIRRING = 'Did you feel that? That was it barely stirring.';
export const WAKES = 'The thought is barely finished when the station answers it.';
export const THOUGHTS = [
  { side: 'light',   text: 'This should never wake again.',       reply: 'Sleep doesn’t keep it safe. Someone will find it. Better it’s us.' },
  { side: 'neutral', text: 'It isn’t mine to decide.',            reply: 'Nothing’s decided. It’s balanced on a point, and you’re the only weight in the room.' },
  { side: 'dark',    text: 'Imagine what I could build with it.', reply: null },
];

/* --- the dead Selkath's datapad (a hotspot in the room scene) ---------------- */

// [x] marks text the corruption has eaten; everything else is what survives.
const DATAPAD = [
  ['head', 'SELKATH SURVEY · PERSONAL LOG · ENTRY 4█'],
  ['', 'The collectors face nothing. Five rays, five nodes. The old charts say the sun is drawn in [x] stroke, never lifting the [x]. The echoes must go along it in the order they were [x]'],
  ['', 'The battery is cold. Six pods. It will not take ash, or sand, or fire. It wants only what [x]'],
  ['', 'The foundry. Their foreman, Venn, died at the vats. The overseers took the crew two by two, held each pair apart, and made every pair the same [x]. The years are scratched under the berths. Four pods. One still holds a body.'],
  ['', 'The console wants their years back. The echoes talk. One of them lies about every[x]'],
  ['lost', '██ water is low ██ the seats ██ I should not have sat ██████'],
];

/** The datapad, as the room's hotspot shows it. */
export function selkathDatapad() {
  const pad = el('div', { class: 'datapad', role: 'document' });
  for (const [kind, text] of DATAPAD) {
    const parts = text.split('[x]');
    const p = el('p', { class: kind ? `dp-${kind}` : '', style: 'margin:0 0 .6rem' });
    parts.forEach((t, i) => {
      p.append(t);
      if (i < parts.length - 1) p.append(el('span', { class: 'dp-lost' }, '░▒▓█'));
    });
    pad.append(p);
  }
  return el('div', {},
    el('p', { class: 'muted-note', style: 'margin-top:0' }, 'Most of it is gone. What is left flickers.'),
    pad);
}

/* --- hints, per stage ------------------------------------------------------ */

const HINTS = [
  [
    'The star is drawn in one stroke, without lifting the hand. The echoes go along that line in the order you found them.',
    'Start at any point and go either way, but never skip one: each echo sits one stroke on from the last.',
    'One way that works: Dantooine at the top, Tatooine lower right, Kashyyyk upper left, Manaan upper right, Korriban lower left.',
  ],
  [
    'The Dantooine consoles told you which worlds were given life and which were ended.',
    'The station feeds on life. Three pods, not six.',
    'Grassland, Oceanic and Arboreal. Nothing else.',
  ],
  [
    'The numbers under the berths: you have seen that table before, on Kashyyyk. Each pod held one pair, and what each partner did, quiet or talking, decides how many years each one got.',
    'One of them never left her pod: look at which berth she is lying in, and ask who says otherwise. The one who killed Venn lies about everyone.',
    'Green square 1, red triangle 0, white crescent 5, teal cross 2. The code is 1052.',
  ],
];

const stageOf = (saved) => Math.min(Math.max(Number(saved.done) || 0, 0), STAGES.length - 1);

export default {
  id: 'forge',
  title: 'The Station',
  hotspotLabel: 'The dead consoles',
  brief: '',   // the stage strip and each stage's card say it all; space is short here
  hints: HINTS[0],
  hintScope: (saved) => `forge-${STAGES[stageOf(saved)].id}`,
  hintsFor: (saved) => HINTS[stageOf(saved)],
  /** All three stages online: the seat dialogue is next (old four-stage saves stopped at 3 too). */
  finaleDue: (saved) => (Number(saved.done) || 0) >= STAGES.length,

  render(api) {
    const saved = api.load();
    let done = stageOf(saved);             // stages finished (0–2; 3 means the dialogue is next)
    let at = done;                         // stage on screen
    let onStar = saved.onStar || {};       // pointIndex -> itemId
    let pods = new Set(saved.pods || []);
    let entered = '';
    let picked = null;

    const root = el('div', { class: 'forge-room' });
    const strip = el('div', { class: 'forge-strip', role: 'list' });
    const panel = el('div', { class: 'forge-panel' });
    root.append(strip, panel);

    const persist = (patch) => api.save({ done, ...patch });
    const verdict = () => el('p', { class: 'verdict', 'aria-live': 'polite' }, ' ');
    const say = (v, text, ok) => { v.className = `verdict ${ok ? 'is-ok' : 'is-no'}`; v.textContent = text; };
    const card = (html) => el('div', { class: 'vellum forge-card', html });
    const button = (label, act, disabled) => {
      const b = el('button', { class: 'btn btn-primary', type: 'button', disabled: !!disabled }, label);
      b.addEventListener('click', act);
      return b;
    };

    function finishStage(i) {
      if (done !== i) return;
      done = i + 1;
      persist({});
      api.sfx.open();
      paintStrip();
      // the last stage closes the puzzle; the room scene takes it from there
      // the verdict stays up until the player moves on
      const v = root.querySelector('.verdict');
      const next = done >= STAGES.length ? () => api.finale() : () => { at = done; draw(); };
      if (v) v.after(continueButton(next)); else next();
    }

    function paintStrip() {
      strip.replaceChildren(...STAGES.map((s, i) => {
        const lit = i < done;
        const node = el('button', {
          class: `forge-sec${lit ? ' is-lit' : ''}${i === at ? ' is-here' : ''}`,
          type: 'button', role: 'listitem', disabled: i > done,
        }, el('span', {}, s.name), el('small', {}, lit ? 'online' : i === done ? 'dead · reachable' : 'dead · no power'));
        node.addEventListener('click', () => { if (i <= done && i !== at) { api.sfx.click(); at = i; draw(); } });
        return node;
      }));
    }

    /* 1 — the star */
    function drawStar() {
      const online = done > 0;
      const v = verdict();
      const board = el('div', { class: 'pentagram forge-sun-board' });
      board.innerHTML = sunSvg(online);
      POINTS.forEach((p, i) => {
        const held = onStar[i];
        const node = el('button', {
          class: `point${held ? ' filled' : ''}`, type: 'button', disabled: online,
          style: `left:${p.x}%; top:${p.y}%`,
          'aria-label': held ? `${p.label}: ${ITEMS[held].name}` : `${p.label}, empty`,
        });
        node.innerHTML = held
          ? `${ITEMS[held].icon}<span class="point-name">${worldName(held)}</span>`
          : '<span class="point-empty" aria-hidden="true"></span>';
        node.addEventListener('click', () => {
          if (held) { const next = { ...onStar }; delete next[i]; onStar = next; api.sfx.click(); }
          else if (picked) { onStar = { ...onStar, [i]: picked }; picked = null; api.sfx.place(); }
          else return;
          persist({ onStar });
          draw();
        });
        board.append(node);
      });
      const offers = el('div', { class: 'offer-row' }, ...ITEM_ORDER.map((id) => {
        const used = Object.values(onStar).includes(id);
        const b = el('button', {
          class: `offer${used ? ' used' : ''}${picked === id ? ' picked' : ''}`, type: 'button',
          disabled: used || online, 'aria-label': ITEMS[id].name, title: ITEMS[id].name,
          html: `${ITEMS[id].icon}<span class="offer-name">${worldName(id)}</span>`,
        });
        b.addEventListener('click', () => { picked = picked === id ? null : id; api.sfx.pick(); draw(); });
        return b;
      }));
      const go = button('Align the collectors', () => {
        if (Object.keys(onStar).length < 5) { say(v, 'Five echoes. Not fewer.'); return; }
        if (starIsRight(onStar)) {
          say(v, 'The whole structure turns, slowly, until it faces the sun. It starts to drink.', true);
          finishStage(0);
        } else {
          say(v, 'The collectors grind and fall back. The echoes scatter.');
          onStar = {}; persist({ onStar }); api.wrong();
          setTimeout(() => { if (v.isConnected) draw(v.textContent); }, 900);
        }
      }, online);
      if (online) say(v, 'Online. The station faces its sun.', true);
      // the star on one side, everything you do with it on the other
      return [el('div', { class: 'forge-two' }, board, el('div', { class: 'forge-two-side' },
        card('<h4>Turn the station to its sun</h4><p>“Five echoes. One star. Draw it without lifting your hand.”</p>'),
        el('p', { class: 'muted-note', style: 'text-align:center; margin:0' }, 'Pick an echo, then a node at the tip of a ray.'),
        offers, el('div', { class: 'stack', style: 'justify-content:center' }, go), v))];
    }

    /* 2 — the battery */
    function drawBattery() {
      const online = done > 1;
      const v = verdict();
      const row = el('div', { class: 'forge-pods' }, ...WORLDS.map((w) => {
        const b = el('button', { class: `forge-pod${pods.has(w) || (online && LIFE.includes(w)) ? ' is-on' : ''}`, type: 'button', disabled: online, 'aria-pressed': pods.has(w) ? 'true' : 'false' },
          el('span', { class: 'forge-pod-shape', 'aria-hidden': 'true' }), el('span', {}, w));
        b.addEventListener('click', () => {
          pods.has(w) ? pods.delete(w) : pods.add(w);
          api.sfx.pick(); persist({ pods: [...pods] }); draw();
        });
        return b;
      }));
      const go = button('Close the circuit', () => {
        if (pods.size === 3 && LIFE.every((w) => pods.has(w))) {
          say(v, 'The empty pods glow faintly, as if something were already in them.', true);
          finishStage(1);
        } else {
          say(v, 'The battery stays cold. It wants what lives.');
          pods = new Set(); persist({ pods: [] }); api.wrong();
          setTimeout(() => { if (v.isConnected) draw(v.textContent); }, 900);
        }
      }, online);
      if (online) say(v, 'Online. The pods are still empty.', true);
      return [
        card('<h4>Charge the battery</h4><p>Six empty pods, one per kind of world. “Connect what lives.”</p>'),
        row, el('div', { class: 'stack', style: 'justify-content:center' }, go), v,
      ];
    }

    /* 3 — the foundry floor. Its DOM lives across redraws, so the echoes keep wandering. */
    let floorStage = null;
    function buildFloor() {
      const v = verdict();
      const floor = el('div', { class: 'forge-floor' });
      const speech = el('div', { class: 'forge-speech is-idle', 'aria-live': 'polite' }, 'The echoes murmur to themselves. Pick one to listen to.');
      const log = el('pre', { class: 'forge-log is-gone', 'aria-live': 'polite' });
      floor.append(log);   // the droid's log plays over the floor, so it takes no room of its own
      const droid = el('button', { class: 'forge-droid', type: 'button' }, 'A cargo droid lies on its side by the vats, its log light blinking. ', el('u', {}, 'Play its log'));
      const spods = el('div', { class: 'forge-spods' });
      const slots = el('div', { class: 'forge-slots' });
      const consoleBox = el('div', { class: 'forge-console' });
      let speechTimer = null; let logTimer = null;

      const spot = () => [8 + Math.random() * 84, 14 + Math.random() * 44];
      const quiet = () => { floor.querySelectorAll('.forge-ghost').forEach((n) => n.classList.remove('is-front')); floor.classList.remove('is-focus'); };
      for (const e of ECHOES) {
        const g = el('button', { class: 'forge-ghost', type: 'button', 'aria-label': `An echo with a ${SIGILS[e.tag].label} patch`, html: `<span class="forge-ghost-body"></span>${sigil(e.tag, 'forge-sigil forge-ghost-tag')}` });
        const [x, y] = spot(); g.style.left = `${x}%`; g.style.top = `${y}%`;
        g.addEventListener('click', () => {
          if (done > 2) return;
          clearTimeout(speechTimer); quiet(); api.sfx.pick();
          g.classList.add('is-front'); floor.classList.add('is-focus');
          speech.className = 'forge-speech';
          speech.innerHTML = `${sigil(e.tag)} “${e.name}. ${e.says}”`;
          speechTimer = setTimeout(() => { speech.classList.add('is-gone'); quiet(); }, readMs(e.says, 3000));
        });
        floor.append(g);
      }
      const wander = setInterval(() => {
        if (!floor.isConnected) { if (!root.isConnected) clearInterval(wander); return; }
        floor.querySelectorAll('.forge-ghost:not(.is-front)').forEach((g) => {
          if (Math.random() < 0.3) return;
          const [x, y] = spot(); g.style.left = `${x}%`; g.style.top = `${y}%`;
        });
      }, 2500);

      droid.addEventListener('click', () => {
        clearTimeout(logTimer); api.sfx.tick();
        log.textContent = LOG.join('\n'); log.classList.remove('is-gone');
        logTimer = setTimeout(() => log.classList.add('is-gone'), readMs(LOG.join(' '), 9000));
      });

      const type = (k) => {
        if (done > 2) return;
        slots.classList.remove('shake');
        if (k === 'C') entered = '';
        else if (k === '↵') {
          if (entered.length < 4) { say(v, 'Four workers. Four records.'); return; }
          if (entered === CODE) {
            say(v, 'The console takes it. The echoes are drawn back into their berths, and the gauge climbs. The foundries wake.', true);
            finishStage(2); paint(); return;
          }
          void slots.offsetWidth; slots.classList.add('shake', 'is-bad');
          say(v, 'RECORDS DO NOT MATCH. The echoes go on wandering.');
          api.wrong();
          entered = ''; setTimeout(paint, 600); return;
        } else if (entered.length < 4) entered += k;
        paint();
      };
      const pad = el('div', { class: 'holo-pad forge-keys' },
        ...['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '↵'].map((k) => {
          const b = el('button', { class: `holo-key${k === '↵' ? ' is-enter' : ''}`, type: 'button',
            'aria-label': k === '↵' ? 'Enter' : k === 'C' ? 'Clear' : k }, k);
          b.addEventListener('click', () => { api.sfx.pick(); type(k); });
          return b;
        }));
      const onKey = (e) => {
        if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
        if (!pad.isConnected || done > 2 || e.ctrlKey || e.metaKey || e.altKey) return;
        if (/^[0-9]$/.test(e.key)) type(e.key);
        else if (e.key === 'Enter') type('↵');
        else if (e.key === 'Backspace') { entered = entered.slice(0, -1); paint(); }
        else return;
        e.preventDefault();
      };
      document.addEventListener('keydown', onKey);

      function paint() {
        const on = done > 2;
        slots.classList.remove('is-bad');
        spods.innerHTML = SPODS.map((yrs, pi) => `<div class="forge-spod">${yrs.map((y, side) => (pi === 1 && side === 0)
          ? `<div class="forge-berth is-body${on ? ' is-lit' : ''}" title="A body, long dead. Its patch is a yellow star."><span class="forge-bones" aria-label="a body with a yellow star patch">${bones()}${sigil('star')}</span><b>${y}</b></div>`
          : `<div class="forge-berth${on ? ' is-lit' : ''}"><b>${y}</b></div>`).join('')}</div>`).join('');
        slots.innerHTML = ASK.map((id, i) =>
          `<div class="forge-slot">${sigil(id)}<div class="forge-digit${i === entered.length && !on ? ' is-next' : ''}">${on ? CODE[i] : entered[i] || ''}</div></div>`).join('');
        floor.classList.toggle('is-still', on);
        // once the code is in, the console shows it lit; the prompt and keypad step aside for the verdict
        consoleBox.classList.toggle('is-done', on);
        pad.querySelectorAll('button').forEach((b) => { b.disabled = on; });
      }
      paint();

      const node = el('div', { class: 'forge-settler' },
        el('div', { class: 'forge-settler-main' },
          card('<h4>Wake the foundries</h4><p>Seven echoes of the foundry crew, each with a work patch. Their foreman, <b>Ardo Venn</b>, died by the vats; the crew were held in pairs. One berth still holds a worker, a yellow star on her chest.</p>'),
          el('p', { class: 'forge-label' }, 'The foundry floor (click an echo to listen)'),
          floor, speech, droid),
        el('div', { class: 'forge-settler-side' },
          el('p', { class: 'forge-label' }, 'The pods'), spods,
          (consoleBox.append(
            el('p', { class: 'forge-label' }, 'Start-up console'),
            el('p', { class: 'forge-console-say' }, '“BERTH RECORDS LOST. Re-enter the years each worker was held.”'),
            slots, pad), consoleBox),
          v));
      if (done > 2) say(v, 'Online. The berths are full again.', true);
      return node;
    }
    function drawFloor() {
      if (!floorStage) floorStage = buildFloor();
      return [floorStage];
    }

    function draw(note, ok = false) {
      paintStrip();
      const parts = [drawStar, drawBattery, drawFloor][at]();
      panel.replaceChildren(...parts);
      if (note) {
        const v = panel.querySelector(':scope > .verdict') || panel.querySelector('.verdict');
        if (v) say(v, note, ok);
      }
    }

    draw();
    return root;
  },
};

/** A small heap of bones for the body in the berth. */
function bones() {
  return `<svg class="forge-skull" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3c-4.6 0-7.5 3-7.5 7 0 2.4 1.1 3.9 2.5 4.8V18h10v-3.2c1.4-.9 2.5-2.4 2.5-4.8 0-4-2.9-7-7.5-7Z" fill="#cfc6b0"/>
    <circle cx="9" cy="11" r="1.9" fill="#1c1b18"/><circle cx="15" cy="11" r="1.9" fill="#1c1b18"/>
    <path d="M10 18v2M12 18v2M14 18v2" stroke="#1c1b18" stroke-width="1"/>
  </svg>`;
}
