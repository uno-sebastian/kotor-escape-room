/**
 * The forge's control chamber: a dark hull, dead consoles in the middle, and
 * a ring of six empty seats around them. A dead Selkath lies on the floor at
 * the left, a corrupted datapad by its hand. Three conduits run along the hull, one per stage of
 * the room, and light up as each stage comes back online; the fourth, round
 * the dais, comes on when the station powers up (`waking`).
 */

import { jediFigure } from './korriban.js';

const edge = 'stroke="#05060a" stroke-width="1.6" stroke-linejoin="round"';

/** One seat, base at (0, 0), facing the viewer when `back` is false. */
function seat({ back }) {
  const chair = back
    ? `<rect x="-20" y="-50" width="40" height="40" rx="5" fill="#1d2129" ${edge}/>
       <rect x="-22" y="-14" width="44" height="10" rx="3" fill="#252a33" ${edge}/>`
    : `<rect x="-22" y="-14" width="44" height="10" rx="3" fill="#252a33" ${edge}/>
       <rect x="-20" y="-54" width="40" height="42" rx="5" fill="#1d2129" ${edge}/>`;
  const legs = '<path d="M-14 -4 V0 M14 -4 V0" stroke="#11141a" stroke-width="4"/>';
  return `<g>${legs}${chair}</g>`;
}

/** Six empty seats on an ellipse round the console. */
function seats(front) {
  const out = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const x = 500 + 250 * Math.cos(a);
    const y = 440 + 62 * Math.sin(a);
    const isFront = Math.sin(a) > 0.2;
    if (isFront !== front) continue;
    const s = 0.8 + 0.3 * ((Math.sin(a) + 1) / 2);
    out.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})">${seat({ back: !isFront })}</g>`);
  }
  return out.join('');
}

/**
 * A dead Selkath explorer, lying on its side with one arm out: a long domed
 * head with a fringe of mouth tendrils under a hood, a dark survey robe,
 * boots, and a datapad under the outstretched hand whose screen still
 * stutters. Head to the left, ground line at y 0. About 210 long.
 */
export function deadSelkath() {
  const SKIN = '#6f8f94';
  const SKIN_DK = '#4d6a70';
  const ROBE = '#3b2f4a';
  const BOOT = '#2a2430';
  return `<g>
    <rect x="24" y="-15" width="58" height="9" rx="4" fill="${SKIN_DK}" ${edge}/>
    <rect x="28" y="-8" width="60" height="9" rx="4" fill="${SKIN}" ${edge}/>
    <rect x="80" y="-20" width="7" height="13" rx="2" fill="${BOOT}" ${edge}/>
    <rect x="86" y="-12" width="7" height="13" rx="2" fill="${BOOT}" ${edge}/>
    <polygon points="-22,-22 30,-20 34,0 -20,1" fill="${ROBE}" ${edge}/>
    <path d="M-20 -12 H30" stroke="#8a6fb0" stroke-width="2" opacity=".7"/>
    <rect x="-94" y="-6" width="80" height="6" rx="3" fill="${SKIN_DK}" ${edge}/>
    <rect x="-44" y="-8" width="34" height="9" rx="3" fill="${ROBE}" ${edge}/>
    <path d="M-30 -24 Q-58 -26 -60 -12 Q-58 0 -30 0 Q-22 -12 -30 -24 Z" fill="${SKIN}" ${edge}/>
    <circle cx="-46" cy="-15" r="3.4" fill="#0e1314"/>
    <path d="M-60 -8 Q-70 -6 -72 2 M-58 -4 Q-66 0 -66 6 M-55 -1 Q-60 4 -58 8" fill="none" stroke="${SKIN_DK}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-20 -22 Q-30 -33 -50 -27 Q-40 -25 -32 -18 L-22 -12 Z" fill="${ROBE}" ${edge}/>
    <rect x="-114" y="-13" width="18" height="12" rx="1.5" fill="#22282a" ${edge}/>
    <rect class="forge-pad-glitch" x="-112" y="-11" width="14" height="8" fill="#9fe8d8"/>
    <ellipse cx="-96" cy="-4" rx="5" ry="3.5" fill="${SKIN}" ${edge}/>
  </g>`;
}

