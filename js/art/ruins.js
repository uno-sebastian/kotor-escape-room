/**
 * Shared Dantooine ruin art, used by the room scene and the puzzle overlay.
 * Each shape is an SVG group drawn with its base at (0, 0), so callers place
 * and scale it with a transform.
 */

/**
 * An ancient console: a trapezoid shell (wide at the top) with a recessed
 * face and a ring-and-four-dots emblem, on a tapering pedestal. It is turned
 * a little toward the middle of the room; `mirror` flips it for the right side.
 *   screen: 'on'  — the emblem glows, the console is waiting
 *           'off' — dark, the console is done
 */
export function ruinConsole({ screen = 'on', mirror = false } = {}) {
  const on = screen === 'on';
  const glyph = on ? '#7fe6d6' : '#34413f';
  const dots = [45, 135, 225, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    return `<circle cx="${(Math.cos(r) * 14.5).toFixed(2)}" cy="${(Math.sin(r) * 14.5).toFixed(2)}" r="3.1"/>`;
  }).join('');
  return `<g transform="${mirror ? 'scale(-1 1) ' : ''}skewY(-9)">
    <!-- pedestal -->
    <path d="M-15 -58 L-24 -64 L-17 -5 L-10 0 Z" fill="#26231f" stroke="#171513" stroke-width="1.4"/>
    <path d="M-15 -58 L15 -58 L10 0 L-10 0 Z" fill="#3b3731" stroke="#171513" stroke-width="1.4"/>
    <path d="M-8 -48 H8 M-7 -34 H7 M-6 -20 H6" stroke="#29261f" stroke-width="1.4"/>
    <!-- shell: left side, top, then the front rim -->
    <path d="M-42 -118 L-53 -127 L-35 -66 L-25 -59 Z" fill="#3c3832" stroke="#171513" stroke-width="1.4"/>
    <path d="M-42 -118 L-53 -127 L31 -127 L42 -118 Z" fill="#6a645a" stroke="#171513" stroke-width="1.4"/>
    <path d="M-42 -118 L42 -118 L25 -59 L-25 -59 Z" fill="#544f46" stroke="#171513" stroke-width="1.4"/>
    <!-- recessed face -->
    <path d="M-32 -111 L32 -111 L19 -66 L-19 -66 Z" fill="${on ? '#0d1f1c' : '#090a09'}" stroke="#25221e" stroke-width="1.2"/>
    ${on ? '<path d="M-32 -111 L32 -111 L19 -66 L-19 -66 Z" fill="#5fd6c4" opacity=".07"/>' : ''}
    <!-- emblem -->
    <g transform="translate(0 -89)" fill="none" stroke="${glyph}" stroke-width="1.7" opacity="${on ? 0.95 : 0.7}">
      <circle r="7"/>${dots}
    </g>
  </g>`;
}

/**
 * The ruin droid: a tall, narrow body over a small pod, standing on four
 * thin, high-kneed legs. Base at (0, 0), about 175 units tall.
 */
export function ruinDroid() {
  return `<g>
    <!-- back legs -->
    <path d="M-7 -96 Q-30 -128 -36 -4 M7 -96 Q30 -128 36 -4" stroke="#24211d" stroke-width="3" fill="none" stroke-linecap="round"/>
    <!-- front legs -->
    <path d="M-11 -90 Q-54 -122 -60 0 M11 -90 Q54 -122 60 0" stroke="#3a3630" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M-64 0 H-56 M56 0 H64 M-39 -4 H-33 M33 -4 H39" stroke="#3a3630" stroke-width="3" stroke-linecap="round"/>
    <!-- lower pod -->
    <path d="M-12 -82 L12 -82 L8 -58 L-8 -58 Z" fill="#2c2924" stroke="#171513" stroke-width="1.8"/>
    <!-- body -->
    <path d="M0 -178 C11 -178 16 -156 16 -126 C16 -100 12 -86 0 -82 C-12 -86 -16 -100 -16 -126 C-16 -156 -11 -178 0 -178 Z" fill="#3e3a33" stroke="#171513" stroke-width="2"/>
    <path d="M-15 -128 Q0 -122 15 -128" stroke="#25221e" stroke-width="1.6" fill="none"/>
    <path d="M-6 -170 Q-11 -150 -10 -132" stroke="#5a554c" stroke-width="1.4" fill="none" opacity=".7"/>
    <circle cx="0" cy="-160" r="2.6" fill="#e0602a"><animate attributeName="opacity" values="1;.3;1" dur="2.4s" repeatCount="indefinite"/></circle>
  </g>`;
}
