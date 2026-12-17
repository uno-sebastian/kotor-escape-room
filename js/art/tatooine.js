/**
 * Shared Tatooine art, used by the room scene and the puzzle overlay.
 * Same plain style as the Dantooine ruins: a few flat shapes in two or three
 * tones each, a dark outline, no fine detail. Every figure is an SVG group
 * drawn with its feet at (0, 0), facing right, so callers place and scale it
 * with a transform. Flat fills only, so a figure can appear many times on
 * one page.
 */

const LINE = '#1d1611';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;

/** Length of the .you-skin cycle in styles.css, in seconds. */
const SKIN_CYCLE = 16;

/**
 * You: an ungendered figure in light Jedi robes: a straight cream tunic that
 * crosses at the front, a plain sash, wide sleeves and an oatmeal outer robe
 * with its hood down. No hair, no face, no tailoring at the waist. The head
 * and hands have no fixed colour: .you-skin slowly shifts them through a
 * range of skin tones (styles.css). About 100 tall.
 */
export function figureYou() {
  // the puzzle redraws figures on every click; a negative delay taken from
  // the clock picks the cycle up where it was instead of restarting it
  const phase = `animation-delay:-${((Date.now() / 1000) % SKIN_CYCLE).toFixed(2)}s`;
  return `<g>
    <rect x="-10" y="-8" width="8" height="8" rx="2" fill="#4a3826" ${edge}/>
    <rect x="2" y="-8" width="8" height="8" rx="2" fill="#4a3826" ${edge}/>
    <polygon points="-19,-78 19,-78 25,-6 -25,-6" fill="#cdb894" ${edge}/>
    <polygon points="-12,-78 12,-78 13,-6 -13,-6" fill="#efe4cc" ${edge}/>
    <path d="M-12 -78 L5 -56 M12 -78 L-3 -61" fill="none" stroke="${LINE}" stroke-width="1.4"/>
    <rect x="-13" y="-52" width="26" height="7" fill="#a88e62" ${edge}/>
    <polygon points="-19,-77 -29,-42 -17,-42 -12,-66" fill="#dccaa6" ${edge}/>
    <polygon points="19,-77 29,-42 17,-42 12,-66" fill="#dccaa6" ${edge}/>
    <circle class="you-skin" style="${phase}" cx="-23" cy="-39" r="3.5" fill="#b5835c" ${edge}/>
    <circle class="you-skin" style="${phase}" cx="23" cy="-39" r="3.5" fill="#b5835c" ${edge}/>
    <path d="M-14 -79 Q-12 -86 0 -85 Q12 -86 14 -79 Q0 -73 -14 -79 Z" fill="#bca47c" ${edge}/>
    <circle class="you-skin" style="${phase}" cx="0" cy="-91" r="10" fill="#b5835c" ${edge}/>
  </g>`;
}

/**
 * The Czerka tech, in the Czerka uniform: a top that is amber-orange on the
 * sleeves and down the sides, with a near-black panel down the front and a
 * high black collar; a brown belt, black trousers and boots. A tied-back
 * ponytail, a net over one shoulder. About 98 tall.
 */
export function figureTech() {
  const ORANGE = '#dd9a3e';
  const BLACK = '#1f2420';
  return `<g>
    <polygon points="-24,-80 -40,-62 -36,-34 -18,-30" fill="#c9b98a" ${edge}/>
    <path d="M-36 -66 L-20 -36 M-30 -74 L-38 -44 M-38 -56 L-20 -50" stroke="${LINE}" stroke-width="1.2" fill="none"/>
    <rect x="-10" y="-40" width="8" height="40" fill="${BLACK}" ${edge}/>
    <rect x="2" y="-40" width="8" height="40" fill="${BLACK}" ${edge}/>
    <rect x="-11" y="-6" width="10" height="6" rx="1.5" fill="#121512" ${edge}/>
    <rect x="1" y="-6" width="10" height="6" rx="1.5" fill="#121512" ${edge}/>
    <polygon points="17,-76 23,-72 23,-44 17,-46" fill="${ORANGE}" ${edge}/>
    <rect x="17" y="-66" width="6" height="4" fill="${BLACK}"/>
    <polygon points="-15,-80 15,-80 14,-36 -14,-36" fill="${ORANGE}" ${edge}/>
    <polygon points="-7,-80 7,-80 6,-36 -6,-36" fill="${BLACK}" ${edge}/>
    <polygon points="-15,-80 -2,-80 -16,-62" fill="#7a5a2a" ${edge}/>
    <rect x="-14" y="-50" width="28" height="4" fill="#7a5a2a" ${edge}/>
    <rect x="-5" y="-82" width="10" height="4" fill="${BLACK}" ${edge}/>
    <circle cx="0" cy="-88" r="10" fill="#b8825e" ${edge}/>
    <path d="M-10 -90 Q-8 -100 0 -99 Q9 -99 10 -90 L4 -94 L-8 -92 Z" fill="#5a3a22" ${edge}/>
    <polygon points="-9,-94 -18,-88 -16,-76 -10,-86" fill="#5a3a22" ${edge}/>
  </g>`;
}

