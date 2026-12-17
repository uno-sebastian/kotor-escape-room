/**
 * The forge's last scene: once its three stages are online the puzzle closes,
 * the station powers up in the room scene, and then a dialogue with the Jedi
 * Student plays over it, letterboxed like a dialogue in the old games: the
 * HUD goes, black bars slide in from the top and bottom, you step into frame
 * from the right, and all the text sits in the bottom bar (his line, then
 * your numbered replies; click, or press 1–3).
 *
 * The Jedi Student stays where he stands in the room scene. Only the dark
 * thought wakes the forge; the others get an answer and stay in the list,
 * faded. Waits can be skipped with a click, Enter or Space.
 */

import { el } from './ui.js';
import { figureMasked } from './art/forge.js';
import { HANG_BACK, SIT, SAT, STIRRING, WAKES, THOUGHTS } from './puzzles/forge.js';

const STANDING = 'viewBox="-40 -150 80 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';

/** Is the scene showing? */
export const finaleIsOn = () => !!document.getElementById('cutscene');

/** Take it down (the run ended some other way, e.g. the clock ran out). */
export function endFinale() {
  document.getElementById('cutscene')?.remove();
  document.body.classList.remove('is-cutscene');
}

/**
 * Play it. `saved` is the forge's puzzle state; `save(patch)` stores progress
 * (`sat`, `gone`); `sfx` is the sound board; `done()` is called after the
 * dark thought, when the forge wakes.
 */
export function playFinale({ saved, save, sfx, done, still = false }) {
  endFinale();
  let sat = !!(saved.sat || saved.seated);   // `seated` is from the four-stage forge
  let gone = [...(saved.gone || [])];
  const pace = (ms) => (still ? Math.min(ms, 400) : ms);

  const who = el('p', { class: 'cs-who' });
  const line = el('p', { class: 'cs-line', 'aria-live': 'polite' });
  const replies = el('ol', { class: 'cs-replies' });
  const you = el('div', { class: 'cs-you', html: `<svg ${STANDING}>${figureMasked()}</svg>` });
  const root = el('div', {
    id: 'cutscene', class: 'cutscene is-powering', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'The command seat',
  },
  el('div', { class: 'cs-bar cs-bar-top' }),
  el('div', { class: 'cs-middle' }, you),
  el('div', { class: 'cs-bar cs-bar-bottom' }, el('div', { class: 'cs-text' }, who, line, replies)));
  document.body.append(root);
  document.body.classList.add('is-cutscene');

  // waits that a click, Enter or Space cuts short
  let skip = null;
  const wait = (ms) => new Promise((r) => {
    const t = setTimeout(() => { skip = null; r(); }, pace(ms));
    skip = () => { clearTimeout(t); skip = null; r(); };
  });
  let choose = null;   // set while replies are up
  root.addEventListener('click', (e) => { if (!e.target.closest('.cs-reply') && skip) skip(); });
  const onKey = (e) => {
    if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (choose && /^[1-9]$/.test(e.key)) { e.preventDefault(); choose(Number(e.key) - 1); return; }
    if ((e.key === 'Enter' || e.key === ' ') && skip) { e.preventDefault(); skip(); }
  };
  document.addEventListener('keydown', onKey);

  const speak = (text) => { who.textContent = 'Jedi Student'; line.className = 'cs-line'; line.textContent = `“${text}”`; };
  const narrate = (text) => { who.textContent = ''; line.className = 'cs-line is-narration'; line.textContent = text; };

  /**
   * Put up numbered replies under his line and wait for one. `used` marks the
   * ones already picked: they stay, faded. Resolves with the index picked.
   */
  const ask = (texts, used = []) => new Promise((r) => {
    choose = (i) => {
      if (i < 0 || i >= texts.length) return;
      choose = null; replies.replaceChildren(); sfx.click(); r(i);
    };
    replies.replaceChildren(...texts.map((t, i) => {
      const b = el('button', { class: `cs-reply${used[i] ? ' is-used' : ''}`, type: 'button' },
        el('span', { class: 'cs-num' }, `${i + 1}.`), ` ${t}`);
      b.addEventListener('click', () => choose?.(i));
      return el('li', {}, b);
    }));
    (replies.querySelector('.cs-reply:not(.is-used)') || replies.querySelector('button'))?.focus();
  });

  const alive = () => root.isConnected;

  (async () => {
    // the station powers up in the room behind; the bars close in, you step in
    await wait(3400);
    if (!alive()) return;
    root.classList.remove('is-powering');
    sfx.open();
    await wait(800);
    if (!alive()) return;
    you.classList.add('is-in');
    await wait(1300);
    if (!alive()) return;

    if (!sat) {
      speak(HANG_BACK);
      await wait(1800);
      if (!alive()) return;
      await ask([`[${SIT}]`]);
      if (!alive()) return;
      sat = true; save({ sat });
      sfx.thud();
      narrate(SAT);
      await wait(3600);
      if (!alive()) return;
    }

    let last = THOUGHTS.find((t) => t.side === gone[gone.length - 1]);
    for (;;) {
      speak(last ? last.reply : STIRRING);
      await wait(1800);
      if (!alive()) return;
      const t = THOUGHTS[await ask(THOUGHTS.map((x) => x.text), THOUGHTS.map((x) => gone.includes(x.side)))];
      if (!alive()) return;
      if (t.side === 'dark') break;
      last = t;
      if (!gone.includes(t.side)) { gone = [...gone, t.side]; save({ gone }); }
    }

    // the forge answers; he says nothing
    sfx.doom();
    root.classList.add('is-waking');
    narrate(WAKES);
    await wait(2600);
    if (!alive()) return;
    endFinale();
    done();
  })();

  return root;
}
