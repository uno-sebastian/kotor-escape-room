/**
 * Shared Tatooine art, used by the room scene and the puzzle overlay.
 * Same plain style as the Dantooine ruins: a few flat shapes in two or three
 * tones each, a dark outline, no fine detail. Every figure is an SVG group
 * drawn with its feet at (0, 0), facing right, so callers place and scale it
 * with a transform. Flat fills only, so a figure can appear many times on
 * one page.
 */

const LINE = '#1d1611';
const edge = `stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"`;

/** You: a plain figure in a brown tunic. About 100 tall. */
export function figureYou() {
  return `<g>
    <rect x="-10" y="-40" width="8" height="40" fill="#3e3128" ${edge}/>
    <rect x="2" y="-40" width="8" height="40" fill="#3e3128" ${edge}/>
    <polygon points="-17,-76 -23,-72 -23,-44 -17,-46" fill="#6e5236" ${edge}/>
    <polygon points="17,-76 23,-72 23,-44 17,-46" fill="#6e5236" ${edge}/>
    <polygon points="-16,-80 16,-80 15,-36 -15,-36" fill="#8a6a48" ${edge}/>
    <rect x="-15" y="-52" width="30" height="5" fill="#4a3826" ${edge}/>
    <circle cx="0" cy="-90" r="10" fill="#c89a72" ${edge}/>
    <path d="M-10 -92 Q-9 -102 0 -101 Q10 -102 10 -92 L6 -96 L-6 -96 Z" fill="#3a2a1e" ${edge}/>
  </g>`;
}

/** The Czerka tech: a flat grey jumpsuit, a tied-back ponytail, a net over one shoulder. About 98 tall. */
export function figureTech() {
  return `<g>
    <polygon points="-24,-80 -40,-62 -36,-34 -18,-30" fill="#c9b98a" ${edge}/>
    <path d="M-36 -66 L-20 -36 M-30 -74 L-38 -44 M-38 -56 L-20 -50" stroke="${LINE}" stroke-width="1.2" fill="none"/>
    <rect x="-10" y="-40" width="8" height="40" fill="#465560" ${edge}/>
    <rect x="2" y="-40" width="8" height="40" fill="#465560" ${edge}/>
    <polygon points="17,-76 23,-72 23,-44 17,-46" fill="#465560" ${edge}/>
    <polygon points="-15,-80 15,-80 14,-36 -14,-36" fill="#5d6f7a" ${edge}/>
    <polygon points="-15,-80 -2,-80 -16,-62" fill="#7a5a2a" ${edge}/>
    <rect x="-14" y="-50" width="28" height="4" fill="#d8a23a" ${edge}/>
    <circle cx="0" cy="-88" r="10" fill="#b8825e" ${edge}/>
    <path d="M-10 -90 Q-8 -100 0 -99 Q9 -99 10 -90 L4 -94 L-8 -92 Z" fill="#5a3a22" ${edge}/>
    <polygon points="-9,-94 -18,-88 -16,-76 -10,-86" fill="#5a3a22" ${edge}/>
  </g>`;
}

/** The baby krayt dragon: low, four legs, a long tail, a row of back ridges. About 112 long, 44 tall. */
export function figureKrayt() {
  return `<g>
    <polygon points="-30,-30 -66,-14 -64,-10 -30,-16" fill="#9c8457" ${edge}/>
    <rect x="-24" y="-18" width="8" height="18" fill="#7d6a45" ${edge}/>
    <rect x="12" y="-18" width="8" height="18" fill="#7d6a45" ${edge}/>
    <polygon points="-32,-34 22,-36 30,-24 24,-14 -30,-14" fill="#b39a6a" ${edge}/>
    <polygon points="-30,-20 24,-20 24,-14 -30,-14" fill="#8c7650" ${edge}/>
    <polygon points="22,-38 44,-34 50,-26 42,-20 26,-22" fill="#b39a6a" ${edge}/>
    <circle cx="38" cy="-31" r="2" fill="${LINE}"/>
    <g fill="#d8c08a" ${edge}>
      <polygon points="-26,-34 -21,-42 -16,-34"/><polygon points="-12,-35 -7,-44 -2,-35"/>
      <polygon points="2,-35 7,-44 12,-36"/><polygon points="14,-36 19,-43 23,-36"/>
    </g>
    <rect x="-16" y="-16" width="8" height="16" fill="#9c8457" ${edge}/>
    <rect x="20" y="-16" width="8" height="16" fill="#9c8457" ${edge}/>
  </g>`;
}

