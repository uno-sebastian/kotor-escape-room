/**
 * Shared Korriban art, used by the room scene and the puzzle overlay.
 * Same plain style as the other planets: a few flat shapes in two or three
 * tones each, a dark outline, no fine detail. Original drawings. Figures are
 * drawn with their feet at (0, 0).
 */

const LINE = '#1f1208';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;
const INK = '#3a2412';

/* --- the five lords ------------------------------------------------------- */

/** Each statue's tone (orange, yellow, brown) and the one thing it holds, big on its chest. */
const LORDS = {
  A: { fill: '#c8843a', // a war mask
    icon: `<path d="M-11 -72 Q-11 -84 0 -84 Q11 -84 11 -72 Q11 -56 0 -50 Q-11 -56 -11 -72 Z" fill="${INK}"/>
           <path d="M-7 -72 L-2 -70 M7 -72 L2 -70" stroke="#f0c878" stroke-width="2.6" stroke-linecap="round"/>` },
  B: { fill: '#d9a441', // a sceptre
    icon: `<rect x="-2.5" y="-74" width="5" height="54" rx="1" fill="${INK}"/>
           <circle cx="0" cy="-78" r="7" fill="${INK}"/>
           <rect x="-8" y="-62" width="16" height="4" fill="${INK}"/>` },
  C: { fill: '#b5652e', // a sword, point down
    icon: `<polygon points="-3,-58 3,-58 3,-24 0,-16 -3,-24" fill="${INK}"/>
           <rect x="-11" y="-62" width="22" height="5" fill="${INK}"/>
           <rect x="-2.5" y="-76" width="5" height="14" fill="${INK}"/>
           <circle cx="0" cy="-78" r="3.5" fill="${INK}"/>` },
  D: { fill: '#9a6a3c', // a broken hull plate with a fleet crest
    icon: `<path d="M-14 -66 Q0 -74 14 -66 L12 -38 L5 -43 L0 -35 L-12 -38 Z" fill="${INK}"/>
           <polygon points="0,-64 6,-54 0,-44 -6,-54" fill="#f0c878"/>` },
  E: { fill: '#e0b45a', // half of a broken crown
    icon: `<path d="M-14 -46 L-14 -66 L-8 -56 L-3 -70 L2 -56 L6 -64 L4 -58 L7 -54 L4 -50 L6 -46 Z" fill="${INK}"/>` },
};

/**
 * A lord as a plain statue silhouette: a round head, a robe that widens to
 * the floor, a low base, one side a shade darker. The thing he holds is drawn
 * big and dark on the chest. About 104 tall.
 */
export function statueSilhouette(id) {
  const { fill, icon } = LORDS[id];
  return `<g>
    <path d="M-7 -88 Q-17 -86 -18 -74 L-22 -10 L-26 -10 L-26 0 L26 0 L26 -10 L22 -10 L18 -74 Q17 -86 7 -88 Z" fill="${fill}" ${edge}/>
    <circle cx="0" cy="-95" r="10" fill="${fill}" ${edge}/>
    <path d="M7 -88 Q17 -86 18 -74 L22 -10 L26 -10 L26 0 L4 0 L4 -86 Z" fill="${INK}" opacity=".18"/>
    ${icon}
  </g>`;
}

/** A statue as a small standalone SVG for the puzzle and the datapad. */
export function statueGlyph(id) {
  return `<svg class="tomb-statue-svg" viewBox="-30 -108 60 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${statueSilhouette(id)}</svg>`;
}

/* --- the Jedi ------------------------------------------------------------- */

/**
 * The Jedi who came with you: tall, broad, bald, pale. A close dark-grey suit,
 * a gold tabard down the front, a high gold collar with shoulder guards, gold
 * cuffs and belt. A datapad glows in his right hand. About 124 tall.
 */
