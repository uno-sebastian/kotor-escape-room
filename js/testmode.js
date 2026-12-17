/**
 * A testing cheat: type "kotor is the best" anywhere (no input field needed)
 * and the run goes into test mode (see game.js): every room seal opens, the
 * forge gets the coordinates it needs, and hints are free and unlimited.
 *
 * The watcher listens before anything else on the page. Once the first three
 * letters match, the rest of the phrase is kept from the game, so the "s" in
 * it does not steer the Manaan sub and the spaces do not press a button.
 */

export const PHRASE = 'kotor is the best';
const GUARD = 3; // letters typed before the watcher starts keeping keys to itself

let typed = '';

/** Longest end of `text` that starts the phrase. */
function tail(text) {
  for (let i = 0; i < text.length; i++) {
    if (PHRASE.startsWith(text.slice(i))) return text.slice(i);
  }
  return '';
}

/** Call `onMatch` whenever the phrase is typed. */
export function watchForPhrase(onMatch, target = window) {
  target.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    if (e.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    const was = typed;
    typed = tail(typed + e.key.toLowerCase());
    if (was.length >= GUARD && typed.length === was.length + 1) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
    if (typed === PHRASE) { typed = ''; onMatch(); }
  }, true);
}
