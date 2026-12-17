/**
 * Shared Kashyyyk art, used by the room scene and the puzzle overlay.
 * Same plain style as Dantooine and Tatooine: a few flat shapes in two or
 * three tones each, a dark outline, no fine detail. Original drawings, made
 * to fit the room rather than copied from anywhere.
 */

const LINE = '#0b100f';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;

/**
 * The Rakatan hologram: a head and upper chest only, cyan and see-through,
 * with scanlines. A tall smooth dome of a head, wide-set eyes on small side
 * bumps, a small mouth. Drawn with the bottom of the chest at (0, 0); about
 * 170 tall and 120 wide. `key` keeps its gradient ids apart when the
 * hologram is on the page more than once.
 */
export function hologram(key = 'h') {
  const head = 'M0 -170 Q23 -169 25 -132 Q25 -101 12 -87 Q0 -80 -12 -87 Q-25 -101 -25 -132 Q-23 -169 0 -170 Z';
  const chest = 'M-60 0 L-56 -38 Q-50 -62 -20 -66 L20 -66 Q50 -62 56 -38 L60 0 Z';
  return `<g class="holo-fig">
    <defs>
      <linearGradient id="holo-fill-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ff0ff" stop-opacity=".5"/>
        <stop offset=".72" stop-color="#8ff0ff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#8ff0ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="holo-line-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8fbff"/>
        <stop offset=".75" stop-color="#d8fbff" stop-opacity=".7"/>
        <stop offset="1" stop-color="#d8fbff" stop-opacity="0"/>
      </linearGradient>
      <pattern id="holo-scan-${key}" width="6" height="5" patternUnits="userSpaceOnUse">
        <rect width="6" height="1.6" fill="#e8fdff" opacity=".28"/>
      </pattern>
      <clipPath id="holo-clip-${key}"><path d="${chest}"/><rect x="-10" y="-82" width="20" height="18"/><path d="${head}"/></clipPath>
    </defs>
    <g fill="url(#holo-fill-${key})" stroke="url(#holo-line-${key})" stroke-width="2" stroke-linejoin="round">
      <path d="${chest}"/>
      <rect x="-10" y="-82" width="20" height="18"/>
      <ellipse cx="-27" cy="-112" rx="9" ry="7"/>
      <ellipse cx="27" cy="-112" rx="9" ry="7"/>
      <path d="${head}"/>
    </g>
    <g fill="none" stroke="#d8fbff" stroke-width="1.6" stroke-linecap="round" opacity=".85">
      <path d="M-20 -66 L0 -40 L20 -66"/>
      <path d="M-14 -124 Q0 -129 14 -124"/>
      <path d="M-6 -95 Q0 -92 6 -95"/>
    </g>
    <ellipse cx="-29" cy="-112" rx="3.2" ry="2.4" fill="#0a3a44"/>
    <ellipse cx="29" cy="-112" rx="3.2" ry="2.4" fill="#0a3a44"/>
    <rect x="-64" y="-172" width="128" height="172" fill="url(#holo-scan-${key})" clip-path="url(#holo-clip-${key})"/>
  </g>`;
}

/** The emitter pad the hologram floats over, centred on (0, 0). `on` lights its rim. */
export function holoPad({ on = true } = {}) {
  return `<g>
    <ellipse cx="0" cy="6" rx="64" ry="15" fill="#151a1b" ${edge}/>
    <ellipse cx="0" cy="0" rx="58" ry="12" fill="#2b3234" ${edge}/>
    <ellipse cx="0" cy="-1" rx="36" ry="7" fill="${on ? '#7fe6ff' : '#1d2224'}" opacity="${on ? 0.55 : 1}"/>
  </g>`;
}

/**
 * A dead Czerka surveyor, lying on their side in the grass with one arm out.
 * The datapad is still in that hand, its screen blinking faintly. Head to the
 * left, drawn with the ground line at y 0. About 150 long.
 */
export function deadSurveyor() {
  return `<g>
    <rect x="22" y="-16" width="56" height="9" rx="3" fill="#465560" ${edge}/>
    <rect x="26" y="-8" width="62" height="9" rx="3" fill="#3c4952" ${edge}/>
    <rect x="80" y="-10" width="12" height="11" rx="2" fill="#2a2420" ${edge}/>
    <polygon points="-24,-20 26,-22 28,-2 -22,0" fill="#5d6f7a" ${edge}/>
    <polygon points="-24,-20 -6,-21 -22,-6" fill="#7a5a2a" ${edge}/>
    <rect x="-20" y="-11" width="44" height="4" fill="#d8a23a" ${edge}/>
    <circle cx="-34" cy="-10" r="10" fill="#4a3a2c" ${edge}/>
    <path d="M-44 -12 Q-42 -22 -32 -21 L-26 -16" fill="#5d6f7a" ${edge}/>
    <rect x="-70" y="-6" width="40" height="7" rx="3" fill="#5d6f7a" ${edge}/>
    <rect x="-84" y="-9" width="16" height="11" rx="1.5" fill="#22282a" ${edge}/>
    <rect class="kas-pad-blink" x="-82" y="-7" width="12" height="7" fill="#9fe8b0"/>
  </g>`;
}

/**
 * The forest floor, the Shadowlands: huge redwood trunks going up out of the
 * frame, fog, a little cold light from very far above, grass, and the
 * Rakatan machine in a clearing: a low ribbed dome, a pillar of small lights
 * and the emitter pad. `solved` switches the hologram off. The floor line is
 * about y 470.
 */
