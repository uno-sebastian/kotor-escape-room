/**
 * The forge's last scene: once its three stages are online the puzzle closes,
 * the station powers up in the room scene, the shutter over the window slides
 * down on the sun outside, and then a dialogue with the Jedi
 * Student plays over it, letterboxed like a dialogue in the old games: the
 * HUD goes, black bars slide in from the top and bottom, and the two of you
 * come into frame chest up, you on the left, him on the right. Whoever isn't
 * speaking shrinks back and darkens.
 *
 * While someone speaks, the line sits centred at the top of the bottom bar.
 * When it's your turn, that line moves up into the top bar and your numbered
 * replies fill the bottom bar (click, or press 1–3). Only the dark thought
 * wakes the forge; the others get an answer and stay in the list, faded.
 * Waits can be skipped with a click, Enter or Space.
 */

import { el, readMs } from './ui.js';
import { jediFigure } from './art/korriban.js';
import { figureMasked } from './art/forge.js';
import { HANG_BACK, SIT, SAT, STIRRING, WAKES, THOUGHTS } from './puzzles/forge.js';

// chest up: from the top of the hood to the belt
const BUST = 'viewBox="-45 -142 90 84" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"';

/** Is the scene showing? */
export const finaleIsOn = () => !!document.getElementById('cutscene');

/** Take it down (the run ended some other way, e.g. the clock ran out). */
export function endFinale() {
  document.getElementById('cutscene')?.remove();
  document.body.classList.remove('is-cutscene', 'is-window-open');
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

  const line = el('p', { class: 'cs-line', 'aria-live': 'polite' });
  const replies = el('ol', { class: 'cs-replies' });
  const you = el('div', { class: 'cs-bust cs-you', html: `<svg ${BUST}>${figureMasked()}</svg>` });
  const jedi = el('div', { class: 'cs-bust cs-jedi', html: `<svg ${BUST}>${jediFigure()}</svg>` });
  const topBar = el('div', { class: 'cs-bar cs-bar-top' });
  const bottomBar = el('div', { class: 'cs-bar cs-bar-bottom' }, line, replies);
  const root = el('div', {
    id: 'cutscene', class: 'cutscene is-powering', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'The command seat',
  }, topBar, el('div', { class: 'cs-middle' }, you, jedi), bottomBar);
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

  /** Who is speaking: they come forward; the other shrinks back and darkens. */
  const focus = (who) => {
    you.classList.toggle('is-speaking', who === 'you');
    jedi.classList.toggle('is-speaking', who === 'jedi');
  };
  const say = (text, cls) => { bottomBar.prepend(line); line.className = cls; line.textContent = text; };
  const speak = (text) => { focus('jedi'); say(`“${text}”`, 'cs-line'); };
  const narrate = (text, who) => { focus(who); say(text, 'cs-line is-narration'); };

  /**
   * Move the last line up into the top bar, put numbered replies in the
   * bottom bar and wait for one. `used` marks the ones already picked: they
   * stay, faded. Resolves with the index picked.
   */
  const ask = (texts, used = []) => new Promise((r) => {
    topBar.append(line);   // the last thing said goes up top while you choose
    focus('you');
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
    // the station powers up in the room behind
    await wait(3600);
    if (!alive()) return;
    // the shutter slides down (3.4s in the CSS), and there's a moment to look
    document.body.classList.add('is-window-open');
    sfx.shutter();
    await wait(5600);
    if (!alive()) return;
    // the bars close in, you both step in
    root.classList.remove('is-powering');
    sfx.open();
    await wait(800);
    if (!alive()) return;
    you.classList.add('is-in'); jedi.classList.add('is-in');
    await wait(1300);
    if (!alive()) return;

    if (!sat) {
      speak(HANG_BACK);
      await wait(readMs(HANG_BACK));
      if (!alive()) return;
      await ask([`[${SIT}]`]);
      if (!alive()) return;
      sat = true; save({ sat });
      sfx.thud();
      narrate(SAT, 'you');
      await wait(readMs(SAT));
      if (!alive()) return;
    }

    let last = THOUGHTS.find((t) => t.side === gone[gone.length - 1]);
    for (;;) {
      const said = last ? last.reply : STIRRING;
      speak(said);
      await wait(readMs(said));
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
    narrate(WAKES, 'jedi');
    await wait(readMs(WAKES));
    if (!alive()) return;
    endFinale();
    done();
  })();

  return root;
}