/**
 * You, at the end: a hooded figure in a plain mask, so nobody can say who is
 * under it. White hood and robes, a brown face mask with a T-shaped visor,
 * brown leather over the chest and a leather belt. Feet at (0, 0), about
 * 130 tall, the same build as the Jedi Student.
 */
export function figureMasked() {
  const W = '#e8e4da';
  const W_DK = '#bdb6a6';
  const LEATHER = '#7a5434';
  const LEATHER_DK = '#4e3420';
  const MASK = '#8a6240';
  return `<g>
    <rect x="-14" y="-10" width="12" height="10" rx="2" fill="${LEATHER_DK}" ${edge}/>
    <rect x="2" y="-10" width="12" height="10" rx="2" fill="${LEATHER_DK}" ${edge}/>
    <polygon points="-20,-58 0,-58 0,-9 -25,-9" fill="${W}" ${edge}/>
    <polygon points="0,-58 20,-58 25,-9 0,-9" fill="${W_DK}" ${edge}/>
    <polygon points="-18,-98 18,-98 18,-56 -18,-56" fill="${W}" ${edge}/>
    <path d="M-13 -96 L13 -96 L14 -68 Q0 -62 -14 -68 Z" fill="${LEATHER}" ${edge}/>
    <path d="M-13 -86 H13 M-14 -77 H14 M0 -96 V-65" stroke="${LEATHER_DK}" stroke-width="1.6"/>
    <rect x="-19" y="-62" width="38" height="7" fill="${LEATHER_DK}" ${edge}/>
    <rect x="-5" y="-63.5" width="10" height="10" fill="${LEATHER}" ${edge}/>
    <polygon points="-18,-96 -30,-90 -34,-50 -21,-50 -18,-78" fill="${W_DK}" ${edge}/>
    <polygon points="18,-96 30,-90 34,-50 21,-50 18,-78" fill="${W_DK}" ${edge}/>
    <circle cx="-27" cy="-47" r="4" fill="${LEATHER_DK}" ${edge}/>
    <circle cx="27" cy="-47" r="4" fill="${LEATHER_DK}" ${edge}/>
    <path d="M-24 -92 Q-20 -104 0 -104 Q20 -104 24 -92 Q12 -88 0 -88 Q-12 -88 -24 -92 Z" fill="${W_DK}" ${edge}/>
    <path d="M-15 -100 Q-19 -132 0 -134 Q19 -132 15 -100 Q0 -94 -15 -100 Z" fill="${W}" ${edge}/>
    <ellipse cx="0" cy="-115" rx="9.5" ry="12" fill="#17120d"/>
    <path d="M-7.5 -123 Q0 -126 7.5 -123 L7 -109 Q0 -103 -7 -109 Z" fill="${MASK}" ${edge}/>
    <clipPath id="you-mask-face"><path d="M-7.5 -123 Q0 -126 7.5 -123 L7 -109 Q0 -103 -7 -109 Z"/></clipPath>
    <g clip-path="url(#you-mask-face)">
      <polygon points="-5.5,-118.5 5.5,-118.5 0,-99" fill="#1a1209" fill-opacity=".35"/>
      <rect x="-0.6" y="-119" width="1.2" height="15" fill="#1a1209"/>
    </g>
    <rect x="-8.6" y="-119.6" width="17.2" height="2" fill="#1a1209"/>
  </g>`;
}

/* The innermost archway is a window. A shutter in the colours of the hull fills
   it until the station has power, then slides down (body.is-window-open, set by
   js/finale.js) and shows the stars and the sun the station feeds on. */
const ARCH = 'M280 300 Q320 132 500 132 Q680 132 720 300 L750 620 L250 620 Z';

