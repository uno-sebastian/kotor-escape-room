/**
 * The forge's last scene: once its three stages are online the puzzle closes,
 * the station powers up in the room scene, and then a dialogue with the Jedi
 * Student plays over it, laid out like a dialogue in the old games: the
 * speaker's line at the top, the speaker framed in the middle, numbered
 * replies at the bottom (click, or press 1–3).
 *
 * The frame shows the Jedi Student while he speaks and you while you choose.
 * Only the dark thought wakes the forge; the others get an answer and go.
 * Waits can be skipped with a click, Enter or Space.
 */

import { el } from './ui.js';
import { jediFigure } from './art/korriban.js';
import { figureMasked } from './art/forge.js';
import { HANG_BACK, SIT, SAT, STIRRING, WAKES, THOUGHTS } from './puzzles/forge.js';

const PORTRAIT = 'viewBox="-46 -142 92 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';

/** Is the scene showing? */
export const finaleIsOn = () => !!document.getElementById('cutscene');

/** Take it down (the run ended some other way, e.g. the clock ran out). */
export function endFinale() { document.getElementById('cutscene')?.remove(); }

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

  const line = el('p', { class: 'cs-line', 'aria-live': 'polite' });
  const who = el('p', { class: 'cs-who' });
  const top = el('div', { class: 'cs-top' }, who, line);
  const jedi = el('div', { class: 'cs-figure', html: `<svg ${PORTRAIT}>${jediFigure()}</svg>` });
  const you = el('div', { class: 'cs-figure', html: `<svg ${PORTRAIT}>${figureMasked()}</svg>` });
  const name = el('p', { class: 'cs-name' });
  const frame = el('div', { class: 'cs-frame' }, jedi, you, name);
  const replies = el('ol', { class: 'cs-replies' });
  const root = el('div', {
    id: 'cutscene', class: 'cutscene is-powering', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'The command seat',
  }, top, frame, el('div', { class: 'cs-bottom' }, replies));
  document.body.append(root);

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

  const show = (speaker) => {
    jedi.classList.toggle('is-on', speaker === 'jedi');
    you.classList.toggle('is-on', speaker === 'you');
    name.textContent = speaker === 'jedi' ? 'Jedi Student' : speaker === 'you' ? 'You' : '';
  };
  const speak = (text) => { show('jedi'); who.textContent = 'Jedi Student'; line.className = 'cs-line'; line.textContent = `“${text}”`; };
  const narrate = (text, speaker) => { show(speaker); who.textContent = ''; line.className = 'cs-line is-narration'; line.textContent = text; };

  /** Put up numbered replies and wait for one. Resolves with its index. */
  const ask = (texts) => new Promise((r) => {
    show('you');
    choose = (i) => {
      if (i < 0 || i >= texts.length) return;
      choose = null; replies.replaceChildren(); sfx.click(); r(i);
    };
    replies.replaceChildren(...texts.map((t, i) => {
      const b = el('button', { class: 'cs-reply', type: 'button' }, el('span', { class: 'cs-num' }, `${i + 1}.`), ` ${t}`);
      b.addEventListener('click', () => choose?.(i));
      return el('li', {}, b);
    }));
    replies.querySelector('button')?.focus();
  });

  const alive = () => root.isConnected;

  (async () => {
    // the station powers up in the room behind; then a pause
    await wait(3400);
    if (!alive()) return;
    root.classList.remove('is-powering');
    sfx.open();
    await wait(900);
    if (!alive()) return;

    if (!sat) {
      speak(HANG_BACK);
      await wait(1800);
      if (!alive()) return;
      await ask([`[${SIT}]`]);
      if (!alive()) return;
      sat = true; save({ sat });
      sfx.thud();
      narrate(SAT, 'you');
      await wait(3600);
      if (!alive()) return;
    }

    for (;;) {
      const last = THOUGHTS.find((t) => t.side === gone[gone.length - 1]);
      speak(last ? last.reply : STIRRING);
      await wait(1800);
      if (!alive()) return;
      const left = THOUGHTS.filter((t) => !gone.includes(t.side));
      const t = left[await ask(left.map((x) => x.text))];
      if (!alive()) return;
      if (t.side === 'dark') break;
      gone = [...gone, t.side];
      save({ gone });
    }

    // the forge answers; he says nothing
    sfx.doom();
    root.classList.add('is-waking');
    narrate(WAKES, 'jedi');
    await wait(2600);
    if (!alive()) return;
    endFinale();
    done();
  })();

  return root;
}