export function jediFigure() {
  const GOLD = '#c89a3a';
  const GOLD_DK = '#8a6422';
  const SUIT = '#3a3e46';
  const SKIN = '#d8cfc6';
  return `<g>
    <rect x="-13" y="-10" width="11" height="10" rx="2" fill="${GOLD_DK}" ${edge}/>
    <rect x="2" y="-10" width="11" height="10" rx="2" fill="${GOLD_DK}" ${edge}/>
    <polygon points="-18,-96 18,-96 20,-8 -20,-8" fill="${SUIT}" ${edge}/>
    <polygon points="-6,-90 6,-90 7,-10 -7,-10" fill="${GOLD}" ${edge}/>
    <rect x="-18" y="-62" width="36" height="6" fill="${GOLD_DK}" ${edge}/>
    <rect x="-5" y="-63" width="10" height="8" fill="${GOLD}" ${edge}/>
    <polygon points="-18,-94 -28,-90 -30,-52 -21,-52 -18,-78" fill="${SUIT}" ${edge}/>
    <polygon points="18,-94 28,-90 30,-60 22,-60 18,-78" fill="${SUIT}" ${edge}/>
    <rect x="-31" y="-62" width="10" height="10" fill="${GOLD}" ${edge}/>
    <rect x="21" y="-70" width="10" height="10" fill="${GOLD}" ${edge}/>
    <circle cx="-26" cy="-48" r="4" fill="${SKIN}" ${edge}/>
    <circle cx="26" cy="-56" r="4" fill="${SKIN}" ${edge}/>
    <rect x="22" y="-72" width="14" height="18" rx="2" fill="#2a3436" ${edge} transform="rotate(14 29 -63)"/>
    <rect class="tomb-pad-glow" x="25" y="-69" width="8" height="11" fill="#6ee6e0" transform="rotate(14 29 -63)"/>
    <path d="M-22 -92 L-14 -100 L14 -100 L22 -92 L14 -88 L-14 -88 Z" fill="${GOLD}" ${edge}/>
    <rect x="-8" y="-106" width="16" height="10" fill="${GOLD}" ${edge}/>
    <circle cx="0" cy="-114" r="11" fill="${SKIN}" ${edge}/>
  </g>`;
}

/* --- the valley ----------------------------------------------------------- */

/** One of the giant old statues lining the valley: worn down to a hunched lump. Base at (0, 0), about 100 tall. */
function giant() {
  return `<g>
    <path d="M-28 -66 Q-42 -54 -38 -30 L-29 -32 Z" fill="#a07a50" ${edge}/>
    <path d="M-24 0 L-27 -62 Q-26 -76 -12 -80 L10 -80 Q24 -76 24 -62 L27 0 Z" fill="#a07a50" ${edge}/>
    <path d="M-16 -77 Q-26 -92 -12 -101 Q4 -106 10 -94 Q13 -84 4 -78 Z" fill="#a07a50" ${edge}/>
    <path d="M6 -80 L10 -80 Q24 -76 24 -62 L27 0 L6 0 Z" fill="#6e5236"/>
    <path d="M-14 -44 L-4 -40 M4 -26 L14 -22" stroke="#5a4028" stroke-width="2"/>
  </g>`;
}

/** The tomb's plinths, three tiers. `solved` stands the lords on them, base middle left empty. */
function plinths(solved) {
  const order = [[['B', 0]], [['C', -34], ['A', 34]], [['D', -68], [null, 0], ['E', 68]]];
  return order.map((tier, row) => tier.map(([id, x]) => `<g transform="translate(${690 + x} ${420 + row * 46})">
      <rect x="-22" y="0" width="44" height="10" fill="#5a3e26" ${edge}/>
      ${solved && id ? `<g transform="scale(.46)">${statueSilhouette(id)}</g>` : ''}
    </g>`).join('')).join('');
}

/**
 * The Valley of the Dark Lords at dusk: a gold sky with long dark clouds,
 * flat cracked ground, giant worn statues down the middle of the valley, two
 * carved pillars on the left, and on the right the wall of a great tomb with
 * banded courses, a carved frieze and a sealed door. The plinths stand in
 * front of the door, the Jedi in the foreground. `solved` opens the door and
 * puts the lords up. The horizon is about y 330.
 */
