/**
 * The number keypad: a readout of the digits pressed, and a 1-9 / C / 0 / ↵ pad.
 * Every puzzle that asks for a number builds it here, so it looks and works
 * the same everywhere. The keyboard works too (digits, Enter, Backspace) while
 * the pad is on screen and enabled.
 *
 *   const kp = keypad({ max: 3, sfx: api.sfx, onEnter: (value) => { ... } });
 *   parent.append(kp.node);
 *
 * `notes` (optional) are nodes shown in the readout's column, under the readout.
 */

import { el } from './ui.js';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '↵'];

export function keypad({ max = 3, sfx, onEnter, onChange, notes = [] }) {
  const display = el('output', { class: 'holo-display', 'aria-live': 'polite' }, '');
  let disabled = false;

  const changed = () => { display.classList.remove('is-bad'); if (onChange) onChange(display.textContent); };
  const press = (k) => {
    if (disabled) return;
    if (k === 'C') { display.textContent = ''; changed(); }
    else if (k === '↵') { if (display.textContent && onEnter) onEnter(display.textContent); }
    else if (display.textContent.length < max) { display.textContent += k; changed(); }
  };

  const pad = el('div', { class: 'holo-pad' },
    ...KEYS.map((k) => {
      const b = el('button', { class: `holo-key${k === '↵' ? ' is-enter' : ''}`, type: 'button',
        'aria-label': k === '↵' ? 'Enter' : k === 'C' ? 'Clear' : k }, k);
      b.addEventListener('click', () => { if (sfx) sfx.pick(); press(k); });
      return b;
    }));

  const onKey = (e) => {
    if (!pad.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (disabled || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) press(e.key);
    else if (e.key === 'Enter') press('↵');
    else if (e.key === 'Backspace') { display.textContent = display.textContent.slice(0, -1); changed(); }
    else return;
    e.preventDefault();
  };
  document.addEventListener('keydown', onKey);

  const node = el('div', { class: 'holo-entry' }, el('div', { class: 'holo-readout' }, display, ...notes), pad);
  return {
    node,
    display,
    get value() { return display.textContent; },
    set(v) { display.textContent = v; display.classList.remove('is-bad'); },
    /** Flash the readout red and shake it, as for a wrong code. */
    reject() {
      display.classList.remove('shake'); void display.offsetWidth;
      display.classList.add('shake', 'is-bad');
    },
    setDisabled(on) {
      disabled = on;
      pad.querySelectorAll('button').forEach((b) => { b.disabled = on; });
    },
  };
}