/* the same sky every time: a small seeded scatter, thicker up the middle */
const STARS = (() => {
  let s = 11;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return Array.from({ length: 130 }, (_, i) => {
    const x = i % 3 ? 275 + rnd() * 450 : 500 + (rnd() - rnd()) * 90;
    const r = 0.35 + rnd() ** 4 * 1.1;
    return `<circle cx="${x.toFixed(1)}" cy="${(134 + rnd() * 185).toFixed(1)}" r="${r.toFixed(2)}" fill="${['#fff', '#cfdcff', '#ffe6c4'][i % 3]}" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`;
  }).join('');
})();

function forgeWindow({ waking, open }) {
  const shutter = `<g class="forge-shutter${open ? ' is-open' : ''}">
      <path d="${ARCH}" fill="url(#forge-hull)"/>
      ${waking ? `<path class="forge-wake-glow" d="${ARCH}" fill="#ff7a2a"/>` : ''}
      ${[182, 232, 282, 332].map((y) => `<path d="M230 ${y} H770" stroke="#05060a" stroke-width="2.5"/><path d="M230 ${y + 2.5} H770" stroke="#1a1f29" stroke-width="1"/>`).join('')}
      <path d="${ARCH}" fill="none" stroke="#232936" stroke-width="10"/>
    </g>`;
  // the sun: a circle of radius 1100 whose top just clears the floor
  return `<g clip-path="url(#forge-arch)">
      ${waking || open ? `<rect x="250" y="120" width="500" height="340" fill="#010103"/>
      ${STARS}
      <circle cx="500" cy="1424" r="1260" fill="url(#forge-sunglow)"/>
      <circle cx="500" cy="1424" r="1100" fill="url(#forge-sunface)"/>
      <g fill="none" stroke-linecap="round">
        <path d="M300 352 Q380 337 450 338 M520 333 Q600 333 660 343" stroke="#fff3cf" stroke-width="2" opacity=".6"/>
        <path d="M350 350 Q420 341 480 344 M560 343 Q640 345 700 358" stroke="#e8501c" stroke-width="2.4" opacity=".5"/>
        <path d="M290 366 Q360 352 430 353 M590 354 Q660 358 712 370" stroke="#ffd98a" stroke-width="3" opacity=".5"/>
      </g>
      <path d="M330 120 L400 120 L300 460 L230 460 Z M418 120 L434 120 L334 460 L318 460 Z" fill="#bcd0ff" opacity=".035"/>` : ''}
      ${shutter}
    </g>`;
}

