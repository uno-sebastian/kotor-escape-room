/**
 * Room 1 — Dantooine, the ancient ruins.
 *
 * Two consoles, in either order. The left one asks which worlds the ruin's makers
 * brought life to; the right one asks which they brought death to. A correct
 * console closes and lights the floor channel under it. Both lit solves the
 * room. Any wrong answer resets BOTH consoles.
 *
 * Only the world names show by default; the first hint reveals the pictures.
 * Each console's screen ends in a short numbered list of choices, one of
 * which is to kick it. Kicking does nothing but hurt.
 */

import { el } from '../ui.js';
import { ruinConsole } from '../art/ruins.js';

export const CONSOLES = [
  {
    side: 'left', fate: 'life', label: 'Left console',
    lines: [
      'We went out to the worlds and judged them. Where water runs and green things grow, we brought life.',
      'Visitor: choose the worlds we gave life.',
    ],
  },
  {
    side: 'right', fate: 'death', label: 'Right console',
    lines: [
      'We went out to the worlds and judged them. Where the ground is ash, sand or bare stone, we brought an ending.',
      'Visitor: choose the worlds we ended.',
    ],
  },
];

export const WORLDS = [
  { id: 'grassland', name: 'Grassland world', note: 'Rolling plains, slow rivers, mild seasons.', fate: 'life',
    art: { sea: '#2f5e7a', land: '#7a9a4a', cap: '#d8e6c0', pattern: 'plains' } },
  { id: 'barren', name: 'Barren world', note: 'Bare grey stone. No air worth breathing.', fate: 'death',
    art: { sea: '#55524c', land: '#7a766d', cap: '#8f8a80', pattern: 'craters' } },
  { id: 'oceanic', name: 'Oceanic world', note: 'One unbroken sea, warm and teeming.', fate: 'life',
    art: { sea: '#1f5f8a', land: '#2a7aa0', cap: '#cfe6f0', pattern: 'waves' } },
  { id: 'desert', name: 'Desert world', note: 'Dunes from pole to pole under a hard sun.', fate: 'death',
    art: { sea: '#b08a4a', land: '#d2ad68', cap: '#e8d3a0', pattern: 'dunes' } },
  { id: 'arboreal', name: 'Arboreal world', note: 'A forest canopy over every continent.', fate: 'life',
    art: { sea: '#244a5e', land: '#2f6a34', cap: '#bcd8a8', pattern: 'canopy' } },
  { id: 'volcanic', name: 'Volcanic world', note: 'Ash skies and rivers of fire.', fate: 'death',
    art: { sea: '#2a1c1a', land: '#4a2a22', cap: '#e0602a', pattern: 'lava' } },
];

/** The ids a console wants, sorted. */
const answerFor = (fate) => WORLDS.filter((w) => w.fate === fate).map((w) => w.id).sort();

/* --- art ------------------------------------------------------------------ */

/* the console as it stands in the chamber, with its floor channel under it */
const consoleSvg = ({ lit, mirror }) => `
  <svg viewBox="-64 -150 128 166" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="-54" y="4" width="108" height="10" rx="2" fill="#24221f"/>
    <rect x="-44" y="7" width="88" height="4" rx="2" fill="${lit ? '#5fd6c4' : '#151412'}"/>
    ${lit ? '<rect x="-50" y="5" width="100" height="8" rx="4" fill="#5fd6c4" opacity=".22"/>' : ''}
    <ellipse cx="0" cy="2" rx="22" ry="4" fill="#0a0908" opacity=".7"/>
    ${ruinConsole({ screen: lit ? 'off' : 'on', mirror })}
  </svg>`;

