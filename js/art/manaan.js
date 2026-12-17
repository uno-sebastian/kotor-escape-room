/**
 * Shared Manaan art, used by the room scene and the puzzle overlay.
 * Same plain style as the other planets: a few flat shapes in two or three
 * tones each, a dark outline, no fine detail. Original drawings.
 */

const LINE = '#05101a';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;

/**
 * Revan's submersible, nose to the right, centred on (0, 0), about 120 long.
 * A rounded hull, a big round viewport, a tail fin, and a headlight.
 */
export function submersible({ light = true } = {}) {
  return `<g>
    ${light ? '<polygon points="58,-4 260,-46 260,46 58,6" fill="#cfefff" opacity=".08"/>' : ''}
    <path d="M-64 -6 L-84 -26 L-80 2 L-84 24 L-62 8 Z" fill="#6a7c86" ${edge}/>
    <path d="M-62 0 Q-62 -28 -14 -30 L30 -30 Q62 -28 62 0 Q62 26 30 28 L-14 28 Q-62 26 -62 0 Z" fill="#c9cfc8" ${edge}/>
    <path d="M-58 10 Q-30 24 30 22 Q58 18 60 6 Q60 26 30 28 L-14 28 Q-58 26 -58 10 Z" fill="#8e9790"/>
    <path d="M-20 -30 L-12 -42 L18 -42 L24 -30 Z" fill="#8e9790" ${edge}/>
    <rect x="-46" y="-4" width="40" height="6" rx="2" fill="#7a2a22" ${edge}/>
    <circle cx="28" cy="-2" r="16" fill="#123548" ${edge}/>
    <path d="M18 -10 Q26 -16 34 -12" fill="none" stroke="#7fd8ff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <circle cx="60" cy="2" r="4" fill="#fff4c8" ${edge}/>
  </g>`;
}

/** The sub as a small top-down glyph for the puzzle grid, nose up. */
export function subGlyph() {
  return `<svg viewBox="-20 -20 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 -15 Q8 -12 8 0 Q8 12 0 15 Q-8 12 -8 0 Q-8 -12 0 -15 Z" fill="#c9cfc8" stroke="${LINE}" stroke-width="1.6"/>
    <path d="M-7 11 L-11 17 L0 14 L11 17 L7 11" fill="#6a7c86" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="0" cy="-6" r="4" fill="#123548" stroke="${LINE}" stroke-width="1.2"/>
  </svg>`;
}

/** A firaxan's dorsal sail cutting through a red-dark nest cell, for the puzzle grid. */
export function sharkFin() {
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path class="sea-fin" d="M30 30 Q26 14 6 5 Q20 8 34 18 Q36 24 34 30 Z" fill="#c9773a" stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M27 24 L18 14 M31 22 L24 13" stroke="#6a3a1e" stroke-width="2" stroke-linecap="round"/>
    <path d="M4 32 Q12 28 20 32 T36 32" fill="none" stroke="#e88" stroke-width="1.4" opacity=".55"/>
  </svg>`;
}

/** The Selkath survey beacon, seen from above, for the puzzle grid. `on` lights it. */
export function beaconGlyph({ on = true } = {}) {
  return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="20" cy="20" r="12" fill="#3a4448" stroke="${LINE}" stroke-width="1.5"/>
    <circle cx="20" cy="20" r="5" fill="${on ? '#ffd24a' : '#1b2224'}" ${on ? 'class="sea-blink"' : ''}/>
  </svg>`;
}

/**
 * A firaxan shark side-on, nose to the right, centred on (0, 0), about 150 long.
 * A long body that thins to a whip of a tail with a low lobed fin, a tall
 * dorsal sail that sweeps far back over the body, long pectorals swept down
 * and back, a flat toothy snout, tiger stripes on orange, a pale belly.
 */
export function firaxan() {
  const STRIPE = '#6a3a1e';
  return `<g>
    <path d="M-70 2 L-98 -18 L-88 2 L-100 22 Z" fill="#c9773a" ${edge}/>
    <path d="M-18 10 Q-34 24 -44 32 Q-26 26 -10 13 Z" fill="#c9773a" ${edge}/>
    <path d="M-76 0 Q-40 -6 0 -16 Q40 -22 62 -6 Q67 4 56 12 Q30 18 0 14 Q-40 8 -76 4 Z" fill="#dd8c46" ${edge}/>
    <path d="M-60 5 Q-20 12 10 14 Q40 15 58 9 Q50 14 30 17 Q0 16 -40 9 Z" fill="#f2d6ac"/>
    <path d="M48 -14 Q24 -62 -50 -66 Q-6 -46 6 -16 Z" fill="#c9773a" ${edge}/>
    <path d="M36 -20 L26 -34 M20 -22 L8 -40 M-6 -38 L-18 -50" stroke="${STRIPE}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-44 -2 L-41 -6 M-30 -4 L-26 -10 M-14 -8 L-10 -14 M28 -12 L32 -18" stroke="${STRIPE}" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 8 Q16 34 -6 48 Q24 34 40 10 Z" fill="#c9773a" ${edge}/>
    <path d="M44 9 L48 13 L52 9 L56 12 L60 8" fill="none" stroke="#fff1d8" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="52" cy="-6" r="2.4" fill="#2a1408"/>
  </g>`;
}