export function shadowlands({ solved = false } = {}) {
  // a trunk going up out of the top of the frame, with a root flare at the foot
  const trunk = (x, w, fill, bark) => `<g>
    <path d="M${x} 0 H${x + w} V${430} Q${x + w + 8} 462 ${x + w + 34} 474 H${x - 34} Q${x - 8} 462 ${x} 430 Z" fill="${fill}" ${edge}/>
    ${bark ? [0.25, 0.5, 0.75].map((k) => `<path d="M${x + w * k} 0 V${440}" stroke="${bark}" stroke-width="3"/>`).join('') : ''}
  </g>`;
  // grass: little fans of blades, placed by a fixed pattern so the scene never changes
  const tuft = (x, y, s = 1) => `<path d="M${x} ${y} l${-5 * s} ${-14 * s} M${x} ${y} l${1 * s} ${-19 * s} M${x} ${y} l${6 * s} ${-13 * s}" stroke="#2c3a2e" stroke-width="2" stroke-linecap="round"/>`;
  const tufts = Array.from({ length: 138 }, (_, i) => {
    const x = ((i * 211 + 37) % 3000) - 1000;   // across the wings too
    const y = 478 + ((i * 53) % 130);
    return tuft(x, y, 0.8 + ((i * 7) % 5) / 10);
  }).join('');
  const light = (i, y) => `<rect class="kas-light" style="animation-delay:${i * 0.6}s" x="-4" y="${y}" width="8" height="5" rx="1" fill="#e8d27a" ${edge}/>`;

  return `
  <defs>
    <linearGradient id="kas-air" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1c2a2a"/><stop offset="1" stop-color="#0d1312"/>
    </linearGradient>
    <linearGradient id="kas-shaft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d6eadf" stop-opacity=".14"/><stop offset="1" stop-color="#d6eadf" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="kas-mist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fa8a2" stop-opacity="0"/><stop offset=".5" stop-color="#8fa8a2" stop-opacity=".12"/>
      <stop offset="1" stop-color="#8fa8a2" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="-1000" width="3000" height="620" fill="url(#kas-air)"/>

  <!-- far trunks, faded by the fog -->
  ${trunk(-620, 80, '#1f2a28')}${trunk(-300, 60, '#1f2a28')}${trunk(1230, 70, '#1f2a28')}${trunk(1560, 90, '#1f2a28')}${trunk(150, 70, '#1f2a28')}${trunk(560, 90, '#1f2a28')}${trunk(780, 60, '#1f2a28')}
  <!-- cold light, a long way down from the canopy -->
  <polygon points="440,0 500,0 600,470 360,470" fill="url(#kas-shaft)"/>
  <polygon points="700,0 730,0 790,470 660,470" fill="url(#kas-shaft)" opacity=".7"/>
  <rect class="kas-fog" x="-1060" y="330" width="3120" height="130" fill="url(#kas-mist)"/>

  <!-- the ground -->
  <rect y="466" x="-1000" width="3000" height="154" fill="#151c17"/>
  <path d="M-1000 496 Q-500 508 0 500 Q260 486 520 502 T1000 494 Q1500 484 2000 500 V620 H-1000 Z" fill="#121813"/>

  <!-- the giant redwoods, framing the clearing -->
  ${trunk(-470, 130, '#3a2620', '#2a1a16')}${trunk(1380, 150, '#3a2620', '#2a1a16')}
  ${trunk(-30, 150, '#3a2620', '#2a1a16')}
  ${trunk(890, 140, '#3a2620', '#2a1a16')}
  ${trunk(660, 54, '#2e211c', '#231814')}
  <!-- vines hanging down from somewhere far above -->
  <path d="M190 0 Q196 90 186 170 M250 0 Q244 60 252 120 M620 0 Q628 110 616 210 M840 0 Q846 70 838 130 M-180 0 Q-174 100 -184 190 M1180 0 Q1188 80 1176 160" fill="none" stroke="#283626" stroke-width="3"/>

  <!-- the machine: a low ribbed dome, a pillar of lights, and the emitter pad -->
  <g>
    <path d="M330 470 Q330 352 482 344 Q630 350 650 470 Z" fill="#2c3234" ${edge}/>
    <path d="M356 420 Q484 392 626 420 M346 446 Q486 420 640 446" fill="none" stroke="${LINE}" stroke-width="2"/>
    <path d="M360 470 V452 H632 V470" fill="#7d8a88" opacity=".55" ${edge}/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${372 + i * 19} 454 V468" stroke="${LINE}" stroke-width="2"/>`).join('')}
    <polygon points="340,470 344,226 380,222 384,470" fill="#363d3f" ${edge}/>
    <g transform="translate(362 0)">${[250, 284, 318, 352, 386].map((y, i) => light(i, y)).join('')}</g>
    <g transform="translate(262 462)">${holoPad({ on: !solved })}</g>
    ${solved ? '' : `<polygon points="232,460 292,460 316,290 208,290" fill="#7fe6ff" opacity=".06"/>
    <g class="holo-float" transform="translate(262 438) scale(.78)">${hologram('scene')}</g>`}
  </g>

  <!-- the dead Czerka surveyor, half in the grass -->
  <g transform="translate(760 548) scale(1.5)">${deadSurveyor()}</g>

  ${tufts}
  <rect class="kas-fog" x="-1060" y="540" width="3120" height="90" fill="url(#kas-mist)" opacity=".7"/>

  <text x="500" y="56" text-anchor="middle" fill="#6f8a84" font-family="Oxanium, sans-serif" font-size="16" letter-spacing="5">KASHYYYK · THE SHADOWLANDS</text>`;
}
