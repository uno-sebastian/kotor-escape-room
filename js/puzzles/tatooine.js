/**
 * Room 2 — Tatooine, the pillar chamber under the Dune Sea.
 *
 * A river-crossing puzzle. You lead the tech, the baby krayt dragon and the
 * bantha cub out through a tunnel that takes you and one other per trip.
 * Anyone left without you acts on whoever they are waiting for:
 *   tech + hatchling → she nets it and the mines go off
 *   hatchling + cub  → the cub is lunch
 *   all three        → both at once
 * Tech + cub is safe. After every trip the side you just left is checked; a
 * failing group resets everyone inside. All three outside solves the room.
 */

import { el } from '../ui.js';
import { FIGURES } from '../art/tatooine.js';

export const CREW = [
  { id: 'tech', name: 'The Czerka tech' },
  { id: 'krayt', name: 'The hatchling' },
  { id: 'cub', name: 'The bantha cub' },
];

export const FAILS = {
  all: 'The hatchling goes for the cub, the tech’s net goes for the hatchling, and the mines go for everyone. Start again.',
  'tech+krayt': 'A net snaps out, a very small, very angry roar answers it, and something in the tunnel wall clicks. The mines go off. When the dust clears, the way out is gone. Start again.',
  'krayt+cub': 'You come back to a lot of dust, one very full hatchling and no cub. Start again.',
};

/** What happens to a group left without you: a FAILS key, or null if they are safe. */
export function verdictFor(group) {
  const has = (id) => group.includes(id);
  if (has('tech') && has('krayt') && has('cub')) return 'all';
  if (has('tech') && has('krayt')) return 'tech+krayt';
  if (has('krayt') && has('cub')) return 'krayt+cub';
  return null;
}

const START = () => ({ tech: 'in', krayt: 'in', cub: 'in' });
const SIDES = [
  { id: 'in', label: 'Inside' },
  { id: 'out', label: 'Outside' },
];

const figureSvg = (id) => `
  <svg viewBox="-70 -110 140 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="0" cy="1" rx="34" ry="4" fill="#000" opacity=".25"/>
    ${FIGURES[id]()}
  </svg>`;