/** The chamber. `lit` is how many stages are online (0–3); `waking` plays the station powering up; `open` leaves the window uncovered. */
export function forgeChamber({ lit = 0, waking = false, open = false } = {}) {
  const ON = '#ff9a3c';
  if (waking) lit = 4;
  const conduit = (i, d) => `<path d="${d}" fill="none" stroke="${i < lit ? ON : '#1a1d24'}" stroke-width="${i < lit ? 5 : 4}"${i < lit ? ` class="forge-conduit${waking ? ' is-waking' : ''}" pathLength="1" style="--i:${i}"` : ''}/>`;
  return `
    <defs>
      <linearGradient id="forge-hull" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="620">
        <stop offset="0" stop-color="#0d1016"/><stop offset=".6" stop-color="#090b10"/><stop offset="1" stop-color="#040508"/>
      </linearGradient>
      <radialGradient id="forge-pool" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${lit ? '#ff7a2a' : '#7a8aa8'}" stop-opacity="${lit ? 0.12 + lit * 0.04 : 0.08}"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="forge-arch"><path d="M280 300 Q320 132 500 132 Q680 132 720 300 L734 450 L266 450 Z"/></clipPath>
      <radialGradient id="forge-sunglow" gradientUnits="userSpaceOnUse" cx="500" cy="1424" r="1260">
        <stop offset=".873" stop-color="#ff9a30" stop-opacity=".95"/><stop offset=".895" stop-color="#f07a1c" stop-opacity=".55"/>
        <stop offset=".935" stop-color="#b8560f" stop-opacity=".2"/><stop offset="1" stop-color="#5a2a08" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="forge-sunface" gradientUnits="userSpaceOnUse" cx="500" cy="1424" r="1100">
        <stop offset=".95" stop-color="#ff6a1c"/><stop offset=".975" stop-color="#ff8f2c"/><stop offset=".992" stop-color="#ffc46a"/><stop offset="1" stop-color="#fff0c8"/>
      </radialGradient>
      <radialGradient id="forge-sunspill" cx="50%" cy="0%" r="90%">
        <stop offset="0" stop-color="#ff9a3c" stop-opacity=".42"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="-1000" width="3000" height="620" fill="url(#forge-hull)"/>
    ${waking ? '<rect class="forge-wake-glow" x="-1000" width="3000" height="620" fill="#ff7a2a"/>' : ''}

    ${forgeWindow({ waking, open })}

    <!-- hull ribs, curving in overhead -->
    ${[-3, -2, -1, 0, 1, 2, 3].map((k) => {
      const inset = 40 + k * 70;
      const top = 30 + k * 34;
      return `<path d="M${inset} 620 L${inset + 30} 300 Q${inset + 70} ${top} 500 ${top} Q${1000 - inset - 70} ${top} ${1000 - inset - 30} 300 L${1000 - inset} 620"
        fill="none" stroke="#151922" stroke-width="${16 - k * 3}"/>`;
    }).join('')}

    <!-- three conduits along the hull, one per stage, and one round the dais -->
    ${conduit(0, 'M250 150 Q500 70 750 150')}
    ${conduit(1, 'M120 330 L235 300 M880 330 L765 300')}
    ${conduit(2, 'M90 470 L215 420 M910 470 L785 420')}
    ${conduit(3, 'M330 545 Q500 585 670 545')}

    <!-- the floor and the dais -->
    <rect y="470" x="-1000" width="3000" height="150" fill="#06070a" opacity=".6"/>
    <ellipse cx="500" cy="450" rx="330" ry="96" fill="#0c0e13" stroke="#1c2029" stroke-width="3"/>
    <ellipse cx="500" cy="450" rx="330" ry="96" fill="url(#forge-pool)"/>
    ${waking || open ? `<ellipse class="forge-sunspill${open ? ' is-open' : ''}" cx="500" cy="450" rx="330" ry="96" fill="url(#forge-sunspill)"/>` : ''}

    ${seats(false)}

    <!-- the console: dead screens round a squat core -->
    <g transform="translate(500 452)">
      <path d="M-70 0 L-58 -64 L58 -64 L70 0 Z" fill="#171a21" ${edge}/>
      <path d="M-58 -64 L-40 -84 L40 -84 L58 -64 Z" fill="#20242d" ${edge}/>
      ${[-38, 0, 38].map((x, k) => `<rect x="${x - 14}" y="-56" width="28" height="18" rx="2" fill="${waking ? '#ff9a3c' : lit ? '#3a1c0c' : '#0a0c10'}"${waking ? ` class="forge-screen-on" style="--i:${k}"` : ''} stroke="#2a2f3a" stroke-width="1.4"/>`).join('')}
      <circle cx="0" cy="-20" r="9" fill="${lit ? '#ff9a3c' : '#14171d'}" opacity="${lit ? 0.4 + lit * 0.12 : 1}" stroke="#2a2f3a" stroke-width="1.4"/>
    </g>

    ${seats(true)}

    <!-- a dead Selkath on the floor at the left, its datapad still flickering -->
    <g transform="translate(175 532) scale(1.4)">${deadSelkath()}</g>

    <!-- the Jedi Student, hanging back at the edge of the light -->
    <g class="forge-jedi" transform="translate(840 540) scale(1.35)">
      <ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity=".5"/>
      ${jediFigure()}
    </g>

    <text x="500" y="62" text-anchor="middle" fill="#4a5266" font-family="Oxanium, sans-serif" font-size="17" letter-spacing="7">THE STATION · CONTROL CHAMBER</text>`;
}
