/**
 * Room 4 — Manaan, the rift.
 *
 * Revan's submersible goes down into the rift to dock at a Rakatan ruin.
 * The currents don't let go: pick a direction and the sub drifts until rock
 * or the edge of the map stops it. The dock can't stop you by itself; you
 * have to arrive from a side where something stops you on it.
 *
 * A firaxan sharks' nest sits across the short line. Drifting into it sends
 * you back to where that move began. The sub's stun pulse stays hidden until
 * the first hint names it: it scatters the sharks, and also knocks out the
 * two Selkath survey beacons, which blink as they ping the rift to map its
 * currents. One sits right of the start, so the first move Right bumps into
 * it; players see it blinking and then see it go dark. Both routes solve the room; which one you took
 * changes the last line. Nothing here is a failure.
 *
 *   short line, with the pulse:  U R U          (3 moves)
 *   long way round, no pulse:    R U R D R D L U (8 moves)
 */

import { el, readMs } from '../ui.js';
import { subGlyph, sharkFin, beaconGlyph } from '../art/manaan.js';

// # rock · B beacon (solid) · N nest · D dock · S start
export const MAP = [
  '...##.#...',
  '.......#.#',
  '..##...D..',
  '......B...',
  '#.....NN.#',
  '#.........',
  '........#.',
  'S....B....',
];
const W = 10;
const H = 8;
const DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
const ANGLE = { U: 0, R: 90, D: 180, L: 270 };
const find = (ch) => { const y = MAP.findIndex((r) => r.includes(ch)); return [MAP[y].indexOf(ch), y]; };
const START = find('S');
const DOCK = find('D');
const STEP_MS = 75;

/** Where one move ends: `{ path, end, nest, overDock }`. Pure, so the tests can use it too. */
export function drift(from, d, pulsed) {
  const [dx, dy] = DIRS[d];
  const solid = (x, y) => x < 0 || y < 0 || x >= W || y >= H || '#B'.includes(MAP[y][x]);
  const path = [];
  let [x, y] = from;
  let overDock = false;
  while (!solid(x + dx, y + dy)) {
    x += dx; y += dy;
    path.push([x, y]);
    if (!pulsed && MAP[y][x] === 'N') return { path, end: from, nest: true, overDock };
    if (x === DOCK[0] && y === DOCK[1]) overDock = true;
  }
  return { path, end: [x, y], nest: false, overDock };
}

