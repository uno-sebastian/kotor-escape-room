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
 * An ancient console, built like an old low-poly model: a fan-shaped stone
 * shell made of a few flat facets, open toward the viewer and raised into a
 * horn at each end, with a row of glyph screens set into its inner wall, on
 * an open, inverted-trapezoid frame stand. It faces straight ahead;
 * `mirror` only flips it, for the right side of the room.
 *   screen: 'on'  — the screens glow, the console is waiting
 *           'off' — dark, the console is done
 * Base at (0, 0), about 140 units tall and 120 wide.
 */
export function ruinConsole({ screen = 'on', mirror = false } = {}) {
  const on = screen === 'on';
  // flat shading, lit from the upper left: each facet is one tone
  const stone = { lit: '#8d856f', left: '#7f7862', right: '#6c6553', mid: '#6c6553', dark: '#45402f', deep: '#2a2720' };
  const face = (pts, fill) => `<polygon points="${pts}" fill="${fill}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>`;
  const vents = (x, dir) => [0, 7].map((dy) =>
    `<path d="M${x} ${-111 + dy} h${dir * 7}"/>`).join('');
  return `<g${mirror ? ' transform="scale(-1 1)"' : ''}>
    <!-- stand: an open frame, wide under the shell and narrow at the foot -->
    ${face('-30,-62 -22,-62 -6,-9 -12,-9', stone.dark)}
    ${face('30,-62 22,-62 6,-9 12,-9', stone.mid)}
    ${face('-15,-10 15,-10 13,0 -13,0', stone.mid)}
    <!-- underside of the shell -->
    ${face('-46,-79 -22,-68 22,-68 46,-79 30,-62 14,-56 -14,-56 -30,-62', stone.deep)}
    <!-- outer flanks of the horns -->
    ${face('-60,-137 -53,-135 -43,-86 -49,-80', stone.dark)}
    ${face('60,-137 53,-135 43,-86 49,-80', stone.dark)}
    <!-- inner wall: three flat facets -->
    ${face('-53,-135 -24,-122 -20,-76 -43,-86', stone.left)}
    ${face('-24,-122 24,-122 20,-76 -20,-76', stone.lit)}
    ${face('24,-122 53,-135 43,-86 20,-76', stone.right)}
    <!-- top edge of the shell, horn to horn -->
    ${face('-60,-137 -26,-126 26,-126 60,-137 53,-135 24,-122 -24,-122 -53,-135', stone.mid)}
    <!-- vent slits on the side facets -->
    <g stroke="${stone.deep}" stroke-width="1.8">${vents(-44, 1)}${vents(44, -1)}</g>
    <!-- glyph screens: three along the top, a ledge, two below -->
    ${screenPanel(-31, -117, 14, 12, 0, on)}
    ${screenPanel(-7, -117, 14, 12, 1, on)}
    ${screenPanel(17, -117, 14, 12, 0, on)}
    ${face('-30,-98 30,-98 30,-95 -30,-95', stone.dark)}
    ${screenPanel(-15, -91, 13, 9, 2, on)}
    ${screenPanel(2, -91, 13, 9, 3, on)}
    <!-- the bowl's floor, in the shadow of the front rim -->
    <polygon points="-43,-86 -20,-76 20,-76 43,-86 43,-89 20,-79 -20,-79 -43,-89" fill="${stone.deep}" opacity=".55"/>
    <!-- front rim, the near edge of the bowl: three facets again -->
    ${face('-49,-80 -43,-86 -20,-76 -22,-68', stone.left)}
    ${face('-20,-76 20,-76 22,-68 -22,-68', stone.mid)}
    ${face('20,-76 43,-86 49,-80 22,-68', stone.dark)}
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