export function valley({ solved = false } = {}) {
  const dust = Array.from({ length: 10 }, (_, i) => {
    const x = (i * 191 + 40) % 1000;
    const y = 450 + ((i * 61) % 140);
    return `<ellipse class="kor-dust" style="animation-delay:${(i % 5) * 1.3}s" cx="${x}" cy="${y}" rx="${30 + (i % 4) * 12}" ry="3" fill="#f0c878" opacity=".14"/>`;
  }).join('');
  const cracks = [
    'M80 560 L140 548 L170 566 L230 556', 'M300 600 L350 586 L372 598', 'M520 520 L560 512 L590 526',
    'M120 470 L170 462 L196 474', 'M600 600 L660 588 L700 604 L760 596', 'M380 470 L420 462',
  ].map((d) => `<path d="${d}" fill="none" stroke="#4a3220" stroke-width="1.5" opacity=".7"/>`).join('');
  const rock = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-16 0 L-12 -10 L2 -14 L14 -6 L16 0 Z" fill="#5a4028" ${edge}/>`;
  const pillar = (x, top, w) => `<g>
    <rect x="${x}" y="${top}" width="${w}" height="${380 - top}" fill="#2e2620" ${edge}/>
    ${[0.2, 0.4, 0.6, 0.8].map((k) => `<path d="M${x + 6} ${top + (380 - top) * k} h${w - 12}" stroke="#4a3e30" stroke-width="2" stroke-dasharray="5 3"/>`).join('')}
  </g>`;

  return `
  <defs>
    <linearGradient id="kor-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a2c18"/><stop offset=".55" stop-color="#c07a30"/><stop offset="1" stop-color="#f4cc70"/>
    </linearGradient>
    <linearGradient id="kor-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a7448"/><stop offset="1" stop-color="#5e4228"/>
    </linearGradient>
    <radialGradient id="kor-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff0b8" stop-opacity=".8"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="kor-door" cx="50%" cy="80%" r="70%">
      <stop offset="0" stop-color="#ff5a3a" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1000" height="340" fill="url(#kor-sky)"/>
  <ellipse cx="520" cy="300" rx="220" ry="90" fill="url(#kor-sun)"/>

  <!-- long clouds, dark above and lit along the bottom -->
  <path d="M60 90 Q240 60 460 84 Q330 104 120 110 Z" fill="#3a2414" opacity=".55"/>
  <path d="M420 150 Q620 120 860 146 Q700 166 460 166 Z" fill="#3a2414" opacity=".45"/>
  <path d="M180 200 Q330 186 480 202 Q360 212 200 212 Z" fill="#ffe0a0" opacity=".35"/>
  <path d="M560 220 Q700 206 820 222 Q720 230 580 230 Z" fill="#ffe0a0" opacity=".3"/>

  <!-- far hills -->
  <path d="M0 330 L90 300 L200 318 L320 296 L440 316 L560 300 L700 318 L1000 296 V340 H0 Z" fill="#7a5030"/>

  <!-- the ground -->
  <rect y="330" width="1000" height="290" fill="url(#kor-ground)"/>
  ${cracks}

  <!-- the giant statues, getting smaller down the valley -->
  <g transform="translate(560 336) scale(.62)">${giant()}</g>
  <g transform="translate(470 344) scale(1)">${giant()}</g>
  <g transform="translate(330 360) scale(1.9)">${giant()}</g>
  ${rock(420, 370, 1.2)}${rock(250, 380, 1.6)}${rock(600, 352, .9)}

  <!-- carved pillars on the left -->
  ${pillar(40, 150, 64)}${pillar(140, 200, 48)}

  <!-- the great tomb wall on the right: banded courses, a frieze, the door -->
  <g>
    <polygon points="760,100 1000,30 1000,480 760,420" fill="#7a5034" ${edge}/>
    <polygon points="760,150 1000,96 1000,124 760,172" fill="#5a3a24"/>
    <polygon points="760,196 1000,152 1000,196 760,232" fill="#8e6440" ${edge}/>
    <path d="${Array.from({ length: 13 }, (_, i) => { const x = 762 + i * 19.6; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${(214 - (x - 760) * 0.17 + (i % 2 ? -7 : 7)).toFixed(1)}`; }).join(' ')}" fill="none" stroke="#4a2e1a" stroke-width="2.5"/>
    <polygon points="760,380 1000,420 1000,446 760,400" fill="#5a3a24"/>
    <polygon points="800,268 872,254 872,430 800,416" fill="${solved ? '#160806' : '#3a2416'}" ${edge}/>
    ${solved
      ? '<polygon points="800,268 872,254 872,430 800,416" fill="url(#kor-door)"/>'
      : `<path d="M836 262 V422" stroke="#b0302a" stroke-width="3"/>
         <circle cx="836" cy="340" r="12" fill="none" stroke="#b0302a" stroke-width="3"/>`}
  </g>

  <!-- the plinths in front of the door -->
  ${plinths(solved)}

  <!-- the Jedi, with his datapad -->
  <g transform="translate(430 592) scale(1.35)">${jediFigure()}</g>

  ${dust}
  <text x="500" y="44" text-anchor="middle" fill="#f4d8a0" font-family="Cinzel, serif" font-size="16" letter-spacing="5" opacity=".75">KORRIBAN · VALLEY OF THE DARK LORDS</text>`;
}
