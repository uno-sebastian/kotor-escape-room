/**
 * Shared Dantooine ruin art, used by the room scene and the puzzle overlay.
 * Each shape is an SVG group drawn with its base at (0, 0), so callers place
 * and scale it with a transform. Flat fills only (no gradient ids), so the
 * same shape can appear several times on one page.
 */

const LINE = '#151413';

/* one row of glowing glyphs on a small screen: arcs, bars and dots */
const GLYPHS = [
  (w, h) => `<path d="M${w * .25} ${h * .75} A${w * .3} ${w * .3} 0 0 1 ${w * .75} ${h * .4}"/><path d="M${w * .5} ${h * .3} V${h * .8}"/>`,
  (w, h) => `<path d="M${w * .2} ${h * .3} H${w * .8} M${w * .2} ${h * .5} H${w * .65} M${w * .2} ${h * .7} H${w * .8}"/>`,
  (w, h) => `<circle cx="${w / 2}" cy="${h * .55}" r="${Math.min(w, h) * .22}"/><path d="M${w / 2} ${h * .2} V${h * .35}"/>`,
  (w, h) => `<path d="M${w * .2} ${h * .3} H${w * .5} V${h * .7} H${w * .8} M${w * .7} ${h * .3} H${w * .8}"/>`,
];