/** The baby krayt dragon: low, four legs, a long tail, a row of back ridges. About 112 long, 44 tall. */
export function figureKrayt() {
  return `<g>
    <polygon points="-30,-30 -66,-14 -64,-10 -30,-16" fill="#9c8457" ${edge}/>
    <rect x="-24" y="-18" width="8" height="18" fill="#7d6a45" ${edge}/>
    <rect x="12" y="-18" width="8" height="18" fill="#7d6a45" ${edge}/>
    <polygon points="-32,-34 22,-36 30,-24 24,-14 -30,-14" fill="#b39a6a" ${edge}/>
    <polygon points="-30,-20 24,-20 24,-14 -30,-14" fill="#8c7650" ${edge}/>
    <polygon points="22,-38 44,-34 50,-26 42,-20 26,-22" fill="#b39a6a" ${edge}/>
    <circle cx="38" cy="-31" r="2" fill="${LINE}"/>
    <g fill="#d8c08a" ${edge}>
      <polygon points="-26,-34 -21,-42 -16,-34"/><polygon points="-12,-35 -7,-44 -2,-35"/>
      <polygon points="2,-35 7,-44 12,-36"/><polygon points="14,-36 19,-43 23,-36"/>
    </g>
    <rect x="-16" y="-16" width="8" height="16" fill="#9c8457" ${edge}/>
    <rect x="20" y="-16" width="8" height="16" fill="#9c8457" ${edge}/>
  </g>`;
}

