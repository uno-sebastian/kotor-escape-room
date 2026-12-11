/**
 * Room 1 — Dantooine, the ancient ruins.
 *
 * Stage 1: five consoles, three survey datapads. Each datapad rules some
 * consoles out; only all three together leave one standing (console 2).
 *   - only consoles over a live floor conduit respond  -> 2, 3, 5
 *   - the cracked screen gave a shock                   -> not 3
 *   - the droid guards the one farthest from the door   -> not 5
 *
 * Stage 2: the live console asks which worlds the builders would bring life
 * to and which death. Its inscription gives the rule: water and growing
 * things live; ash, sand and bare stone die.
 *
 * A wrong answer at either stage sends the player back to the start of stage 1.
 */

import { el } from '../ui.js';

export const LIVE_CONSOLE = 2;

/* consoles: index 1..5, left (door side) to right */
const CONSOLES = [
  { n: 1, conduit: false, cracked: false },
  { n: 2, conduit: true, cracked: false },
  { n: 3, conduit: true, cracked: true },
  { n: 4, conduit: false, cracked: false },
  { n: 5, conduit: true, cracked: false },
];

const DATAPADS = [
  {
    head: 'SURVEY LOG 14',
    body: 'Whatever powers this chamber runs through channels in the floor. Only the consoles that sit over a lit channel respond at all. The rest are just stone.',
  },
  {
    head: 'SURVEY LOG 16',
    body: 'Tried the console with the cracked screen. It answered with a warning tone and a jolt that numbed my arm to the elbow. Not that one.',
  },
  {
    head: 'SURVEY LOG 19',
    body: 'The droid paces circles round the console farthest from the door, day and night. I watched it for hours before I understood: it is guarding a dead one. A decoy.',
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

/* --- art ------------------------------------------------------------------ */

const consoleSvg = (c) => `
  <svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="108" width="76" height="10" rx="2" fill="#24221f"/>
    <rect x="10" y="111" width="60" height="4" rx="2" fill="${c.conduit ? '#5fd6c4' : '#151412'}"/>
    ${c.conduit ? '<rect x="6" y="109" width="68" height="8" rx="4" fill="#5fd6c4" opacity=".22"/>' : ''}
    <path d="M22 108 L26 56 H54 L58 108 Z" fill="#6d665c" stroke="#3b3731" stroke-width="1.5"/>
    <path d="M30 64 H50 M29 78 H51 M28 92 H52" stroke="#4d4840" stroke-width="1.2"/>
    <path d="M12 56 L18 18 H62 L68 56 Z" fill="#5b554c" stroke="#3b3731" stroke-width="1.5"/>
    <path d="M21 50 L25 24 H55 L59 50 Z" fill="#161c1b" stroke="#2c2a26" stroke-width="1.2"/>
    ${c.cracked ? '<path d="M33 25 L39 36 L35 41 L44 49 M39 36 L48 31 L53 38" fill="none" stroke="#c9d6d2" stroke-width="1.1" opacity=".75"/>' : ''}
  </svg>`;

const doorSvg = `
  <svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="108" width="56" height="10" rx="2" fill="#24221f"/>
    <path d="M8 108 V30 Q30 8 52 30 V108 Z" fill="#3a3632" stroke="#6d665c" stroke-width="2"/>
    <path d="M16 108 V36 Q30 20 44 36 V108 Z" fill="#0c0d0c"/>
    <text x="30" y="70" text-anchor="middle" font-family="Consolas, monospace" font-size="8" fill="#8a8478">DOOR</text>
  </svg>`;

const droidSvg = `
  <svg viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="108" width="56" height="10" rx="2" fill="#24221f"/>
    <rect x="16" y="98" width="10" height="10" fill="#4a463f"/><rect x="34" y="98" width="10" height="10" fill="#4a463f"/>
    <path d="M12 98 V58 L20 46 H40 L48 58 V98 Z" fill="#6a6156" stroke="#2e2a25" stroke-width="1.5"/>
    <rect x="18" y="62" width="24" height="14" fill="#3d3832"/>
    <path d="M22 46 V36 H38 V46" fill="#5a5248" stroke="#2e2a25" stroke-width="1.2"/>
    <circle cx="30" cy="41" r="2.6" fill="#e0602a"/>
    <path d="M12 66 H4 V84 M48 66 H56 V84" stroke="#4a463f" stroke-width="3" fill="none"/>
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
  brief: 'A sealed chamber under the Dantooine ruins. Five consoles, a droid that has not stopped pacing in a very long time, and three datapads left by the last survey team to come down here.',
  hints: [
    'Read the three datapads together. Each one rules out some of the consoles, and none of them is enough on its own.',
    'Look at the floor under each console, and remember the door is on the left. Once a console wakes, its inscription splits the worlds: water and growing things on one side; ash, sand and bare stone on the other.',
    'Console 2. Life: grassland, oceanic, arboreal. Death: barren, desert, volcanic.',
  ],

  render(api) {
    const saved = api.load();
    let stage = saved.stage === 2 ? 2 : 1;
    let fates = { ...(saved.fates || {}) };

    const root = el('div', { class: 'puzzle-grid ruins' });
    const verdict = el('p', { class: 'verdict' }, ' ');
    const stageHost = el('div');

    const fail = (message) => {
      stage = 1;
      fates = {};
      api.save({ stage, fates });
      verdict.className = 'verdict is-no';
      verdict.textContent = message;
      root.classList.add('shake');
      setTimeout(() => root.classList.remove('shake'), 450);
      api.wrong();
      draw();
    };

    function drawStage1() {
      const pads = el('div', { class: 'datapads' }, ...DATAPADS.map((d) =>
        el('div', { class: 'datapad' },
          el('div', { class: 'datapad-head' }, d.head),
          el('p', {}, d.body))));

      const row = el('div', { class: 'console-row' });
      row.append(el('div', { class: 'console-prop', html: doorSvg }));
      for (const c of CONSOLES) {
        const btn = el('button', {
          class: 'console',
          type: 'button',
          'aria-label': `Console ${c.n}${c.cracked ? ', cracked screen' : ''}${c.conduit ? ', over a lit floor channel' : ', over a dark floor channel'}`,
          html: `${consoleSvg(c)}<span class="console-label">${c.n}</span>`,
        });
        btn.addEventListener('click', () => {
          api.sfx.click();
          if (c.n === LIVE_CONSOLE) {
            stage = 2;
            api.save({ stage, fates });
            verdict.className = 'verdict is-ok';
            verdict.textContent = 'The screen wakes with a low hum. Text scrolls up in a script older than the Republic, then settles into something you can read.';
            api.sfx.place();
            draw();
          } else {
            fail(c.cracked
              ? 'A warning tone and a jolt up your arm. The survey team did try to tell you.'
              : 'Nothing. Cold stone. Behind you the droid stops pacing, turns, and goes back to it.');
          }
        });
        row.append(btn);
      }
      row.append(el('div', { class: 'console-prop', html: droidSvg }));

      stageHost.replaceChildren(
        pads,
        el('p', { class: 'muted-note' }, 'The chamber, door on the left. Choose a console to wake.'),
        el('div', { class: 'console-scroll' }, row),
      );
    }

    function drawStage2() {
      const inscription = el('div', { class: 'datapad datapad-console' },
        el('div', { class: 'datapad-head' }, 'CONSOLE 2 — TRANSLATED'),
        el('p', {}, 'We went out to the worlds and judged them. Where water runs and green things grow, we brought life. Where the ground is ash, sand or bare stone, we brought an ending.'),
        el('p', {}, 'Visitor: judge as we judged.'));

      const grid = el('div', { class: 'world-grid' });
      for (const w of WORLDS) {
        const choose = (fate) => {
          fates[w.id] = fates[w.id] === fate ? undefined : fate;
          if (!fates[w.id]) delete fates[w.id];
          api.save({ fates });
          api.sfx.pick();
          drawStage2();
        };
        const lifeBtn = el('button', { class: `fate-btn${fates[w.id] === 'life' ? ' is-on' : ''}`, type: 'button', 'aria-pressed': String(fates[w.id] === 'life'), 'data-fate': 'life' }, 'Life');
        const deathBtn = el('button', { class: `fate-btn is-death${fates[w.id] === 'death' ? ' is-on' : ''}`, type: 'button', 'aria-pressed': String(fates[w.id] === 'death'), 'data-fate': 'death' }, 'Death');
        lifeBtn.addEventListener('click', () => choose('life'));
        deathBtn.addEventListener('click', () => choose('death'));
        grid.append(el('div', { class: `world-card${fates[w.id] ? ` is-${fates[w.id]}` : ''}`, 'data-world': w.id },
          el('div', { class: 'world-art', html: worldSvg(w) }),
          el('div', { class: 'world-name' }, w.name),
          el('div', { class: 'world-note' }, w.note),
          el('div', { class: 'fate-row' }, lifeBtn, deathBtn)));
      }

      const submit = el('button', { class: 'btn btn-primary', type: 'button' }, 'Enter the judgement');
      submit.addEventListener('click', () => {
        if (WORLDS.some((w) => !fates[w.id])) {
          verdict.className = 'verdict is-no';
          verdict.textContent = 'The console waits. Every world needs a judgement.';
          return;
        }
        if (WORLDS.every((w) => fates[w.id] === w.fate)) {
          api.solve();
        } else {
          fail('The screen flares red and goes dark. Somewhere below, the power drops out of the floor channels and slowly comes back. You will have to wake it again.');
        }
      });

      stageHost.replaceChildren(inscription, grid, el('div', { class: 'stack' }, submit));
    }

    function draw() {
      if (stage === 2) drawStage2(); else drawStage1();
    }

    draw();
    root.append(stageHost, verdict);
    return root;
  },
};