const PATTERNS = {
  plains: '<path d="M-20 4 Q-8 -2 4 4 T26 4" stroke="#5f7d38" stroke-width="3" fill="none"/><path d="M-22 -10 Q-4 -16 14 -10" stroke="#5f7d38" stroke-width="2.5" fill="none"/>',
  craters: '<circle cx="-8" cy="-6" r="5" fill="#5e5a52"/><circle cx="10" cy="8" r="7" fill="#5e5a52"/><circle cx="12" cy="-12" r="3" fill="#5e5a52"/>',
  waves: '<path d="M-24 -6 q6 -4 12 0 t12 0 t12 0 t12 0" stroke="#8ec4dc" stroke-width="1.6" fill="none"/><path d="M-24 8 q6 -4 12 0 t12 0 t12 0 t12 0" stroke="#8ec4dc" stroke-width="1.6" fill="none"/>',
  dunes: '<path d="M-26 0 Q-14 -10 -2 0 T22 0" stroke="#a8823e" stroke-width="2.5" fill="none"/><path d="M-20 12 Q-8 4 4 12 T28 12" stroke="#a8823e" stroke-width="2" fill="none"/>',
  canopy: '<circle cx="-10" cy="-4" r="7" fill="#24562a"/><circle cx="4" cy="-10" r="6" fill="#24562a"/><circle cx="8" cy="6" r="8" fill="#24562a"/><circle cx="-6" cy="12" r="5" fill="#24562a"/>',
  lava: '<path d="M-20 -8 L-6 -2 L2 -12 L14 0 L22 -4" stroke="#e0602a" stroke-width="2.4" fill="none"/><path d="M-16 10 L0 6 L10 14" stroke="#e0602a" stroke-width="2" fill="none"/>',
};

const worldSvg = (w) => `
  <svg viewBox="-34 -34 68 68" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle r="32" fill="${w.art.sea}" opacity=".18"/>
    <clipPath id="clip-${w.id}"><circle r="27"/></clipPath>
    <g clip-path="url(#clip-${w.id})">
      <circle r="27" fill="${w.art.sea}"/>
      <path d="M-27 -4 Q-14 -18 0 -10 T27 -6 V27 H-27 Z" fill="${w.art.land}"/>
      ${PATTERNS[w.art.pattern]}
      <ellipse cx="0" cy="-26" rx="16" ry="5" fill="${w.art.cap}" opacity=".7"/>
    </g>
    <circle r="27" fill="none" stroke="#5fd6c4" stroke-width="1" opacity=".55"/>
  </svg>`;

/* --- module --------------------------------------------------------------- */

