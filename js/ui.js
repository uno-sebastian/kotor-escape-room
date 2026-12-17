/** Small DOM helpers plus the overlay and toast controllers. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

/* --- screens -------------------------------------------------------------- */

// Pending fade-in frames and fade-out timers, per screen. Switching screens
// quickly must cancel them: a hide timer left over from a screen's last exit
// could otherwise strip `is-active` from it just after it was shown again.
const pendingShow = new Map();
const pendingHide = new Map();

export function showScreen(id) {
  $$('.screen').forEach((s) => {
    if (s.id === id) {
      clearTimeout(pendingHide.get(s));
      pendingHide.delete(s);
      s.classList.add('is-active');
      cancelAnimationFrame(pendingShow.get(s));
      pendingShow.set(s, requestAnimationFrame(() => { pendingShow.delete(s); s.classList.add('is-visible'); }));
    } else {
      cancelAnimationFrame(pendingShow.get(s));
      pendingShow.delete(s);
      s.classList.remove('is-visible');
      if (!s.classList.contains('is-active') || pendingHide.has(s)) return;
      pendingHide.set(s, setTimeout(() => { pendingHide.delete(s); s.classList.remove('is-active'); }, 500));
    }
  });
}

/* --- overlay -------------------------------------------------------------- */

let onOverlayClose = null;
let lastFocus = null;

export function openOverlay(title, body, { onClose } = {}) {
  const overlay = $('#overlay');
  lastFocus = document.activeElement;
  $('#overlay-title').textContent = title;
  const host = $('#overlay-body');
  host.replaceChildren();
  host.append(body);
  overlay.hidden = false;
  onOverlayClose = onClose || null;
  const focusable = host.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  (focusable || $('.overlay-close')).focus();
}

export function closeOverlay() {
  const overlay = $('#overlay');
  if (overlay.hidden) return;
  overlay.hidden = true;
  $('#overlay-body').replaceChildren();
  const cb = onOverlayClose;
  onOverlayClose = null;
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  if (cb) cb();
}

export function overlayIsOpen() { return !$('#overlay').hidden; }

export function initOverlay() {
  $('#overlay').addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeOverlay();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlayIsOpen()) closeOverlay();
    if (e.key === 'Tab' && overlayIsOpen()) trapFocus(e);
  });
}

function trapFocus(e) {
  const panel = $('#overlay-panel');
  const items = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
    .filter((n) => !n.disabled && n.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* --- toast ---------------------------------------------------------------- */

/**
 * How long to leave a line of text up so it can be read in full: a moment to
 * notice it, then about 60 ms a character (a relaxed ~200 words a minute).
 * `min` is the floor; nothing waits longer than 12 seconds.
 */
export function readMs(text, min = 2400) {
  const chars = String(text).replace(/\s+/g, ' ').trim().length;
  const scale = globalThis.__echoesReadScale ?? 1;   // the tests shrink the extra time, never below min
  const full = Math.min(12000, Math.max(min, 1400 + chars * 60));
  return Math.round(min + (full - min) * scale);
}

let toastTimer = null;
export function toast(message, ms = readMs(message, 3200)) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.add('is-up');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-up'), ms);
}

/**
 * The button a solved puzzle shows straight away: the closing line stays up
 * for as long as the player likes, and they move on when they choose. It
 * fires once, and Enter works too (after the keypress that solved it).
 */
export function continueButton(onGo, label = 'Continue') {
  let gone = false;
  const go = () => {
    if (gone || !btn.isConnected) return;
    gone = true;
    document.removeEventListener('keydown', onKey);
    onGo();
  };
  const onKey = (e) => {
    if (!btn.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (e.key !== 'Enter' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.activeElement === btn) return;   // the button's own click handles it
    e.preventDefault();
    go();
  };
  const btn = el('button', { class: 'btn btn-primary btn-continue', type: 'button', onClick: go }, label);
  // wait a beat so the Enter that solved the puzzle doesn't also skip past it
  setTimeout(() => { if (btn.isConnected) { document.addEventListener('keydown', onKey); btn.focus({ preventScroll: false }); } }, 250);
  return el('div', { class: 'continue-row' }, btn);
}

/* --- misc ----------------------------------------------------------------- */

export function mmss(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Click-to-select interaction shared by the ordering puzzles. */
export function makeSelector() {
  let picked = null;
  let pickedNode = null;
  return {
    get value() { return picked; },
    pick(value, node) {
      if (pickedNode) pickedNode.classList.remove('picked');
      if (picked === value) { picked = null; pickedNode = null; return null; }
      picked = value; pickedNode = node;
      if (node) node.classList.add('picked');
      return picked;
    },
    clear() {
      if (pickedNode) pickedNode.classList.remove('picked');
      picked = null; pickedNode = null;
    },
  };
}

/* --- hint counters --------------------------------------------------------- */

// A figure sitting cross-legged in meditation, wrapped in a soft blue glow.
const HINT_ICON = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="12" cy="12.5" r="11.5" fill="#6fb6ff" opacity=".14"/>
  <circle cx="12" cy="12.5" r="8.6" fill="#8cc8ff" opacity=".22"/>
  <circle cx="12" cy="12.5" r="5.6" fill="#b8dcff" opacity=".28"/>
  <g fill="#eef6ff" stroke="#eef6ff" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="12" cy="5.9" r="2.2" stroke="none"/>
    <path d="M9.1 9.4Q12 8.3 14.9 9.4L14.5 15.4H9.5Z" stroke-width=".6"/>
    <path d="M9.3 10 6.6 16.4M14.7 10 17.4 16.4" fill="none" stroke-width="1.5"/>
    <path d="M4.3 18.6Q12 13.9 19.7 18.6Q12 20.9 4.3 18.6Z" stroke-width=".6"/>
  </g>
</svg>`;

/** One meditating figure per hint; spent ones go grey. */
export const hintIcons = (max, used) => Array.from({ length: max }, (_, i) =>
  el('span', { class: `hint-icon${i < used ? ' is-spent' : ''}`, html: HINT_ICON }));