export default {
  id: 'tatooine',
  title: 'Out Before the Roof Comes Down',
  hotspotLabel: 'The tunnel',
  brief: 'One safe path through the rockfall, past the Czerka mines, and only you can read it. It holds for you and one other, then the dust starts falling again. Get everyone out to the sand.',
  hints: [
    'The trouble always comes down to one of them. Which one can’t be left with either of the others?',
    'The hatchling has to make the first trip out, and the last. And nobody said every trip has to end outside.',
    'Hatchling out. Back alone. Tech out. Hatchling back in. Cub out. Back alone. Hatchling out.',
  ],

  render(api) {
    const saved = api.load();
    let where = { ...START(), ...(saved.where || {}) };
    let you = saved.you === 'out' ? 'out' : 'in';
    let trips = Number.isInteger(saved.trips) ? saved.trips : 0;
    let seen = { back: false, cub: false, ...(saved.seen || {}) };
    let passenger = null;

    const root = el('div', { class: 'puzzle-grid dune' });
    const verdict = el('p', { class: 'verdict' }, ' ');
    let onward = null;   // the Continue button, once everyone is out
    const board = el('div');

    const persist = () => api.save({ where, you, trips, seen });
    const say = (ok, message) => {
      verdict.className = `verdict ${ok ? 'is-ok' : 'is-no'}`;
      verdict.textContent = message;
    };

    const rules = el('ul', { class: 'dune-rules' },
      el('li', {}, 'The tunnel takes you and one other at a time.'),
      el('li', {}, 'Leave the tech alone with the hatchling, and she’ll net it. The mines won’t like that.'),
      el('li', {}, 'Leave the hatchling alone with the cub, and the cub is lunch.'),
      el('li', {}, 'The tech won’t touch the cub. Its bleating would bring the Sand People.'));

    let solving = false;

    function travel() {
      if (solving) return;
      const from = you;
      const to = from === 'in' ? 'out' : 'in';
      const rider = passenger;
      if (rider) where = { ...where, [rider]: to };
      you = to;
      trips += 1;
      passenger = null;
      api.sfx.place();

      const left = CREW.map((c) => c.id).filter((id) => where[id] === from);
      const bad = verdictFor(left);
      if (bad) {
        where = START();
        you = 'in';
        trips = 0;
        persist();
        say(false, FAILS[bad]);
        root.classList.add('shake');
        setTimeout(() => root.classList.remove('shake'), 450);
        api.wrong();
        draw();
        return;
      }

      const notes = [];
      if (rider === 'krayt' && to === 'in' && !seen.back && where.tech === 'out') {
        seen = { ...seen, back: true };
        notes.push('The tech, from outside: “You’re taking it back in there?”');
      }
      if (left.length === 1 && left[0] === 'cub' && !seen.cub) {
        seen = { ...seen, cub: true };
        notes.push('The cub plants its feet and bleats for its herd. The tech flinches at the sound.');
      }
      persist();

      if (CREW.every((c) => where[c.id] === 'out')) {
        solving = true;
        const out = 'The last of you scrambles out onto the sand, and the chamber roars shut behind you.';
        say(true, out);
        onward = api.won();   // takes the tunnel button's place
        draw();
        // the mines then go off in the scene's tunnel (rooms.js blastOnSolve)
        return;
      }
      say(true, notes.join(' ') || ' ');
      draw();
    }

    function drawSide(side) {
      const mine = you === side.id;
      const crew = CREW.filter((c) => where[c.id] === side.id);
      const figs = crew.map((c) => {
        const picked = passenger === c.id;
        const btn = el('button', {
          class: `dune-fig${picked ? ' is-picked' : ''}`,
          type: 'button',
          'data-who': c.id,
          disabled: !mine || solving,
          'aria-pressed': String(picked),
          'aria-label': `${c.name}${picked ? ', coming with you' : ''}`,
          html: `${figureSvg(c.id)}<span class="dune-name">${c.name.replace(/^The /, '')}</span>`,
        });
        btn.addEventListener('click', () => {
          passenger = passenger === c.id ? null : c.id;
          api.sfx.pick();
          draw();
        });
        return btn;
      });
      if (mine) {
        figs.unshift(el('div', { class: 'dune-fig is-you', 'data-who': 'you',
          html: `${figureSvg('you')}<span class="dune-name">You</span>` }));
      }
      return el('section', { class: `dune-side is-${side.id}${mine ? ' is-here' : ''}`, 'data-side': side.id },
        el('h5', {}, side.label),
        el('div', { class: 'dune-figs' }, ...(figs.length ? figs : [el('p', { class: 'dune-empty' }, 'Nobody.')])));
    }

    function draw() {
      const rider = CREW.find((c) => c.id === passenger);
      const go = onward || el('button', { class: 'btn btn-primary dune-go', type: 'button', onClick: travel },
        'Go through the tunnel');
      const tunnel = el('div', { class: `dune-tunnel to-${you === 'in' ? 'out' : 'in'}` },
        el('div', { class: 'dune-bore', 'aria-hidden': 'true' }),
        el('p', { class: 'dune-plan' }, rider ? `You and ${rider.name.replace(/^The /, 'the ')}` : 'You, alone'),
        go,
        el('p', { class: 'dune-trips' }, `Trips: ${trips}`));

      board.replaceChildren(
        el('p', { class: 'muted-note' }, 'Click someone on your side to take them with you. Click again to leave them.'),
        el('div', { class: 'dune-sides' }, drawSide(SIDES[0]), tunnel, drawSide(SIDES[1])),
      );
    }

    draw();
    root.append(rules, board, verdict);
    return root;
  },
};
