/**
 * Shared Dantooine ruin art, used by the room scene and the puzzle overlay.
 * Deliberately plain: a few flat shapes in two or three tones each, a dark
 * outline, no carved detail. Each piece is an SVG group drawn with its base at
 * (0, 0), so callers place and scale it with a transform. Flat fills only (no
 * gradient ids), so the same shape can appear several times on one page.
 */

const LINE = '#151413';

/**
 * An ancient console: a fan-shaped stone shell, raised into a horn at each
 * end, with a row of screens, on a narrow two-legged stand. It faces straight
 * ahead; `mirror` only flips it, for the right side of the room.
 *   screen: 'on'  — the screens glow, the console is waiting
 *           'off' — dark, the console is done
 * Base at (0, 0), about 136 units tall and 120 wide.
 */
export function ruinConsole({ screen = 'on', mirror = false } = {}) {
  const on = screen === 'on';
  const stone = { top: '#8d856f', face: '#766f5b', dark: '#4a4535' };
  const glass = on ? '#5fd6c4' : '#1a1c1b';
  const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;
  return `<g${mirror ? ' transform="scale(-1 1)"' : ''}>
    <polygon points="-28,-66 -18,-66 -6,0 -16,0" fill="${stone.dark}" ${edge}/>
    <polygon points="28,-66 18,-66 6,0 16,0" fill="${stone.dark}" ${edge}/>
    <polygon points="-60,-136 -24,-122 24,-122 60,-136 46,-78 22,-64 -22,-64 -46,-78" fill="${stone.face}" ${edge}/>
    <polygon points="-60,-136 -24,-122 24,-122 60,-136 24,-128 -24,-128" fill="${stone.top}" ${edge}/>
    <g fill="${glass}" ${edge}>
      <rect x="-31" y="-114" width="14" height="11"/><rect x="-7" y="-114" width="14" height="11"/><rect x="17" y="-114" width="14" height="11"/>
      <rect x="-16" y="-94" width="13" height="9"/><rect x="3" y="-94" width="13" height="9"/>
    </g>
  </g>`;
}

/**
 * The ruin droid: a lampshade head with one yellow eye, a drum of a body with
 * a rust band, a pod slung under it, and four long, bent spider legs.
 * Base at (0, 0), about 186 units tall and 160 wide.
 */
export function ruinDroid() {
  const metal = { lit: '#6e6f74', dark: '#3e3f43' };
  const rust = '#6a3a26';
  const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;
  const leg = (pts, tone) => `<polyline points="${pts}" fill="none" stroke="${LINE}" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="${pts}" fill="none" stroke="${tone}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<g>
    ${leg('-8,-104 -38,-130 -50,-10', metal.dark)}
    ${leg('8,-104 38,-130 50,-10', metal.dark)}
    <polygon points="-18,-112 18,-112 9,-74 -9,-74" fill="${metal.dark}" ${edge}/>
    <polygon points="-25,-152 25,-152 31,-112 -31,-112" fill="${metal.lit}" ${edge}/>
    <polygon points="-25,-152 25,-152 27,-140 -27,-140" fill="${rust}" ${edge}/>
    <polygon points="-15,-152 15,-152 9,-184 -9,-184" fill="${metal.lit}" ${edge}/>
    <circle cx="13" cy="-160" r="4" fill="#ffd23a" ${edge}/>
    ${leg('-14,-106 -60,-136 -80,0', metal.lit)}
    ${leg('14,-106 60,-136 80,0', metal.lit)}
  </g>`;
}

/**
 * The ruin hall behind the consoles, drawn for the full 1000 x 620 scene:
 * a lintel with a row of plain recessed blocks, a plain fascia for the room
 * title, two square pillars framing a recess, three flat steps on each side
 * wall and a floor with a few joint lines. The floor starts at y 400.
 */
export function ruinHall() {
  const WALL = '#1c1b26', SHADE = '#14131b', EDGE = '#2a2938', DARK = '#0b0b10';

  const side = `<path d="M-1000 184 L0 184 L176 196 V400 L0 430 L-1000 430 Z" fill="${SHADE}"/>
    ${[0, 1, 2].map((i) => {
      const y = 270 + i * 44, w = 110 + i * 22;
      return `<rect x="-1000" y="${y}" width="${w + 1000}" height="10" fill="${EDGE}"/><rect x="-1000" y="${y + 10}" width="${w + 1000}" height="34" fill="#17161f"/>`;
    }).join('')}`;

  const pillar = `<rect x="180" y="190" width="52" height="256" fill="#1f1e2a"/>
    <rect x="172" y="178" width="68" height="16" fill="${EDGE}"/>
    <rect x="174" y="420" width="64" height="26" fill="#191822"/>`;

  // floor joints: a few rows, and lines running back to a point behind the wall
  const vy = 300, at = (xb, y) => (500 + (xb - 500) * (y - vy) / (620 - vy)).toFixed(1);
  const joints = [-9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => {
    const xb = 500 + k * 280;
    return `M${at(xb, 400)} 400 L${xb} 620`;
  }).join(' ');

  return `
  <rect x="-1000" width="3000" height="400" fill="${WALL}"/>
  <rect x="232" y="196" width="536" height="204" fill="#111018"/>

  <rect x="-1000" width="3000" height="90" fill="#16151e"/>
  ${Array.from({ length: 36 }, (_, i) => `<rect x="${14 + (i - 12) * 84}" y="14" width="60" height="62" fill="${DARK}"/>`).join('')}
  <rect y="90" x="-1000" width="3000" height="10" fill="#302f40"/>
  <rect y="100" x="-1000" width="3000" height="30" fill="#1f1e29"/>
  <rect y="130" x="-1000" width="3000" height="20" fill="${DARK}"/>
  <rect y="150" x="-1000" width="3000" height="28" fill="#191823"/>
  <rect y="178" x="-1000" width="3000" height="8" fill="${EDGE}"/>

  <rect y="400" x="-1000" width="3000" height="220" fill="#1a1a23"/>
  <path d="M-1000 420 H2000 M-1000 452 H2000 M-1000 500 H2000 M-1000 568 H2000 ${joints}" stroke="${DARK}" stroke-width="2"/>
  <rect x="232" y="396" width="536" height="5" fill="${DARK}"/>

  ${side}
  <g transform="translate(1000 0) scale(-1 1)">${side}</g>
  ${pillar}
  <g transform="translate(1000 0) scale(-1 1)">${pillar}</g>`;
}
