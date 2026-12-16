/**
 * Shared Korriban art, used by the room scene and the puzzle overlay.
 * Same plain style as the other planets: a few flat shapes in two or three
 * tones each, a dark outline, no fine detail. Original drawings. Figures are
 * drawn with their feet at (0, 0).
 */

const LINE = '#1a0c0a';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;
const STONE = '#8a817a';
const STONE_DK = '#615953';
const STONE_LT = '#a49b92';

/** What each statue holds, drawn over its chest. Keyed by statue id. */
const HELD = {
  // a war mask, held up in front of the face
  A: `<path d="M-9 -78 Q-9 -90 0 -90 Q9 -90 9 -78 Q9 -66 0 -63 Q-9 -66 -9 -78 Z" fill="${STONE_DK}" ${edge}/>
      <path d="M-6 -80 L-2 -78 M6 -80 L2 -78" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>
      <path d="M0 -76 V-67" stroke="${LINE}" stroke-width="1.3"/>`,
  // a sceptre, upright in the right hand
  B: `<rect x="11" y="-82" width="4" height="62" fill="${STONE_DK}" ${edge}/>
      <circle cx="13" cy="-86" r="6" fill="${STONE_LT}" ${edge}/>
      <circle cx="13" cy="-46" r="4" fill="${STONE_LT}" ${edge}/>`,
  // a sword, point down, both hands on the hilt
  C: `<polygon points="-2,-50 2,-50 2,-12 0,-6 -2,-12" fill="${STONE_LT}" ${edge}/>
      <rect x="-9" y="-54" width="18" height="4" fill="${STONE_DK}" ${edge}/>
      <rect x="-2" y="-64" width="4" height="10" fill="${STONE_DK}" ${edge}/>
      <circle cx="0" cy="-66" r="3" fill="${STONE_LT}" ${edge}/>`,
  // a broken hull plate with a fleet crest, held across the chest
  D: `<path d="M-15 -62 Q0 -70 15 -62 L13 -40 L6 -44 L1 -38 L-13 -40 Z" fill="${STONE_DK}" ${edge}/>
      <polygon points="0,-62 5,-54 0,-46 -5,-54" fill="${STONE_LT}" ${edge}/>`,
  // half of a broken crown, held out in both hands
  E: `<path d="M-14 -50 L-14 -60 L-9 -55 L-5 -63 L-1 -55 L3 -61 L3 -50 Z" fill="${STONE_LT}" ${edge}/>
      <path d="M3 -61 L1 -57 L3 -54 L1 -50" fill="none" stroke="${LINE}" stroke-width="1.3"/>`,
};

/** A stone lord: hooded, robed, holding the thing he is known by. About 100 tall. */
export function statueBody(id) {
  return `<g>
    <rect x="-18" y="-6" width="36" height="6" fill="${STONE_DK}" ${edge}/>
    <polygon points="-14,-74 14,-74 18,-6 -18,-6" fill="${STONE}" ${edge}/>
    <path d="M0 -70 V-6" stroke="${STONE_DK}" stroke-width="2"/>
    <polygon points="-14,-72 -20,-40 -12,-40 -8,-62" fill="${STONE_LT}" ${edge}/>
    <polygon points="14,-72 20,-40 12,-40 8,-62" fill="${STONE_LT}" ${edge}/>
    <path d="M-11 -74 Q-12 -96 0 -97 Q12 -96 11 -74 Z" fill="${STONE}" ${edge}/>
    <path d="M-6 -76 Q-6 -89 0 -89 Q6 -89 6 -76 Z" fill="${STONE_DK}"/>
    ${HELD[id] || ''}
  </g>`;
}

/** A statue as a small standalone SVG for the puzzle. */
export function statueGlyph(id) {
  return `<svg class="tomb-statue-svg" viewBox="-24 -102 48 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${statueBody(id)}</svg>`;
}

/**
 * Malak, still a Jedi: tall, broad, short dark hair, plain brown Jedi robes,
 * a datapad glowing in his right hand. About 124 tall, facing right.
 */
export function malakFigure() {
  return `<g>
    <rect x="-12" y="-8" width="10" height="8" rx="2" fill="#2e2018" ${edge}/>
    <rect x="2" y="-8" width="10" height="8" rx="2" fill="#2e2018" ${edge}/>
    <polygon points="-22,-96 22,-96 28,-6 -28,-6" fill="#6b4a30" ${edge}/>
    <polygon points="-13,-96 13,-96 14,-6 -14,-6" fill="#cdb894" ${edge}/>
    <path d="M-13 -96 L5 -72 M13 -96 L-3 -77" fill="none" stroke="${LINE}" stroke-width="1.4"/>
    <rect x="-14" y="-66" width="28" height="7" fill="#4a3220" ${edge}/>
    <polygon points="-22,-95 -33,-56 -20,-56 -14,-82" fill="#7a5638" ${edge}/>
    <polygon points="22,-95 30,-66 22,-62 14,-82" fill="#7a5638" ${edge}/>
    <circle cx="-27" cy="-53" r="4" fill="#7a4e34" ${edge}/>
    <circle cx="27" cy="-62" r="4" fill="#7a4e34" ${edge}/>
    <rect x="22" y="-80" width="14" height="18" rx="2" fill="#2a3436" ${edge} transform="rotate(14 29 -71)"/>
    <rect class="tomb-pad-glow" x="25" y="-77" width="8" height="11" fill="#6ee6e0" transform="rotate(14 29 -71)"/>
    <path d="M-15 -97 Q-13 -104 0 -103 Q13 -104 15 -97 Q0 -91 -15 -97 Z" fill="#5e4129" ${edge}/>
    <circle cx="0" cy="-111" r="11" fill="#7a4e34" ${edge}/>
    <path d="M-11 -112 Q-11 -124 0 -124 Q11 -124 11 -112 Q6 -118 0 -118 Q-6 -118 -11 -112 Z" fill="#1c1410" ${edge}/>
  </g>`;
}