/* a glyph screen set into the stone: dark glass, a bright rim and a glyph */
function screenPanel(x, y, w, h, glyph, on) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-1.4" y="-1.4" width="${w + 2.8}" height="${h + 2.8}" fill="${LINE}"/>
    <rect width="${w}" height="${h}" fill="${on ? '#062522' : '#0a0c0b'}"/>
    ${on ? `<rect width="${w}" height="${h}" fill="#5fd6c4" opacity=".12"/>` : ''}
    <g fill="none" stroke="${on ? '#8ff0e0' : '#26302e'}" stroke-width="1.2" stroke-linecap="round">${GLYPHS[glyph % GLYPHS.length](w, h)}</g>
  </g>`;
}

/**
 * An ancient console: a fan-shaped stone shell, open toward the viewer and
 * raised into a horn at each end, with a row of glyph screens set into its
 * inner wall, on an open, inverted-trapezoid frame stand. It is turned a
 * little toward the middle of the room; `mirror` flips it for the right side.
 *   screen: 'on'  — the screens glow, the console is waiting
 *           'off' — dark, the console is done
 * Base at (0, 0), about 140 units tall and 120 wide.
 */
export function ruinConsole({ screen = 'on', mirror = false } = {}) {
  const on = screen === 'on';
  const stone = { lit: '#8d856f', mid: '#6c6553', dark: '#45402f', deep: '#2a2720' };
  const vents = (x, dir) => [0, 6, 12].map((dy) =>
    `<path d="M${x} ${-110 + dy} l${dir * 7} ${-2}" />`).join('');
  return `<g transform="${mirror ? 'scale(-1 1) ' : ''}skewY(-6)">
    <!-- stand: an open frame, wide under the shell and narrow at the foot -->
    <path d="M-30 -62 L-22 -62 L-6 -9 L-12 -9 Z" fill="${stone.dark}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M30 -62 L22 -62 L6 -9 L12 -9 Z" fill="${stone.mid}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M-15 -10 H15 L13 0 H-13 Z" fill="${stone.mid}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M-13 -7 H13" stroke="${stone.lit}" stroke-width="1" opacity=".6"/>
    <!-- underside of the shell -->
    <path d="M-42 -84 Q0 -60 42 -84 L30 -62 Q0 -48 -30 -62 Z" fill="${stone.deep}" stroke="${LINE}" stroke-width="1.3"/>
    <!-- outer flanks of the horns -->
    <path d="M-60 -137 L-53 -135 L-43 -86 L-49 -80 Z" fill="${stone.dark}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M60 -137 L53 -135 L43 -86 L49 -80 Z" fill="${stone.dark}" stroke="${LINE}" stroke-width="1.3"/>
    <!-- inner wall of the bowl, where the screens sit -->
    <path d="M-53 -135 Q0 -99 53 -135 L43 -86 Q0 -66 -43 -86 Z" fill="${stone.lit}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M-53 -135 Q0 -99 53 -135" fill="none" stroke="#a69d85" stroke-width="1.6"/>
    <!-- top edge of the shell, horn to horn -->
    <path d="M-60 -137 L-53 -135 Q0 -99 53 -135 L60 -137 Q0 -103 -60 -137 Z" fill="${stone.mid}" stroke="${LINE}" stroke-width="1.1"/>
    <!-- vent slits on the inner flanks -->
    <g stroke="${stone.deep}" stroke-width="1.6" stroke-linecap="round">${vents(-43, 1)}${vents(43, -1)}</g>
    <!-- glyph screens: three along the top, a ledge, two below -->
    ${on ? '<ellipse cx="0" cy="-100" rx="34" ry="16" fill="#5fd6c4" opacity=".14"/>' : ''}
    ${screenPanel(-31, -118, 14, 12, 0, on)}
    ${screenPanel(-7, -114, 14, 12, 1, on)}
    ${screenPanel(17, -118, 14, 12, 0, on)}
    <path d="M-30 -97 Q0 -93 30 -97 L30 -93.5 Q0 -89.5 -30 -93.5 Z" fill="${stone.dark}" stroke="${LINE}" stroke-width="1"/>
    <path d="M-30 -93.5 Q0 -89.5 30 -93.5" fill="none" stroke="${stone.deep}" stroke-width="2.4" opacity=".6"/>
    ${screenPanel(-15, -88, 13, 9, 2, on)}
    ${screenPanel(2, -88, 13, 9, 3, on)}
    <!-- the bowl's floor, in the shadow of the front rim -->
    <path d="M-44 -84 Q0 -64 44 -84 L43 -86 Q0 -70 -43 -86 Z" fill="${stone.deep}" opacity=".7"/>
    <!-- front rim, the near edge of the bowl -->
    <path d="M-49 -80 L-43 -86 Q0 -66 43 -86 L49 -80 Q0 -56 -49 -80 Z" fill="${stone.mid}" stroke="${LINE}" stroke-width="1.3"/>
    <path d="M-43 -86 Q0 -66 43 -86" fill="none" stroke="#a69d85" stroke-width="1.2" opacity=".8"/>
  </g>`;
}

/* one spider leg: thigh up and out to the knee, a long shin down, then a
   blade of a foot that ends in a point. Points are [x, y]. */
function leg([hx, hy], [kx, ky], [ax, ay], [tx, ty], { tone, light, w }) {
  // the blade: a thin diamond from the ankle to the tip
  const dx = tx - ax; const dy = ty - ay;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * w * 0.75; const ny = (dx / len) * w * 0.75;
  const mx = ax + dx * 0.3; const my = ay + dy * 0.3;
  const blade = `M${ax} ${ay} L${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} L${tx} ${ty} L${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} Z`;
  return `<g>
    <path d="M${hx} ${hy} L${kx} ${ky} L${ax} ${ay}" fill="none" stroke="${LINE}" stroke-width="${w + 2.2}" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M${hx} ${hy} L${kx} ${ky} L${ax} ${ay}" fill="none" stroke="${tone}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M${hx} ${hy} L${kx} ${ky} L${ax} ${ay}" fill="none" stroke="${light}" stroke-width="1" opacity=".55"/>
    <path d="${blade}" fill="${tone}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="${kx}" cy="${ky}" r="${w * 0.7}" fill="${LINE}"/>
    <circle cx="${((kx + ax) / 2).toFixed(1)}" cy="${((ky + ay) / 2).toFixed(1)}" r="${w * 0.55}" fill="${LINE}"/>
    <circle cx="${ax}" cy="${ay}" r="${w * 0.6}" fill="${LINE}"/>
  </g>`;
}

/**
 * The ruin droid: a lampshade head with one yellow eye and a short gun
 * barrel, a rust-banded drum of a body, a pod with a toothed rim slung under
 * it, and four long, segmented spider legs on pointed feet.
 * Base at (0, 0), about 190 units tall and 150 wide.
 */
export function ruinDroid() {
  const metal = { lit: '#8a8b90', mid: '#5c5d62', dark: '#3a3b3f', deep: '#242528' };
  const rust = { lit: '#8f5236', mid: '#6a3a26' };
  const back = { tone: metal.dark, light: metal.mid, w: 3.6 };
  const front = { tone: metal.mid, light: metal.lit, w: 4.4 };
  const teeth = Array.from({ length: 7 }, (_, i) => {
    const x = -15 + i * 5;
    return `M${x} -98 L${x + 2.5} -91 L${x + 5} -98`;
  }).join(' ');
  return `<g>
    <!-- back legs, further off and darker -->
    ${leg([-8, -104], [-38, -130], [-48, -60], [-50, -10], back)}
    ${leg([8, -104], [38, -130], [48, -60], [50, -10], back)}
    <!-- the pod under the body: an upturned cone with a toothed rim -->
    <path d="M-18 -98 L18 -98 L9 -70 L-9 -70 Z" fill="${metal.dark}" stroke="${LINE}" stroke-width="1.6"/>
    <path d="M-9 -70 L9 -70" stroke="${metal.lit}" stroke-width="1.2" opacity=".5"/>
    <path d="M-6 -96 L-3 -72" stroke="${metal.lit}" stroke-width="1.6" opacity=".45"/>
    <path d="${teeth}" fill="#cfcfc8" stroke="${LINE}" stroke-width=".8"/>
    <!-- the hip ring, where the legs meet the body -->
    <ellipse cx="0" cy="-104" rx="22" ry="5" fill="${rust.mid}" stroke="${LINE}" stroke-width="1.4"/>
    <rect x="-11" y="-114" width="22" height="10" fill="${metal.deep}" stroke="${LINE}" stroke-width="1.4"/>
    <path d="M-11 -110 H11" stroke="${metal.mid}" stroke-width="1"/>
    <!-- body: a drum, a little wider at the bottom, with a rust band and vents -->
    <path d="M-25 -152 L25 -152 L31 -114 L-31 -114 Z" fill="${metal.mid}" stroke="${LINE}" stroke-width="1.8"/>
    <path d="M-25 -152 L25 -152 L27 -139 L-27 -139 Z" fill="${rust.mid}" stroke="${LINE}" stroke-width="1.4"/>
    <path d="M-25 -150 H25" stroke="${rust.lit}" stroke-width="1.2" opacity=".7"/>
    <path d="M-29 -122 H29" stroke="${LINE}" stroke-width="1.2"/>
    <g fill="${metal.deep}">
      <rect x="-19" y="-134" width="5" height="9"/><rect x="-9" y="-134" width="5" height="9"/>
      <rect x="4" y="-134" width="5" height="9"/><rect x="14" y="-134" width="5" height="9"/>
    </g>
    <path d="M-21 -137 L-26 -116" stroke="${metal.lit}" stroke-width="2" opacity=".45"/>
    <!-- neck, with the gun barrel off one side and the eye off the other -->
    <rect x="-5" y="-160" width="10" height="8" fill="${metal.deep}" stroke="${LINE}" stroke-width="1.2"/>
    <rect x="-28" y="-159" width="40" height="4" fill="${metal.dark}" stroke="${LINE}" stroke-width="1"/>
    <rect x="-34" y="-158.5" width="8" height="3" fill="${metal.deep}" stroke="${LINE}" stroke-width=".8"/>
    <rect x="-22" y="-163" width="8" height="4" fill="${metal.deep}" stroke="${LINE}" stroke-width=".8"/>
    <circle cx="16" cy="-157" r="5.4" fill="${metal.deep}" stroke="${LINE}" stroke-width="1.2"/>
    <circle cx="16" cy="-157" r="9" fill="#ffd23a" opacity=".16"/>
    <circle cx="16" cy="-157" r="3.4" fill="#ffd23a"><animate attributeName="opacity" values="1;.45;1" dur="2.6s" repeatCount="indefinite"/></circle>
    <circle cx="15" cy="-158.2" r="1" fill="#fff6c8"/>
    <!-- head: a ribbed lampshade with a flat cap -->
    <path d="M-15 -162 L15 -162 L9 -188 L-9 -188 Z" fill="${metal.mid}" stroke="${LINE}" stroke-width="1.6"/>
    <g stroke="${metal.dark}" stroke-width="1.1">
      <path d="M-9 -162 L-5 -188 M-3 -162 L-1.5 -188 M3 -162 L1.5 -188 M9 -162 L5 -188"/>
    </g>
    <path d="M-12 -164 L-7.5 -186" stroke="${metal.lit}" stroke-width="1.6" opacity=".6"/>
    <ellipse cx="0" cy="-188" rx="9" ry="2.2" fill="${metal.lit}" stroke="${LINE}" stroke-width="1.2"/>
    <path d="M-15 -162 L15 -162" stroke="${LINE}" stroke-width="2"/>
    <!-- front legs, nearer and lighter -->
    ${leg([-14, -106], [-60, -136], [-76, -62], [-80, 0], front)}
    ${leg([14, -106], [60, -136], [76, -62], [80, 0], front)}
  </g>`;
}
