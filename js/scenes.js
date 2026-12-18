/**
 * Every room is drawn as inline SVG — no bitmaps, no external art. Each
 * world's drawing lives in js/art/.
 */

import { ruinConsole, ruinDroid, ruinHall } from './art/ruins.js';
import { caveChamber, caveCrumble, minesBlast, figureTech, figureKrayt, figureCub } from './art/tatooine.js';
import { shadowlands } from './art/kashyyyk.js';
import { rift } from './art/manaan.js';
import { valley } from './art/korriban.js';
import { forgeChamber } from './art/forge.js';

/** Is this Tatooine figure still in the chamber? Nobody is, once the room is solved. */
export function stillInside(st, id) {
  if (st?.solved?.includes('tatooine')) return false;
  return (st?.puzzles?.tatooine?.where?.[id] ?? 'in') === 'in';
}

const VB = 'viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"';

/* --- the six rooms -------------------------------------------------------- */

export const SCENES = {

  dantooine: (st) => { const lit = !!st?.solved?.includes('dantooine'); return `<svg ${VB}>
    <defs>
      <radialGradient id="ruin-glow" cx="50%" cy="70%" r="60%">
        <stop offset="0" stop-color="#5fd6c4" stop-opacity=".16"/>
        <stop offset="1" stop-color="#5fd6c4" stop-opacity="0"/>
      </radialGradient>
      <!-- cold, faint light from above, pooling on the middle of the floor -->
      <radialGradient id="ruin-light" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#9aa0d8" stop-opacity=".16"/>
        <stop offset="1" stop-color="#9aa0d8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${ruinHall()}
    <ellipse cx="500" cy="500" rx="420" ry="150" fill="url(#ruin-light)"/>

    <!-- floor channels: one from each console to the seam in the middle; lit once the room is solved -->
    ${[[330, 1], [670, -1]].map(([x, dir]) => `
      <path d="M${x} 438 Q${x + dir * 40} 540 500 572" fill="none" stroke="#141311" stroke-width="8"/>
      ${lit ? `<path class="ruin-channel" d="M${x} 438 Q${x + dir * 40} 540 500 572" fill="none" stroke="#5fd6c4" stroke-width="6" pathLength="1"/>` : ''}`).join('')}
    <ellipse cx="500" cy="574" rx="70" ry="12" fill="${lit ? '#5fd6c4' : '#0d0c0b'}" opacity="${lit ? 0.35 : 1}" stroke="#2b2824" stroke-width="2"/>
    <path d="M440 574 H560" stroke="${lit ? '#bff3ea' : '#1c1a17'}" stroke-width="2"/>
    ${lit ? '<ellipse class="ruin-bloom" cx="500" cy="520" rx="320" ry="120" fill="url(#ruin-glow)"/>' : ''}

    <!-- two consoles, facing each other across the floor -->
    ${[[330, false], [670, true]].map(([x, mirror]) => `<g transform="translate(${x} 438) scale(1.25)">
        <ellipse cx="0" cy="0" rx="22" ry="5" fill="#0a0908" opacity=".7"/>
        ${ruinConsole({ screen: lit ? 'off' : 'on', mirror })}
      </g>`).join('')}

    <!-- the droid, keeping its own counsel -->
    <g transform="translate(870 436)">
      <ellipse cx="0" cy="0" rx="62" ry="6" fill="#0a0908" opacity=".55"/>
      <g transform="scale(1.15)">${ruinDroid()}</g>
    </g>

    <text x="500" y="117" text-anchor="middle" fill="#5d5b76" font-family="Oxanium, sans-serif" font-size="17" letter-spacing="7">DANTOOINE · THE RUINS</text>
  </svg>`; },

  tatooine: (st, { intro = false, blast = false } = {}) => { const sealed = !!st?.solved?.includes('tatooine'); return `<svg ${VB}${intro || blast ? ' class="cave-shake"' : ''}>
    ${caveChamber({ sealed })}
    <!-- whoever is still in the chamber; the tunnel puzzle moves them out -->
    ${stillInside(st, 'tech') ? `<g transform="translate(554 482) scale(1.3)">${figureTech()}</g>` : ''}
    ${stillInside(st, 'krayt') ? `<g transform="translate(680 482) scale(1.3)">${figureKrayt()}</g>` : ''}
    ${stillInside(st, 'cub') ? `<g transform="translate(838 482) scale(1.3)">${figureCub()}</g>` : ''}
    ${intro ? caveCrumble() : ''}
    ${blast ? `<g class="dune-boom" aria-hidden="true" transform="translate(225 280) scale(1.3)">${minesBlast()}</g>` : ''}
  </svg>`; },

  kashyyyk: (st) => `<svg ${VB}>${shadowlands({ solved: !!st?.solved?.includes('kashyyyk') })}</svg>`,

  manaan: (st) => `<svg ${VB}>${rift({ solved: !!st?.solved?.includes('manaan'), beaconOn: !st?.puzzles?.manaan?.pulsed })}</svg>`,

  korriban: (st) => `<svg ${VB}>${valley({ solved: !!st?.solved?.includes('korriban') })}</svg>`,

  forge: (st, { waking = false } = {}) => `<svg ${VB}>${forgeChamber({ lit: Number(st?.puzzles?.forge?.done) || 0, waking, open: !!st?.solved?.includes('forge') })}</svg>`,
};