/** The bantha cub: a round shaggy body, short legs, two curled horn nubs. About 84 long, 72 tall. */
export function figureCub() {
  return `<g>
    <rect x="-24" y="-16" width="9" height="16" fill="#4a3424" ${edge}/>
    <rect x="12" y="-16" width="9" height="16" fill="#4a3424" ${edge}/>
    <polygon points="-34,-40 -24,-58 14,-60 30,-44 28,-20 20,-12 12,-18 4,-11 -4,-18 -12,-11 -20,-18 -28,-12 -36,-24"
      fill="#7a5a3c" ${edge}/>
    <rect x="-18" y="-16" width="9" height="16" fill="#5a4028" ${edge}/>
    <rect x="6" y="-16" width="9" height="16" fill="#5a4028" ${edge}/>
    <polygon points="22,-58 42,-56 48,-40 40,-28 26,-32" fill="#6a4c32" ${edge}/>
    <circle cx="40" cy="-47" r="2" fill="${LINE}"/>
    <path d="M28 -58 q-6 -8 2 -11 q5 -1 4 5" fill="none" stroke="#e0cfa8" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M38 -58 q0 -9 7 -8 q4 2 1 6" fill="none" stroke="#e0cfa8" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

export const FIGURES = { you: figureYou, tech: figureTech, krayt: figureKrayt, cub: figureCub };

/**
 * The pillar chamber under the Dune Sea, seen from inside, for the full
 * 1000 x 620 scene: dark sandstone walls, a cracked ceiling shedding dust,
 * the pillar on its stone plinth, a heap of fallen rock, and the tunnel out:
 * the only bright thing in the room, daylight and sand at the far end, with
 * the Czerka mines along its sides. `sealed` fills the tunnel with rubble,
 * once the chamber has come down; the mines have gone off by then, so they are not drawn. The floor line is about y 470.
 */
export function caveChamber({ sealed = false } = {}) {
  const rock = (pts, fill = '#5e4330') => `<polygon points="${pts}" fill="${fill}" ${edge}/>`;
  // a Czerka mine: a squat dark casing with a red light that blinks
  const mine = (x, y, delay) => `<g transform="translate(${x} ${y})">
    <rect x="-9" y="-5" width="18" height="10" rx="1" fill="#8a8a90" ${edge}/>
    <rect x="-3" y="-9" width="6" height="4" fill="#8a8a90" ${edge}/>
    <g class="mine-blink" style="animation-delay:${delay}s">
      <circle cy="-12" r="8" fill="#ff3b24" opacity=".3"/>
      <circle cy="-12" r="3.6" fill="#ff5a3c" ${edge}/>
    </g>
  </g>`;
  return `
  <rect x="-1000" width="3000" height="620" fill="#3e2c1f"/>
  <!-- back wall facets, running on past both edges for wide windows -->
  ${rock('-1000,150 -620,100 -300,170 0,120 0,470 -1000,470', '#3a2a1d')}
  ${rock('1000,200 1340,150 1660,220 2000,160 2000,470 1000,470', '#3a2a1d')}
  ${rock('0,120 140,90 230,200 200,470 0,470', '#463222')}
  ${rock('560,150 760,110 820,250 760,470 600,470', '#463222')}
  ${rock('820,250 1000,200 1000,470 760,470', '#36271b')}
  <!-- the ceiling, low and jagged, with cracks -->
  <polygon points="-1000,0 2000,0 2000,130 1720,170 1460,110 1220,160 1000,150 900,190 820,130 700,170 600,120 480,160 380,110 260,150 150,100 60,140 0,110 -240,160 -520,100 -780,150 -1000,120" fill="#2a1e15" ${edge}/>
  <path d="M380 110 L400 150 L392 180 M700 170 L690 205 L708 232 M150 100 L168 140" fill="none" stroke="${LINE}" stroke-width="2"/>

  <!-- the floor -->
  <rect y="470" x="-1000" width="3000" height="150" fill="#5a4029"/>
  <path d="M-1000 534 Q-500 548 0 540 Q300 526 560 542 T1000 534 Q1500 522 2000 538 V620 H-1000 Z" fill="#4c3523"/>

  <!-- the tunnel out: daylight and sand at the far end, mines along the sides -->
  <path d="M290 470 V360 Q355 280 420 360 V470 Z" fill="#241911" ${edge}/>
  <path d="M322 470 V384 Q355 336 388 384 V470 Z" fill="#f4e2b6"/>
  <path d="M322 452 Q355 436 388 448 V470 H322 Z" fill="#d9b673"/>
  ${sealed ? '' : `${mine(306, 424, 0)}${mine(310, 386, 0.5)}${mine(404, 406, 0.25)}${mine(402, 450, 0.75)}`}
  <path d="M322 470 L250 620 H460 L388 470 Z" fill="#f4e2b6" opacity=".12"/>
  ${sealed ? `<g class="cave-rubble">
  ${rock('296,470 300,420 330,400 354,412 352,470', '#4e3826')}
  ${rock('346,470 350,396 380,380 414,400 416,470')}
  ${rock('306,410 318,372 348,350 372,366 360,402 330,404', '#3e2c1f')}</g>` : ''}

  <!-- ruins: two broken pillars, and a fallen lintel block -->
  ${rock('112,470 112,300 128,288 140,298 152,280 160,292 160,470', '#6a4c34')}
  ${rock('176,470 176,360 190,350 204,362 214,354 214,470', '#5e4330')}
  ${rock('98,470 104,448 188,446 196,470', '#7a5a3e')}
  <path d="M112 330 H160 M112 400 H160 M176 410 H214" stroke="${LINE}" stroke-width="1.5"/>

  <!-- fallen rock heaped against the walls -->
  ${rock('-260,470 -220,420 -150,404 -60,430 -20,470', '#4e3826')}
  ${rock('0,470 0,400 40,380 90,410 110,470')}
  ${rock('1120,470 1150,430 1210,418 1260,440 1280,470')}
  ${rock('200,470 214,440 246,432 262,470', '#4e3826')}
  ${rock('900,470 920,420 970,404 1000,420 1000,470', '#4e3826')}
  ${rock('440,470 452,446 480,440 496,470')}

  <text x="560" y="214" text-anchor="middle" fill="#a8875e" font-family="Oxanium, sans-serif" font-size="16" letter-spacing="5">TATOOINE · THE DUNE SEA</text>`;
}

/**
 * The cave-in, played once over caveChamber() on the first visit: a few rocks
 * and one carved ruin block drop from the ceiling onto the heaps by the walls,
 * a puff of dust rises where each one lands, and a haze settles. The pieces
 * fade into the heaps already drawn there, so the scene ends exactly as the
 * plain chamber looks. Timing lives in styles.css (.cave-fall, .cave-dust).
 */
export function caveCrumble() {
  // [x where it lands, delay in s, shape drawn with its base on the floor line]
  const pieces = [
    [60, 0, '-22,0 -18,-24 4,-32 22,-18 20,0', '#5e4330'],
    [236, 0.18, '-26,0 -26,-26 26,-26 26,0', '#7a5a3e'],   // a carved block from the ruin
    [470, 0.32, '-16,0 -12,-18 8,-22 18,-8 16,0', '#4e3826'],
    [950, 0.1, '-20,0 -14,-22 10,-26 22,-10 20,0', '#5e4330'],
    [160, 0.45, '-12,0 -8,-14 8,-16 12,0', '#4e3826'],
  ];
  const fall = pieces.map(([x, d, pts, fill]) => `<g transform="translate(${x} 470)">
    <g class="cave-fall" style="animation-delay:${d}s">
      <polygon points="${pts}" fill="${fill}" ${edge}/>
      ${fill === '#7a5a3e' ? `<path d="M-26 -13 H26 M0 -26 V-13" stroke="${LINE}" stroke-width="1.5"/>` : ''}
    </g></g>`).join('');
  const dust = pieces.map(([x, d]) => `<g class="cave-dust" style="animation-delay:${(d + 0.48).toFixed(2)}s">
    <ellipse cx="${x}" cy="462" rx="54" ry="18" fill="#a8875e" opacity=".55"/>
    <ellipse cx="${x - 22}" cy="448" rx="22" ry="12" fill="#c2a47a" opacity=".5"/>
    <ellipse cx="${x + 20}" cy="444" rx="18" ry="10" fill="#c2a47a" opacity=".5"/></g>`).join('');
  return `<g aria-hidden="true">${fall}${dust}
    <rect class="cave-haze" x="-1000" width="3000" height="620" fill="#a8875e"/></g>`;
}

/**
 * The mines going off in the tunnel, played once in the room scene after the
 * puzzle closes (rooms.js blastOnSolve): the bookend to the cave-in. A white flash, a
 * jagged orange-and-yellow burst, rocks thrown outward and smoke that rolls up
 * and thins. 200 x 200, centred on (100, 100). Timing lives in styles.css
 * (.boom-*).
 */
export function minesBlast() {
  const star = (r1, r2, n, rot = 0) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n + rot;
    const r = i % 2 ? r2 : r1;
    return `${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`;
  }).join(' ');
  // [dx, dy, spin, shape]
  const rocks = [
    [-70, -46, -200, '-7,5 -5,-5 4,-7 8,2 2,7'],
    [66, -54, 160, '-6,4 -6,-5 5,-6 7,4'],
    [-58, 40, 120, '-5,4 -4,-4 5,-5 6,3'],
    [74, 30, -140, '-8,3 -4,-6 6,-5 7,4 0,6'],
    [6, -78, 220, '-5,4 -5,-4 4,-5 5,4'],
  ];
  return `<g>
    <g class="boom-smoke">
      <circle cx="74" cy="92" r="30" fill="#6e5a48"/>
      <circle cx="126" cy="88" r="28" fill="#7d6855"/>
      <circle cx="100" cy="70" r="32" fill="#8a7460"/>
      <circle cx="100" cy="112" r="26" fill="#5e4c3c"/>
    </g>
    ${rocks.map(([dx, dy, spin, pts]) => `<g transform="translate(100 100)"><g class="boom-rock" style="--dx:${dx}px;--dy:${dy}px;--spin:${spin}deg">
      <polygon points="${pts}" fill="#5e4330" ${edge}/></g></g>`).join('')}
    <g class="boom-burst">
      <polygon points="${star(78, 40, 9)}" fill="#e8542a" ${edge}/>
      <polygon points="${star(54, 28, 9, 0.17)}" fill="#ffb23c"/>
      <polygon points="${star(30, 18, 7)}" fill="#fff1b0"/>
    </g>
    <circle class="boom-flash" cx="100" cy="100" r="60" fill="#fff8e0"/>
  </g>`;
}