/** The Selkath survey beacon, side-on, standing on the seabed at (0, 0). About 90 tall. */
export function surveyBeacon({ on = true } = {}) {
  return `<g>
    <polygon points="-22,0 22,0 14,-10 -14,-10" fill="#3a4448" ${edge}/>
    <rect x="-4" y="-78" width="8" height="70" fill="#56646a" ${edge}/>
    <rect x="-12" y="-92" width="24" height="16" rx="3" fill="#3a4448" ${edge}/>
    <circle ${on ? 'class="sea-blink" ' : ''}cx="0" cy="-84" r="5" fill="${on ? '#ffd24a' : '#1b2224'}"/>
  </g>`;
}

/**
 * The rift: deep water, light from far above, cliff walls on both sides, the
 * seabed, Revan's sub coming down on the left, a sharks' nest in the middle,
 * the Selkath beacon, and on the right the Rakatan ruin with its dock ring.
 * `solved` puts the sub at the dock and lights the ring; `beaconOn` false
 * means the stun pulse knocked the beacon out. Seabed line about y 500.
 */
export function rift({ solved = false, beaconOn = true } = {}) {
  const bubbles = Array.from({ length: 14 }, (_, i) => {
    const x = (i * 173 + 61) % 1000;
    const y = 160 + ((i * 97) % 360);
    return `<circle class="sea-bubble" style="animation-delay:${(i % 7) * 0.9}s" cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="none" stroke="#9fd8ff" stroke-width="1.2" opacity=".5"/>`;
  }).join('');
  const kelp = (x, h) => `<path d="M${x} 500 Q${x - 10} ${500 - h / 2} ${x + 4} ${500 - h}" fill="none" stroke="#1f4a3a" stroke-width="5" stroke-linecap="round"/>`;

  return `
  <defs>
    <linearGradient id="sea-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#14486a"/><stop offset=".55" stop-color="#0a2a42"/><stop offset="1" stop-color="#04121e"/>
    </linearGradient>
    <linearGradient id="sea-ray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bfe8ff" stop-opacity=".16"/><stop offset="1" stop-color="#bfe8ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="-1000" width="3000" height="620" fill="url(#sea-water)"/>
  <polygon points="300,0 380,0 520,420 340,420" fill="url(#sea-ray)"/>
  <polygon points="560,0 610,0 700,380 590,380" fill="url(#sea-ray)" opacity=".7"/>

  <!-- the rift walls -->
  <path d="M-1000 0 H130 L160 120 L120 230 L170 360 L140 500 H-1000 Z" fill="#0d2230" ${edge}/>
  <path d="M2000 0 H880 L850 140 L900 260 L860 400 L890 500 H2000 Z" fill="#0d2230" ${edge}/>

  <!-- the seabed -->
  <path d="M-1000 496 Q-500 486 0 500 Q240 482 500 498 T1000 492 Q1500 502 2000 490 V620 H-1000 Z" fill="#132a2e" ${edge}/>
  <path d="M-1000 536 Q-500 548 0 540 Q300 526 560 544 T1000 536 Q1500 526 2000 540 V620 H-1000 Z" fill="#0e2024"/>
  ${kelp(-160, 60)}${kelp(-140, 40)}${kelp(1150, 70)}${kelp(1170, 46)}${kelp(200, 70)}${kelp(216, 50)}${kelp(470, 60)}${kelp(840, 64)}${kelp(856, 44)}

  <!-- the sharks' nest: a rock arch with sharks circling it -->
  <path d="M400 500 Q410 440 470 436 Q530 440 540 500 Z" fill="#2a2228" ${edge}/>
  <path d="M440 500 Q450 470 470 468 Q490 470 500 500 Z" fill="#120c10"/>
  <g class="sea-circle"><g transform="translate(470 400) scale(.6)">${firaxan()}</g></g>
  <g class="sea-circle is-slow"><g transform="translate(470 360) scale(-.5 .5)">${firaxan()}</g></g>

  <!-- the Selkath survey beacon -->
  <g transform="translate(600 506)">${surveyBeacon({ on: beaconOn })}</g>

  <!-- the Rakatan ruin and its dock -->
  <g>
    <polygon points="700,500 720,300 790,270 860,300 880,500" fill="#2c3234" ${edge}/>
    <polygon points="742,500 750,380 790,362 830,380 838,500" fill="#1d2224" ${edge}/>
    <path d="M720 340 L860 340 M714 420 L866 420" stroke="${LINE}" stroke-width="2"/>
    <rect x="660" y="300" width="70" height="20" fill="#3a4246" ${edge}/>
    <circle cx="660" cy="310" r="22" fill="none" stroke="${solved ? '#7fe6ff' : '#3c6a74'}" stroke-width="6"/>
    <circle cx="660" cy="310" r="22" fill="none" stroke="${LINE}" stroke-width="1.5"/>
  </g>

  <!-- Revan's sub: coming down into the rift, or clamped to the dock -->
  ${solved
    ? `<g transform="translate(592 310) scale(.8)">${submersible({ light: false })}</g>`
    : `<g class="sea-bob"><g transform="translate(260 230) scale(1.1)">${submersible()}</g></g>`}

  ${bubbles}
  <text x="500" y="56" text-anchor="middle" fill="#6f98aa" font-family="Oxanium, sans-serif" font-size="16" letter-spacing="5">MANAAN · THE RIFT</text>`;
}
