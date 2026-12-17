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

let jediCount = 0;   // unique clip ids when the figure is drawn more than once

/**
 * The Jedi who came with you: tall, broad, bald, pale. A lilac-grey mark on
 * each side of the crown (none in the middle): a block with flared feet, plus
 * a short slanted bar at the temple. Mirrored left and right. No robe: a fitted dark-grey suit, close top and trousers, with a
 * high gold collar and shoulder guards, gold cuffs and a gold belt. A datapad
 * glows in his right hand. About 126 tall.
 */
export function jediFigure() {
  const GOLD = '#c89a3a';
  const GOLD_DK = '#8a6422';
  const SUIT = '#3a3e46';
  const SUIT_DK = '#2c2f36';
  const SKIN = '#d8cfc6';
  const MARK = '#8e92c4';
  const clip = `jedi-head-${++jediCount}`;
  // one side of the head mark (the left; the right is its mirror): a tall
  // block from the crown, two triangles flaring out at its foot, and a short
  // slanted bar at the temple. The head circle masks the parts that overhang.
  const side = `<rect x="-5.93" y="-130" width="3.67" height="12.41"/>
      <polygon points="-7,-117.59 -4.98,-121.26 -2.91,-117.59"/>
      <polygon points="-4.63,-117.59 -2.59,-121.26 -0.54,-117.59"/>
      <polygon points="-11.96,-120.7 -10.45,-121.47 -8.17,-116.82 -9.59,-116.3"/>`;
  return `<g>
    <rect x="-14" y="-10" width="12" height="10" rx="2" fill="#24262c" ${edge}/>
    <rect x="2" y="-10" width="12" height="10" rx="2" fill="#24262c" ${edge}/>
    <polygon points="-16,-56 -1,-56 -2,-10 -13,-10" fill="${SUIT}" ${edge}/>
    <polygon points="1,-56 16,-56 13,-10 2,-10" fill="${SUIT_DK}" ${edge}/>
    <polygon points="-18,-96 18,-96 17,-54 -17,-54" fill="${SUIT}" ${edge}/>
    <path d="M0 -88 V-58" stroke="${SUIT_DK}" stroke-width="2"/>
    <rect x="-18" y="-60" width="36" height="6" fill="${GOLD_DK}" ${edge}/>
    <rect x="-5" y="-61" width="10" height="8" fill="${GOLD}" ${edge}/>
    <polygon points="-18,-94 -27,-90 -29,-52 -21,-52 -18,-78" fill="${SUIT}" ${edge}/>
    <polygon points="18,-94 27,-90 29,-60 21,-60 18,-78" fill="${SUIT}" ${edge}/>
    <rect x="-30" y="-60" width="10" height="8" fill="${GOLD}" ${edge}/>
    <rect x="20" y="-68" width="10" height="8" fill="${GOLD}" ${edge}/>
    <circle cx="-25" cy="-48" r="4" fill="${SKIN}" ${edge}/>
    <circle cx="25" cy="-56" r="4" fill="${SKIN}" ${edge}/>
    <rect x="22" y="-72" width="14" height="18" rx="2" fill="#2a3436" ${edge} transform="rotate(14 29 -63)"/>
    <rect class="tomb-pad-glow" x="25" y="-69" width="8" height="11" fill="#6ee6e0" transform="rotate(14 29 -63)"/>
    <path d="M-24 -92 L-14 -100 L14 -100 L24 -92 L14 -88 L-14 -88 Z" fill="${GOLD}" ${edge}/>
    <rect x="-8" y="-106" width="16" height="10" fill="${GOLD}" ${edge}/>
    <circle cx="0" cy="-116" r="11.5" fill="${SKIN}" ${edge}/>
    <clipPath id="${clip}"><circle cx="0" cy="-116" r="11.5"/></clipPath>
    <g clip-path="url(#${clip})" fill="${MARK}">
      ${side}
      <g transform="scale(-1 1)">${side}</g>
    </g>
    <circle cx="0" cy="-116" r="11.5" fill="none" ${edge}/>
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

/**
 * The Valley of the Dark Lords at dusk: a gold sky with long dark clouds,
 * flat cracked ground, and a straight road running to one vanishing point
 * on the horizon, where the great tomb stands with its sealed door. Giant
 * worn statues line the road in pairs, mirrored on both sides, shrinking
 * toward the tomb. The Jedi stands on the road in the foreground. `solved`
 * opens the door and lights it. The horizon is at y 330.
 */
export function valley({ solved = false } = {}) {
  const VX = 500;
  const VY = 330;
  // depth s: 0 at the vanishing point, about 2.2 at the bottom edge
  const at = (s) => VY + 130 * s;
  const dust = Array.from({ length: 10 }, (_, i) => {
    const x = (i * 191 + 40) % 1000;
    const y = 450 + ((i * 61) % 140);
    return `<ellipse class="kor-dust" style="animation-delay:${(i % 5) * 1.3}s" cx="${x}" cy="${y}" rx="${30 + (i % 4) * 12}" ry="3" fill="#f0c878" opacity=".14"/>`;
  }).join('');
  const cracks = [
    'M40 560 L100 548 L130 566 L190 556', 'M860 600 L910 586 L940 598', 'M720 470 L760 462 L790 476',
    'M60 470 L110 462 L136 474', 'M430 600 L470 590 L500 602', 'M520 500 L556 494',
  ].map((d) => `<path d="${d}" fill="none" stroke="#4a3220" stroke-width="1.5" opacity=".7"/>`).join('');
  const rock = (x, y, sc) => `<path transform="translate(${x} ${y}) scale(${sc})" d="M-16 0 L-12 -10 L2 -14 L14 -6 L16 0 Z" fill="#5a4028" ${edge}/>`;

  // the statues, back to front, each pair mirrored across the road
  const depths = [0.16, 0.26, 0.42, 0.66, 1.02, 1.55, 2.3];
  const giants = depths.map((d) => {
    const y = at(d).toFixed(1);
    const dx = (150 * d).toFixed(1);
    const k = (1.55 * d).toFixed(3);
    return `<g transform="translate(${VX - dx} ${y}) scale(${k})">${giant()}</g>
    <g transform="translate(${VX + Number(dx)} ${y}) scale(-${k} ${k})">${giant()}</g>`;
  }).join('');

  // the road, from the vanishing point to the bottom edge
  const edgeS = (620 - VY) / 130;
  const half = 62 * edgeS;

  return `
  <defs>
    <linearGradient id="kor-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a2c18"/><stop offset=".55" stop-color="#c07a30"/><stop offset="1" stop-color="#f4cc70"/>
    </linearGradient>
    <linearGradient id="kor-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a7448"/><stop offset="1" stop-color="#5e4228"/>
    </linearGradient>
    <linearGradient id="kor-road" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c49a62"/><stop offset="1" stop-color="#8a6640"/>
    </linearGradient>
    <radialGradient id="kor-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff0b8" stop-opacity=".8"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="kor-door" cx="50%" cy="80%" r="70%">
      <stop offset="0" stop-color="#ff7a4a" stop-opacity=".95"/><stop offset="1" stop-color="#ff5a3a" stop-opacity=".2"/>
    </radialGradient>
  </defs>
  <rect x="-1000" width="3000" height="340" fill="url(#kor-sky)"/>
  <ellipse cx="${VX}" cy="290" rx="260" ry="110" fill="url(#kor-sun)"/>

  <!-- long clouds, dark above and lit along the bottom -->
  <path d="M60 90 Q240 60 460 84 Q330 104 120 110 Z" fill="#3a2414" opacity=".55"/>
  <path d="M540 120 Q740 92 960 118 Q800 138 580 138 Z" fill="#3a2414" opacity=".45"/>
  <path d="M-520 110 Q-300 80 -60 104 Q-240 126 -480 128 Z" fill="#3a2414" opacity=".5"/>
  <path d="M1100 80 Q1330 56 1560 84 Q1380 102 1140 100 Z" fill="#3a2414" opacity=".5"/>
  <path d="M120 200 Q270 186 400 202 Q300 212 140 212 Z" fill="#ffe0a0" opacity=".35"/>
  <path d="M600 196 Q740 182 880 198 Q760 208 620 208 Z" fill="#ffe0a0" opacity=".3"/>

  <!-- far hills -->
  <path d="M-1000 330 L-860 306 L-700 320 L-540 292 L-380 314 L-200 298 L-80 318 L0 330 L90 300 L200 318 L320 296 L400 312 L600 312 L700 298 L820 318 L1000 296 L1140 316 L1300 290 L1460 312 L1640 296 L1800 318 L2000 300 V340 H-1000 Z" fill="#7a5030"/>

  <!-- the great tomb, at the end of the road -->
  <g>
    <polygon points="404,331 412,246 588,246 596,331" fill="#7a5034" ${edge}/>
    <polygon points="430,246 440,214 560,214 570,246" fill="#6a442a" ${edge}/>
    <polygon points="456,214 466,192 534,192 544,214" fill="#5a3a24" ${edge}/>
    <path d="M412 262 H588 M408 300 H592" stroke="#5a3a24" stroke-width="3"/>
    <path d="M444 234 L452 226 L460 234 L468 226 L476 234 L484 226 L492 234 L500 226 L508 234 L516 226 L524 234 L532 226 L540 234 L548 226 L556 234" fill="none" stroke="#4a2e1a" stroke-width="2"/>
    <polygon points="482,331 482,276 518,276 518,331" fill="${solved ? '#160806' : '#3a2416'}" ${edge}/>
    ${solved
      ? `<polygon points="482,331 482,276 518,276 518,331" fill="url(#kor-door)"/>
         <polygon points="482,331 518,331 600,420 400,420" fill="#ff7a4a" opacity=".16"/>`
      : `<path d="M500 278 V329" stroke="#b0302a" stroke-width="2.5"/>
         <circle cx="500" cy="302" r="8" fill="none" stroke="#b0302a" stroke-width="2.5"/>`}
  </g>

  <!-- the ground and the road -->
  <rect y="330" x="-1000" width="3000" height="290" fill="url(#kor-ground)"/>
  <polygon points="${VX - 4},${VY} ${VX + 4},${VY} ${VX + half},620 ${VX - half},620" fill="url(#kor-road)"/>
  <path d="M${VX - 4} ${VY} L${VX - half} 620 M${VX + 4} ${VY} L${VX + half} 620" stroke="#5e4228" stroke-width="2"/>
  ${cracks}
  ${rock(-200, 440, 1.8)}${rock(-520, 380, 1)}${rock(1180, 470, 2)}${rock(1460, 390, 1.1)}${rock(90, 400, 1.4)}${rock(930, 420, 1.6)}${rock(800, 360, .8)}

  <!-- the giant statues, in mirrored pairs down the road -->
  ${giants}

  <!-- the Jedi, with his datapad -->
  <g transform="translate(430 600) scale(1.3)">${jediFigure()}</g>

  ${dust}
  <text x="500" y="44" text-anchor="middle" fill="#f4d8a0" font-family="Oxanium, sans-serif" font-size="16" letter-spacing="5" opacity=".75">KORRIBAN · VALLEY OF THE DARK LORDS</text>`;
}
