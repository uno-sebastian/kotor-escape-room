/**
 * The forge's control chamber: a dark hull, dead consoles in the middle, and
 * a ring of six seats around them. Five hold what is left of their last crew;
 * the front one is empty. Three conduits run along the hull, one per stage of
 * the room, and light up as each stage comes back online; the fourth, round
 * the dais, comes on when the station powers up (`waking`).
 */

import { jediFigure } from './korriban.js';

const edge = 'stroke="#05060a" stroke-width="1.6" stroke-linejoin="round"';

/** One seat, base at (0, 0), facing the viewer when `back` is false. */
function seat({ taken, back }) {
  const chair = back
    ? `<rect x="-20" y="-50" width="40" height="40" rx="5" fill="#1d2129" ${edge}/>
       <rect x="-22" y="-14" width="44" height="10" rx="3" fill="#252a33" ${edge}/>`
    : `<rect x="-22" y="-14" width="44" height="10" rx="3" fill="#252a33" ${edge}/>
       <rect x="-20" y="-54" width="40" height="42" rx="5" fill="#1d2129" ${edge}/>`;
  const legs = '<path d="M-14 -4 V0 M14 -4 V0" stroke="#11141a" stroke-width="4"/>';
  // what is left of the crew: a slumped heap of grey cloth and a skull
  const crew = taken ? `
    <path d="M-17 -12 Q-19 -34 -8 -40 L8 -40 Q19 -34 17 -12 Z" fill="#4a4640" opacity=".85" ${edge}/>
    <circle cx="${back ? 0 : 3}" cy="-46" r="8" fill="#b9b19c" ${edge}/>
    ${back ? '' : '<circle cx="0" cy="-47" r="1.8" fill="#151310"/><circle cx="6" cy="-47" r="1.8" fill="#151310"/>'}
    <path d="M-17 -12 Q-4 -8 17 -12" stroke="#6b665c" stroke-width="1" fill="none" opacity=".6"/>` : '';
  // seen from behind, the backrest hides most of whoever sits there
  return back ? `<g>${legs}${crew}${chair}</g>` : `<g>${legs}${chair}${crew}</g>`;
}

/** Seats on an ellipse round the console; index 3 is the front one, and empty. */
function seats(front) {
  const out = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const x = 500 + 250 * Math.cos(a);
    const y = 440 + 62 * Math.sin(a);
    const isFront = Math.sin(a) > 0.2;
    if (isFront !== front) continue;
    const s = 0.8 + 0.3 * ((Math.sin(a) + 1) / 2);
    out.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})">${seat({ taken: i !== 3, back: !isFront })}</g>`);
  }
  return out.join('');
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

/** The chamber. `lit` is how many stages are online (0–3); `waking` plays the station powering up. */
export function forgeChamber({ lit = 0, waking = false } = {}) {
  const ON = '#ff9a3c';
  if (waking) lit = 4;
  const conduit = (i, d) => `<path d="${d}" fill="none" stroke="${i < lit ? ON : '#1a1d24'}" stroke-width="${i < lit ? 5 : 4}"${i < lit ? ` class="forge-conduit${waking ? ' is-waking' : ''}" pathLength="1" style="--i:${i}"` : ''}/>`;
  return `
    <defs>
      <linearGradient id="forge-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0d1016"/><stop offset=".6" stop-color="#090b10"/><stop offset="1" stop-color="#040508"/>
      </linearGradient>
      <radialGradient id="forge-pool" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${lit ? '#ff7a2a' : '#7a8aa8'}" stop-opacity="${lit ? 0.12 + lit * 0.04 : 0.08}"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1000" height="620" fill="url(#forge-hull)"/>
    ${waking ? '<rect class="forge-wake-glow" width="1000" height="620" fill="#ff7a2a"/>' : ''}

    <!-- hull ribs, curving in overhead -->
    ${[0, 1, 2, 3].map((k) => {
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
    <rect y="470" width="1000" height="150" fill="#06070a" opacity=".6"/>
    <ellipse cx="500" cy="450" rx="330" ry="96" fill="#0c0e13" stroke="#1c2029" stroke-width="3"/>
    <ellipse cx="500" cy="450" rx="330" ry="96" fill="url(#forge-pool)"/>

    ${seats(false)}

    <!-- the console: dead screens round a squat core -->
    <g transform="translate(500 452)">
      <path d="M-70 0 L-58 -64 L58 -64 L70 0 Z" fill="#171a21" ${edge}/>
      <path d="M-58 -64 L-40 -84 L40 -84 L58 -64 Z" fill="#20242d" ${edge}/>
      ${[-38, 0, 38].map((x, k) => `<rect x="${x - 14}" y="-56" width="28" height="18" rx="2" fill="${waking ? '#ff9a3c' : lit ? '#3a1c0c' : '#0a0c10'}"${waking ? ` class="forge-screen-on" style="--i:${k}"` : ''} stroke="#2a2f3a" stroke-width="1.4"/>`).join('')}
      <circle cx="0" cy="-20" r="9" fill="${lit ? '#ff9a3c' : '#14171d'}" opacity="${lit ? 0.4 + lit * 0.12 : 1}" stroke="#2a2f3a" stroke-width="1.4"/>
    </g>

    ${seats(true)}

    <!-- the Jedi Student, hanging back at the edge of the light -->
    <g class="forge-jedi" transform="translate(840 540) scale(1.35)">
      <ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity=".5"/>
      ${jediFigure()}
    </g>

    <text x="500" y="62" text-anchor="middle" fill="#4a5266" font-family="Oxanium, sans-serif" font-size="17" letter-spacing="7">THE STATION · CONTROL CHAMBER</text>`;
}