/** The bantha cub: a round shaggy body, short legs, two curled horn nubs. About 84 long, 72 tall. */
export function figureCub() {
  return `<g>
    <rect x="-24" y="-16" width="9" height="16" fill="#4a3424" ${edge}/>
    <rect x="12" y="-16" width="9" height="16" fill="#4a3424" ${edge}/>
    <polygon points="-34,-40 -24,-58 14,-60 30,-44 28,-20 20,-12 12,-18 4,-11 -4,-18 -12,-11 -20,-18 -28,-12 -36,-24"
      fill="#7a5a3c" ${edge}/>
    <rect x="-18" y="-16" width="9" height="16" fill="#5a4028" ${edge}/>
    <rect x="6" y="-16" width="9" height="16" fill="#5a4028" ${edge}/>
    <polygon points="22,-58 42,-56 48,-40 40,-28 26,-32" fill="#6a4c32" ${edge}/>
    <circle cx="40" cy="-47" r="2" fill="${LINE}"/>
    <path d="M28 -58 q-6 -8 2 -11 q5 -1 4 5" fill="none" stroke="#e0cfa8" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M38 -58 q0 -9 7 -8 q4 2 1 6" fill="none" stroke="#e0cfa8" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

export const FIGURES = { you: figureYou, tech: figureTech, krayt: figureKrayt, cub: figureCub };

/**
 * The desert outside the Star Map chamber, for the full 1000 x 620 scene:
 * a pale sky with two suns, flat dunes in two tones, a sandstone rock face
 * with the dark cave mouth and a few fallen rocks. `sealed` fills the mouth
 * with rubble, once the chamber has come down. The ground line is about y 470.
 */
export function duneSea({ sealed = false } = {}) {
  const rock = (pts, fill = '#a8743f') => `<polygon points="${pts}" fill="${fill}" ${edge}/>`;
  return `
  <rect width="1000" height="620" fill="#ecdcb4"/>
  <rect width="1000" height="200" fill="#f2e6c6"/>
  <circle cx="770" cy="112" r="34" fill="#fff4d0" ${edge}/>
  <circle cx="846" cy="156" r="21" fill="#ffe7a6" ${edge}/>

  <path d="M0 330 Q140 280 300 318 T620 300 T1000 314 V620 H0 Z" fill="#dcbc80"/>
  <path d="M0 410 Q200 370 420 404 T800 396 T1000 404 V620 H0 Z" fill="#cfa966"/>

  <!-- the rock face, its shaded side, and the cave mouth -->
  <polygon points="90,470 120,250 190,170 330,140 470,160 560,230 600,470" fill="#b8834f" ${edge}/>
  <polygon points="470,160 560,230 600,470 520,470 500,250" fill="#9a6a3e" ${edge}/>
  <polygon points="120,250 190,170 330,140 300,190 180,230" fill="#c99560" ${edge}/>
  <path d="M290 470 V360 Q355 280 420 360 V470 Z" fill="#1d140e" ${edge}/>
  ${sealed ? `<g class="cave-rubble">
  ${rock('296,470 300,420 330,400 354,412 352,470', '#9a6a3e')}
  ${rock('346,470 350,396 380,380 414,400 416,470')}
  ${rock('306,410 318,372 348,350 372,366 360,402 330,404', '#8a5c34')}</g>` : ''}

  <!-- fallen rocks round the mouth -->
  ${rock('250,470 262,446 290,440 300,470')}
  ${rock('420,470 428,444 452,438 470,452 466,470', '#9a6a3e')}
  ${rock('470,470 478,458 496,456 500,470')}

  <path d="M0 470 Q300 458 600 470 T1000 466 V620 H0 Z" fill="#d9b673"/>
  <path d="M0 540 Q260 520 520 544 T1000 536 V620 H0 Z" fill="#cba25f"/>

  <text x="320" y="262" text-anchor="middle" fill="#6a4426" font-family="Cinzel, serif" font-size="16" letter-spacing="5">TATOOINE · THE DUNE SEA</text>`;
}
