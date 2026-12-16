/** The five offerings. Every icon is inline SVG — no image files anywhere. */

const wrap = (inner) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

export const ITEMS = {
  map_dantooine: {
    name: 'Star Map — Dantooine',
    icon: wrap(`
      <path d="M24 4 34 10v28l-10 6-10-6V10Z" fill="#1c1b18" stroke="#6d665c" stroke-width="1.6"/>
      <circle cx="24" cy="24" r="11" fill="#0f2522" stroke="#5fd6c4" stroke-width="1.2"/>
      <path d="M17 28 22 20 28 25 31 18" fill="none" stroke="#5fd6c4" stroke-width="1.3"/>
      <circle cx="17" cy="28" r="1.6" fill="#bff3ea"/><circle cx="22" cy="20" r="1.3" fill="#bff3ea"/>
      <circle cx="28" cy="25" r="1.3" fill="#bff3ea"/><circle cx="31" cy="18" r="1.6" fill="#ffd27a"/>
    `),
  },
  map_tatooine: {
    name: 'Star Map — Tatooine',
    icon: wrap(`
      <path d="M24 4 34 10v28l-10 6-10-6V10Z" fill="#2a2016" stroke="#8a6a44" stroke-width="1.6"/>
      <circle cx="24" cy="24" r="11" fill="#2a2214" stroke="#e8c27a" stroke-width="1.2"/>
      <path d="M16 21 21 27 27 22 32 29" fill="none" stroke="#e8c27a" stroke-width="1.3"/>
      <circle cx="16" cy="21" r="1.3" fill="#fff0c8"/><circle cx="21" cy="27" r="1.3" fill="#fff0c8"/>
      <circle cx="27" cy="22" r="1.6" fill="#fff0c8"/><circle cx="32" cy="29" r="1.6" fill="#ffd27a"/>
    `),
  },
  map_kashyyyk: {
    name: 'Star Map — Kashyyyk',
    icon: wrap(`
      <path d="M24 4 34 10v28l-10 6-10-6V10Z" fill="#161d18" stroke="#4e6a56" stroke-width="1.6"/>
      <circle cx="24" cy="24" r="11" fill="#10201c" stroke="#7fe6ff" stroke-width="1.2"/>
      <path d="M16 27 21 19 26 28 32 21" fill="none" stroke="#7fe6ff" stroke-width="1.3"/>
      <circle cx="16" cy="27" r="1.3" fill="#d8fbff"/><circle cx="21" cy="19" r="1.3" fill="#d8fbff"/>
      <circle cx="26" cy="28" r="1.6" fill="#d8fbff"/><circle cx="32" cy="21" r="1.6" fill="#ffd27a"/>
    `),
  },
  spider: {
    name: "The Widow's Pet",
    icon: wrap(`
      <g stroke="#8d7a52" stroke-width="1.7" fill="none" stroke-linecap="round">
        <path d="M18 22 7 14M18 26 6 25M19 30 8 36M21 33l-6 8M30 22l11-8M30 26l12-1M29 30l11 6M27 33l6 8"/>
      </g>
      <ellipse cx="24" cy="28" rx="7" ry="9" fill="#1a0f1e" stroke="#8d7a52" stroke-width="1.6"/>
      <circle cx="24" cy="19" r="4.6" fill="#241a1f" stroke="#8d7a52" stroke-width="1.4"/>
      <path d="M24 24v8M21 28h6" stroke="#8d2230" stroke-width="2" stroke-linecap="round"/>
      <circle cx="22.2" cy="18" r="1" fill="#c8a24a"/><circle cx="25.8" cy="18" r="1" fill="#c8a24a"/>
    `),
  },
  rose: {
    name: "Morticia's Black Rose",
    icon: wrap(`
      <path d="M24 26v18" stroke="#3f4a32" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M24 34c-4 0-7-2-8-5 4-1 7 1 8 5ZM24 38c4 0 7-2 8-5-4-1-7 1-8 5Z" fill="#3f4a32"/>
      <circle cx="24" cy="17" r="11" fill="#150c17" stroke="#8d7a52" stroke-width="1.5"/>
      <circle cx="24" cy="17" r="7" fill="none" stroke="#5a4a63" stroke-width="1.3"/>
      <circle cx="24" cy="17" r="3.4" fill="none" stroke="#8d2230" stroke-width="1.4"/>
      <path d="M24 6v22M13 17h22M16 9l16 16M32 9 16 25" stroke="#2a1b2e" stroke-width="1"/>
    `),
  },
};

export const ITEM_ORDER = ['map_dantooine', 'map_tatooine', 'map_kashyyyk', 'spider', 'rose'];