export default {
  id: 'dantooine',
  title: 'The Ancient Ruins',
  hotspotLabel: 'Examine the consoles',
  brief: 'A sealed chamber under the Dantooine ruins. Two consoles face each other across the floor, and the channels cut into the stone between them are dark.',
  hints: [
    'The names are hard enough on their own. Open a console again: it will show you the worlds themselves now.',
    'Each console wants only its half of the judgement. Life where water runs and things grow; death where there is ash, sand or bare stone. One wrong answer on either console resets both.',
    'Left console, life: grassland, oceanic, arboreal. Right console, death: barren, desert, volcanic.',
  ],

  render(api) {
    const saved = api.load();
    let done = { life: false, death: false, ...(saved.done || {}) };
    let open = CONSOLES.some((c) => c.fate === saved.open) ? saved.open : null;
    let picks = Array.isArray(saved.picks) ? [...saved.picks] : [];
    const showArt = (api.hintsTaken?.() || 0) >= 1;

    const root = el('div', { class: 'puzzle-grid ruins' });
    const verdict = el('p', { class: 'verdict' }, ' ');
    const stageHost = el('div');
    const after = el('div');

    const persist = () => api.save({ done, open, picks });
    const say = (ok, message) => {
      verdict.className = `verdict ${ok ? 'is-ok' : 'is-no'}`;
      verdict.textContent = message;
    };

    const fail = () => {
      done = { life: false, death: false };
      open = null;
      picks = [];
      persist();
      say(false, 'Error. The screen flares red and both consoles shut down. The channels in the floor drain dark. You will have to start again on both.');
      root.classList.add('shake');
      setTimeout(() => root.classList.remove('shake'), 450);
      api.wrong();
      draw();
    };

    let solving = false;
    const finishIfDone = () => {
      if (!done.life || !done.death || solving) return;
      solving = true;
      const blaze = 'Both channels blaze. Light runs out across the floor and meets in the middle, and the whole chamber hums.';
      say(true, blaze);
      after.replaceChildren(api.won());
    };

    function drawChamber() {
      const row = el('div', { class: 'console-pair' });
      CONSOLES.forEach((c, i) => {
        const lit = done[c.fate];
        const btn = el('button', {
          class: `console${lit ? ' is-done' : ''}`,
          type: 'button',
          disabled: lit,
          'data-side': c.side,
          'aria-label': `${c.label}${lit ? ', done' : ''}`,
          html: `${consoleSvg({ lit, mirror: c.side === 'right' })}<span class="console-label">${c.label}${lit ? ' · closed' : ''}</span>`,
        });
        btn.addEventListener('click', () => {
          api.sfx.click();
          open = c.fate;
          picks = [];
          persist();
          say(true, ' ');
          draw();
        });
        if (i === 1) row.append(el('div', { class: `floor-seam${done.life && done.death ? ' is-lit' : ''}` }));
        row.append(btn);
      });

      stageHost.replaceChildren(
        el('p', { class: 'muted-note' }, done.life || done.death
          ? 'One channel is lit. Now the other console.'
          : 'Two consoles, either order. Choose one to wake.'),
        row,
      );
      finishIfDone();
    }

    function drawConsole() {
      const c = CONSOLES.find((x) => x.fate === open);

      // the console's own replies show in its text box, under the inscription
      const reply = el('p', { class: 'term-reply', 'aria-live': 'polite' });
      const answerBack = (text) => { reply.textContent = text; };

      const textBox = el('div', { class: 'term-text' },
        el('div', { class: 'term-head' }, `${c.label.toUpperCase()} — TRANSLATED`),
        ...c.lines.map((l) => el('p', {}, l)),
        reply);

      const grid = el('div', { class: `world-grid${showArt ? '' : ' names-only'}` });
      for (const w of WORLDS) {
        const on = picks.includes(w.id);
        const card = el('button', {
          class: `world-card world-pick${on ? ` is-on is-${c.fate}` : ''}`,
          type: 'button',
          'data-world': w.id,
          'aria-pressed': String(on),
        },
        showArt ? el('div', { class: 'world-art', html: worldSvg(w) }) : null,
        el('div', { class: 'world-name' }, w.name),
        showArt ? el('div', { class: 'world-note' }, w.note) : null);
        card.addEventListener('click', () => {
          const was = picks.includes(w.id);
          picks = was ? picks.filter((id) => id !== w.id) : [...picks, w.id];
          persist();
          api.sfx.pick();
          card.classList.toggle('is-on', !was);
          card.classList.toggle(`is-${c.fate}`, !was);
          card.setAttribute('aria-pressed', String(!was));
        });
        grid.append(card);
      }

      const enterSelection = () => {
        if (!picks.length) {
          answerBack('The console waits. Choose at least one world.');
          return;
        }
        const want = answerFor(c.fate);
        const got = [...picks].sort();
        if (got.length === want.length && got.every((id, i) => id === want[i])) {
          done = { ...done, [c.fate]: true };
          open = null;
          picks = [];
          persist();
          api.sfx.place();
          say(true, 'Accepted. The screen dims and shuts, and the channel beneath the console fills with light.');
          draw();
        } else {
          fail();
        }
      };

      const kick = () => {
        api.sfx.thud?.();
        answerBack('You kick the computer. Your foot hurts.');
        frame.classList.remove('kicked');
        void frame.offsetWidth; // restart the jolt if kicked again
        frame.classList.add('kicked');
      };

      const stepBack = () => {
        open = null;
        picks = [];
        persist();
        say(true, ' ');
        draw();
      };

      const options = [
        ['Enter the chosen worlds.', enterSelection],
        ['Kick the computer.', kick],
        ['Step back.', stepBack],
      ];
      const choices = el('ol', { class: 'term-choices' },
        ...options.map(([label, act]) => {
          const b = el('button', { class: 'term-choice', type: 'button' }, label);
          b.addEventListener('click', act);
          return el('li', {}, b);
        }));

      const frame = el('div', { class: 'terminal' },
        el('div', { class: 'term-vents', 'aria-hidden': 'true' }),
        el('div', { class: 'term-screen' }, textBox, grid, choices));

      stageHost.replaceChildren(frame);

      // the number keys pick the numbered choices, as long as this screen is up
      const onKey = (e) => {
        if (!frame.isConnected) { document.removeEventListener('keydown', onKey); return; }
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
        const n = Number(e.key);
        if (!Number.isInteger(n) || n < 1 || n > options.length) return;
        e.preventDefault();
        api.sfx.click?.();
        options[n - 1][1]();
      };
      document.addEventListener('keydown', onKey);
    }

    function draw() {
      if (open && !done[open]) drawConsole(); else drawChamber();
    }

    draw();
    root.append(stageHost, verdict, after);
    return root;
  },
};