/** The pyramid of plinths in front of the tomb. `solved` puts the lords on it, base middle left empty. */
function plinths(solved) {
  const order = [[['B', 0]], [['C', -60], ['A', 60]], [['D', -120], [null, 0], ['E', 120]]];
  return order.map((tier, row) => tier.map(([id, x]) => {
    const y = 360 + row * 70;
    return `<g transform="translate(${500 + x} ${y})">
      <rect x="-34" y="0" width="68" height="16" fill="#3a2522" ${edge}/>
      ${solved && id ? `<g transform="scale(.72)">${statueBody(id)}</g>` : ''}
    </g>`;
  }).join('')).join('');
}

/**
 * The Valley of the Dark Lords: a dusty red sky, cliffs on both sides cut
 * with old tomb doors, and in the middle the big tomb, its sealed door, and
 * the pyramid of plinths in front. Malak stands to the left with his
 * datapad. `solved` opens the door and stands the five lords on the plinths.
 * The ground line is about y 470.
 */
export function valley({ solved = false } = {}) {
  const dust = Array.from({ length: 12 }, (_, i) => {
    const x = (i * 191 + 40) % 1000;
    const y = 440 + ((i * 61) % 150);
    return `<ellipse class="kor-dust" style="animation-delay:${(i % 6) * 1.1}s" cx="${x}" cy="${y}" rx="${30 + (i % 4) * 12}" ry="3" fill="#d9a27a" opacity=".12"/>`;
  }).join('');
  const sideTomb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-30,0 -24,-60 24,-60 30,0" fill="#3d2420" ${edge}/>
    <polygon points="-12,0 -10,-36 10,-36 12,0" fill="#160a09" ${edge}/>
  </g>`;

  return `
  <defs>
    <linearGradient id="kor-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a1414"/><stop offset=".6" stop-color="#8a3a22"/><stop offset="1" stop-color="#c0703a"/>
    </linearGradient>
    <radialGradient id="kor-door" cx="50%" cy="80%" r="70%">
      <stop offset="0" stop-color="#ff5a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1000" height="620" fill="url(#kor-sky)"/>
  <circle cx="760" cy="120" r="46" fill="#f2c08a" opacity=".55"/>

  <!-- far ridge -->
  <path d="M0 300 L120 250 L240 280 L380 230 L520 262 L660 226 L800 270 L1000 240 V470 H0 Z" fill="#5a2a20"/>

  <!-- the cliffs, with old tombs cut into them -->
  <path d="M0 120 L150 150 L210 300 L250 470 H0 Z" fill="#4a2420" ${edge}/>
  <path d="M1000 110 L850 150 L790 300 L750 470 H1000 Z" fill="#4a2420" ${edge}/>
  ${sideTomb(110, 330, 1)}${sideTomb(890, 330, 1)}${sideTomb(200, 440, .7)}${sideTomb(800, 440, .7)}

  <!-- the ground -->
  <path d="M0 470 Q260 456 500 466 T1000 462 V620 H0 Z" fill="#6a3424" ${edge}/>
  <path d="M0 540 Q300 526 560 544 T1000 536 V620 H0 Z" fill="#5a2c20"/>

  <!-- the big tomb and its sealed door -->
  <g>
    <polygon points="330,470 360,140 640,140 670,470" fill="#3d2420" ${edge}/>
    <rect x="350" y="124" width="300" height="22" fill="#2e1a18" ${edge}/>
    <polygon points="430,300 440,190 560,190 570,300" fill="${solved ? '#120606' : '#2a1614'}" ${edge}/>
    ${solved
      ? '<polygon points="430,300 440,190 560,190 570,300" fill="url(#kor-door)"/>'
      : `<path d="M500 190 V300" stroke="#b0302a" stroke-width="3"/>
         <circle cx="500" cy="246" r="14" fill="none" stroke="#b0302a" stroke-width="3"/>`}
  </g>

  <!-- the pyramid of plinths -->
  ${plinths(solved)}

  <!-- Malak, with his datapad -->
  <g transform="translate(250 560) scale(1.35)">${malakFigure()}</g>

  ${dust}
  <text x="500" y="56" text-anchor="middle" fill="#e8b08a" font-family="Cinzel, serif" font-size="16" letter-spacing="5" opacity=".8">KORRIBAN · VALLEY OF THE DARK LORDS</text>`;
}