export default {
  id: 'manaan',
  title: 'The Rift',
  hotspotLabel: 'Take the submersible down',
  brief: 'The rift drops away under the sub. Somewhere below is a sunken ruin with an old dock. The currents down here grab hold and don’t let go. Selkath survey beacons blink on the rift floor, pinging the water to chart those currents.',
  hints: [
    'Your sub carries a stun pulse, and it is armed now. It will scatter the sharks, but it is loud. Or leave them alone and find the long way round. Either way: the dock can’t stop you on its own. Something right behind it has to.',
    'Work backwards from the dock: you can only arrive moving up, with the rock above it to stop you. The firaxan nest blocks the short way to that column. Clear it with the pulse, or go around.',
    'Short line: fire the pulse, then up, right, up. Or leave the sharks alone and go the long way: right, up, right, down, right, down, left, up.',
  ],

  render(api) {
    const saved = api.load();
    let pos = Array.isArray(saved.pos) ? saved.pos : [...START];
    let moves = saved.moves || 0;
    let pulsed = !!saved.pulsed;
    const armed = pulsed || (api.hintsTaken?.() || 0) >= 1;   // the first hint names the pulse
    let facing = saved.facing || 'U';
    let busy = false;
    let done = false;

    const root = el('div', { class: 'puzzle-grid sea-room' });
    const sea = el('div', { class: 'sea-grid', role: 'img', 'aria-label': 'Map of the rift floor' });
    const sub = el('div', { class: 'sea-sub', html: subGlyph() });
    const count = el('output', { class: 'sea-moves' }, String(moves));
    const log = el('p', { class: 'sea-log', 'aria-live': 'polite' }, 'Reach the dock. You have to stop on it.');
    const pulseBtn = el('button', { class: 'btn', type: 'button' }, 'Fire stun pulse');
    const resetBtn = el('button', { class: 'btn', type: 'button' }, 'Start again');

    const persist = () => api.save({ pos, moves, pulsed, facing });
    const say = (t) => { log.textContent = t; };
    // a live beacon just ahead stopped the sub
    const atBeacon = ([x, y], d) => {
      const [dx, dy] = DIRS[d];
      return !pulsed && MAP[y + dy]?.[x + dx] === 'B';
    };
    const BUMP = 'You bump a Selkath survey beacon. It keeps blinking, pinging the currents.';

    function drawCells() {
      sea.replaceChildren(...MAP.flatMap((row, y) => [...row].map((ch, x) => {
        const kind = { '#': 'rock', B: 'beacon', N: pulsed ? '' : 'nest', D: 'dock' }[ch] || '';
        const html = kind === 'beacon' ? beaconGlyph({ on: !pulsed }) : kind === 'nest' ? sharkFin() : kind === 'dock' ? '<span>DOCK</span>' : '';
        return el('div', { class: `sea-cell ${kind ? 'is-' + kind : ''}`, 'data-x': x, 'data-y': y, html });
      })), sub);
    }

    function placeSub(x, y) {
      sub.style.left = `${(x / W) * 100}%`;
      sub.style.top = `${(y / H) * 100}%`;
      sub.style.setProperty('--turn', `${ANGLE[facing]}deg`);
    }

    function move(d) {
      if (busy || done) return;
      const result = drift(pos, d, pulsed);
      facing = d;
      if (!result.path.length) { placeSub(...pos); say(atBeacon(pos, d) ? BUMP : 'Rock. The sub won’t go that way.'); return; }
      busy = true;
      moves += 1;
      count.textContent = String(moves);
      api.sfx.click();
      const from = pos;
      let i = 0;
      const tick = setInterval(() => {
        if (!sub.isConnected) { clearInterval(tick); return; }
        placeSub(...result.path[i]);
        i += 1;
        if (i < result.path.length) return;
        clearInterval(tick);
        if (result.nest) {
          api.wrong();
          sub.classList.add('is-hit');
          say('Firaxan sharks boil out of the nest and drive you back.');
          setTimeout(() => { sub.classList.remove('is-hit'); placeSub(...from); busy = false; persist(); }, 450);
          return;
        }
        pos = result.end;
        busy = false;
        persist();
        if (pos[0] === DOCK[0] && pos[1] === DOCK[1]) dock();
        else say(result.overDock ? 'You drift straight over the dock. Nothing there to stop you.' : atBeacon(pos, d) ? BUMP : 'The current lets go.');
      }, STEP_MS);
    }

    function dock() {
      done = true;
      api.sfx.place();
      root.classList.add('is-docked');
      pulseBtn.disabled = true;
      resetBtn.disabled = true;
      say(`Docked in ${moves} moves. The clamps take hold.`);
      log.after(el('p', { class: 'sea-after' }, pulsed
        ? 'Survey beacons offline. The Selkath will want to know why.'
        : 'The sharks never knew you were there.'));
      setTimeout(() => api.solve(), readMs(`${log.textContent} ${root.querySelector('.sea-after')?.textContent || ''}`, 2400));
    }

    pulseBtn.addEventListener('click', () => {
      if (pulsed || busy || done) return;
      pulsed = true;
      pulseBtn.disabled = true;
      api.sfx.pick();
      sea.classList.remove('is-pulse'); void sea.offsetWidth; sea.classList.add('is-pulse');
      drawCells(); placeSub(...pos);
      persist();
      say('The pulse rolls out. The sharks scatter. Two Selkath survey beacons flicker and go dark.');
    });

    resetBtn.addEventListener('click', () => {
      if (busy || done) return;
      api.sfx.click();
      // the pulse can't be taken back: the beacons stay dark
      pos = [...START]; moves = 0; facing = 'U';
      count.textContent = '0';
      placeSub(...pos);
      persist();
      say(pulsed ? 'Back to the top of the rift. The beacons are still dark.' : 'Back to the top of the rift.');
    });

    const arrows = el('div', { class: 'sea-arrows' },
      ...[['U', '↑', 'Up'], ['L', '←', 'Left'], ['D', '↓', 'Down'], ['R', '→', 'Right']].map(([d, k, label]) => {
        const b = el('button', { class: `sea-arrow is-${d}`, type: 'button', 'aria-label': label, 'data-d': d }, k);
        b.addEventListener('click', () => move(d));
        return b;
      }));

    const onKey = (e) => {
      if (!sea.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const d = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R', w: 'U', s: 'D', a: 'L', d: 'R' }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!d) return;
      e.preventDefault();
      move(d);
    };
    document.addEventListener('keydown', onKey);

    drawCells();
    placeSub(...pos);
    if (pulsed) pulseBtn.disabled = true;

    root.append(el('div', { class: 'sea-layout' },
      sea,
      el('div', { class: 'sea-side' },
        el('p', { class: 'sea-label' }, 'Moves'), count,
        arrows,
        el('p', { class: 'muted-note' }, 'Arrow keys or WASD work too.'),
        el('div', { class: 'stack' }, armed ? pulseBtn : null, resetBtn),
        log)));
    return root;
  },
};
