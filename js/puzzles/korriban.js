/**
 * Room 5 — Korriban, the Valley of the Dark Lords.
 *
 * A tomb seal over a pyramid of six plinths (1 / 2 / 3) and five statues of
 * Sith lords, each labelled with its lord's name. The inscriptions on the seal
 * say who stands where by deed, not by name; one base plinth stays empty. The legends are not in the puzzle: the Jedi
 * out in the valley reads them off his datapad when you click him
 * (jediDatapad, opened from the scene).
 *
 * Statues are dragged onto plinths (pointer events: mouse and touch). Click,
 * or Enter on a focused statue, picks it up; clicking a plinth then puts it
 * there. A full plinth swaps.
 *
 *   the only answer:  Marka Ragnos
 *                   Ajunta Pall · Tulak Hord
 *            Naga Sadow · (empty) · Ludo Kressh
 */

import { el } from '../ui.js';
import { statueGlyph } from '../art/korriban.js';

export const STATUES = [
  { id: 'A', lord: 'Tulak Hord', holds: 'a war mask', short: 'war mask', epitaph: 'the masked conqueror',
    legend: 'He went into every battle behind a mask. World after world fell to him, and he ruled them all as Dark Lord.',
    says: 'Nobody knew his face. Everybody knew his name. That’s how you do it.' },
  { id: 'B', lord: 'Marka Ragnos', holds: 'a sceptre', short: 'sceptre', epitaph: 'who ruled a hundred years',
    legend: 'He held the Sith throne for more than a hundred years. When he died, two lords fought over his crown at his own funeral.',
    says: 'A hundred years and nobody took it from him. He just ran out of time.' },
  { id: 'C', lord: 'Ajunta Pall', holds: 'an exile’s sword', short: 'exile’s sword', epitaph: 'who sat first',
    legend: 'He was a Jedi once. The Order cast him out. He came to Korriban, the Sith knelt, and he was the first to call himself their Dark Lord.',
    says: 'He was a Jedi. Like us. They threw him out, and he built an empire.' },
  { id: 'D', lord: 'Naga Sadow', holds: 'a broken hull plate with a fleet crest', short: 'hull plate', epitaph: 'who sailed to war',
    legend: 'When Ragnos died he took the fleet out into the stars and made war on the Republic. The war was lost. The fleet never came home.',
    says: 'He went after the Republic with everything he had. He lost, sure. But he went.' },
  { id: 'E', lord: 'Ludo Kressh', holds: 'half of a broken crown', short: 'half a crown', epitaph: 'who kept the old ways',
    legend: 'He fought Sadow for the empty throne. He wanted the empire closed and the old ways kept. He never wore the crown.',
    says: 'He wanted to hide. Sadow wanted to fight. I know which one I’d follow.' },
];
const TIERS = [['T'], ['ML', 'MR'], ['BL', 'BM', 'BR']];
const SLOTS = TIERS.flat();
export const ANSWER = { T: 'B', ML: 'C', MR: 'A', BL: 'D', BM: null, BR: 'E' };
const byId = (id) => STATUES.find((s) => s.id === id);

/** Does this placement (slot → statue id) open the seal? Pure, for the tests. */
export const opens = (placed) => SLOTS.every((k) => (placed[k] || null) === ANSWER[k]);

/** The Jedi's datapad, opened by clicking him in the scene: pick a statue, hear its legend. */
export function jediDatapad() {
  const line = el('p', { class: 'tomb-line' }, '“Look at this. They stacked their lords like a pyramid. Names are easy. My datapad can read what they did. Which one?”');
  const pad = el('div', { class: 'tomb-pad' },
    el('div', { class: 'tomb-pad-head' }, 'LORE TRANSLATOR v0.3'),
    el('p', { class: 'tomb-pad-dim' }, 'Pick a statue.'));
  const picks = el('div', { class: 'tomb-pad-picks' }, ...STATUES.map((s) => {
    const b = el('button', { class: 'tomb-pad-pick', type: 'button', 'aria-label': `${s.lord}, holding ${s.holds}`, html: statueGlyph(s.id) },
      el('span', {}, s.lord));
    b.addEventListener('click', () => {
      picks.querySelectorAll('.is-on').forEach((n) => n.classList.remove('is-on'));
      b.classList.add('is-on');
      pad.innerHTML = `<div class="tomb-pad-head">SCAN · ${s.lord.toUpperCase()}</div>
        <p>HOLDS: ${s.holds}</p><p>LEGEND MATCH:<br>${s.legend}</p>`;
      line.textContent = `“${s.says}”`;
    });
    return b;
  }));
  return el('div', { class: 'tomb-datapad' }, line, picks, pad);
}

export default {
  id: 'korriban',
  title: 'The Tomb Seal',
  hotspotLabel: 'Read the seal',
  brief: 'Six plinths stacked like a pyramid in front of the tomb, and five stone lords lying in the sand beside them, a name cut into each base.',
  hints: [
    'Ask the Jedi student about every statue: his datapad reads their legends. They tell you who ruled longest, who wore the mask, who came first, and who fought over the crown.',
    'The top is named outright: the one who ruled a hundred years. Then the masked one goes below him on the right. The two who fought over the crown take the two ends of the base.',
    'Top: Marka Ragnos (sceptre). Middle: Ajunta Pall (sword) on the left, Tulak Hord (mask) on the right. Base: Naga Sadow (hull plate) on the left, the middle left empty, Ludo Kressh (half a crown) on the right.',
  ],

  render(api) {
    const saved = api.load();
    const placed = { ...(saved.placed || {}) };          // slot -> statue id
    let picked = null;                                    // statue id picked up by click/keyboard
    let done = false;

    const root = el('div', { class: 'puzzle-grid tomb-room' });
    const tomb = el('div', { class: 'tomb-seal-wall' });
    const pool = el('div', { class: 'tomb-pool', tabindex: '0', 'aria-label': 'The sand beside the plinths' });
    const msg = el('p', { class: 'tomb-msg', 'aria-live': 'polite' }, ' ');
    const check = el('button', { class: 'btn btn-primary', type: 'button' }, 'Break the seal');

    const persist = () => api.save({ placed });
    const slotOf = (id) => SLOTS.find((k) => placed[k] === id);

    /* --- drawing ---------------------------------------------------------- */

    const statueBtn = (s) => {
      const b = el('button', {
        class: `tomb-statue${picked === s.id ? ' is-picked' : ''}`,
        type: 'button', 'data-id': s.id, 'aria-label': `${s.lord}, holding ${s.holds}`,
        html: statueGlyph(s.id),
      });
      b.append(el('span', { class: 'tomb-statue-label' }, s.lord), el('i', {}, s.short));
      return b;
    };

    const zones = {};
    TIERS.forEach((tier) => {
      const row = el('div', { class: 'tomb-tier' });
      tier.forEach((slot) => {
        const zone = el('div', { class: 'tomb-zone', 'data-slot': slot, tabindex: '0', role: 'button', 'aria-label': `Plinth ${slot}` });
        const epitaph = el('div', { class: 'tomb-epitaph' });
        zones[slot] = { zone, epitaph };
        row.append(el('div', { class: 'tomb-plinth' }, zone, el('div', { class: 'tomb-base' }), epitaph));
      });
      tomb.append(row);
    });

    function draw() {
      SLOTS.forEach((slot) => {
        const { zone, epitaph } = zones[slot];
        const s = placed[slot] && byId(placed[slot]);
        zone.replaceChildren(s ? statueBtn(s) : el('span', { class: 'tomb-empty' }, 'plinth'));
        zone.classList.toggle('is-target', !!picked && placed[slot] !== picked);
        epitaph.textContent = s ? s.epitaph : '';
      });
      const loose = STATUES.filter((s) => !slotOf(s.id));
      pool.replaceChildren(...(loose.length ? loose.map(statueBtn) : [el('span', { class: 'tomb-empty' }, 'all five are up')]));
      pool.classList.toggle('is-target', !!picked && !!slotOf(picked));
    }

    /* --- moving statues --------------------------------------------------- */

    function put(id, slot) {               // slot null = back to the sand
      const from = slotOf(id);
      if (from === slot) return;
      const occupant = slot && placed[slot];
      if (from) delete placed[from];
      if (slot) placed[slot] = id;
      if (occupant && from) placed[from] = occupant;     // swap: the occupant takes the plinth this one left
      api.sfx.place();
      msg.textContent = ' ';
      persist();
    }

    // click / keyboard: a statue picks up; a plinth or the sand puts down
    function onStatue(id) {
      const where = slotOf(id);
      if (picked && picked !== id && where) { put(picked, where); picked = null; draw(); return; }
      if (picked === id) { picked = null; draw(); return; }
      picked = id;
      api.sfx.click();
      draw();
    }
    function onZone(slot) {
      if (!picked) return;
      put(picked, slot);
      picked = null;
      draw();
    }

    let skipClick = false;
    root.addEventListener('click', (e) => {
      if (done) return;
      if (skipClick) { skipClick = false; return; }
      const st = e.target.closest('.tomb-statue');
      if (st) { onStatue(st.dataset.id); return; }
      const zone = e.target.closest('.tomb-zone');
      if (zone) { onZone(zone.dataset.slot); return; }
      if (e.target.closest('.tomb-pool')) onZone(null);
    });
    root.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const t = e.target;
      if (!t.matches('.tomb-zone, .tomb-pool')) return;
      e.preventDefault();
      if (!done) onZone(t.dataset.slot || null);
    });

    // drag and drop with pointer events; a press that never moves is a click
    let press = null;
    let drag = null;
    const dropTarget = (e) => {
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      return hit && hit.closest('.tomb-zone, .tomb-pool');
    };
    const clearOver = () => root.querySelectorAll('.is-over').forEach((z) => z.classList.remove('is-over'));

    // on a phone the plinths and the sand don't fit on one screen, so holding a
    // statue near the top or bottom edge of the panel scrolls it
    const EDGE = 56;
    const scroller = () => {
      for (let n = root.parentElement; n; n = n.parentElement) {
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) return n;
      }
      return null;
    };
    let last = null;
    let autoTimer = 0;
    const autoScroll = () => {
      autoTimer = 0;
      if (!drag || !last || !drag.box) return;
      const r = drag.box.getBoundingClientRect();
      const top = Math.max(r.top, 0);
      const bottom = Math.min(r.bottom, window.innerHeight);
      const step = last.y < top + EDGE ? -(top + EDGE - last.y) / 4
        : last.y > bottom - EDGE ? (last.y - (bottom - EDGE)) / 4 : 0;
      if (!step) return;
      drag.box.scrollTop += Math.max(-18, Math.min(18, step));
      clearOver();
      const t = dropTarget(last);
      if (t) t.classList.add('is-over');
      autoTimer = requestAnimationFrame(autoScroll);
    };

    root.addEventListener('pointerdown', (e) => {
      const st = e.target.closest('.tomb-statue');
      if (!st || done || e.button > 0) return;
      press = { el: st, x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    const onMove = (e) => {
      if (!press || e.pointerId !== press.id) return;
      if (!drag && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) {
        const r = press.el.getBoundingClientRect();
        drag = { el: press.el, dx: press.x - r.left, dy: press.y - r.top, box: scroller() };
        // a placeholder keeps the gap, so nothing jumps while the statue is in the air
        drag.ph = el('div', { class: 'tomb-ph', style: `width:${r.width}px;height:${r.height}px` });
        press.el.after(drag.ph);
        press.el.style.width = `${r.width}px`;
        press.el.classList.add('is-dragging');
        picked = null;
        root.querySelectorAll('.is-picked, .is-target').forEach((n) => n.classList.remove('is-picked', 'is-target'));
      }
      if (!drag) return;
      e.preventDefault();
      drag.el.style.left = `${e.clientX - drag.dx}px`;
      drag.el.style.top = `${e.clientY - drag.dy}px`;
      const t = dropTarget(e);
      clearOver();
      if (t) t.classList.add('is-over');
      last = { clientX: e.clientX, clientY: e.clientY, y: e.clientY };
      if (!autoTimer) autoTimer = requestAnimationFrame(autoScroll);
    };
    const onUp = (e) => {
      if (!press || e.pointerId !== press.id) return;
      cancelAnimationFrame(autoTimer); autoTimer = 0; last = null;
      if (drag) {
        const t = dropTarget(e);
        const id = drag.el.dataset.id;
        clearOver();
        drag.el.classList.remove('is-dragging');
        drag.el.style.cssText = '';
        drag.ph.remove();
        drag = null;
        skipClick = true;
        setTimeout(() => { skipClick = false; }, 0);
        if (t) put(id, t.classList.contains('tomb-zone') ? t.dataset.slot : null);
        draw();
      }
      press = null;
    };
    const onCancel = () => {
      cancelAnimationFrame(autoTimer); autoTimer = 0; last = null;
      if (drag) { drag.el.classList.remove('is-dragging'); drag.el.style.cssText = ''; drag.ph.remove(); drag = null; draw(); }
      clearOver();
      press = null;
    };
    const listen = (on) => {
      const f = on ? 'addEventListener' : 'removeEventListener';
      document[f]('pointermove', onMove);
      document[f]('pointerup', onUp);
      document[f]('pointercancel', onCancel);
    };
    listen(true);
    // drop the document listeners once the overlay is gone
    const watch = setInterval(() => { if (!root.isConnected) { listen(false); clearInterval(watch); } }, 1000);

    /* --- the seal --------------------------------------------------------- */

    check.addEventListener('click', () => {
      if (done) return;
      if (Object.keys(placed).length < 5) {
        msg.textContent = 'Every lord needs a plinth.';
        return;
      }
      if (!opens(placed)) {
        api.wrong();
        msg.textContent = 'The seal grinds, then holds.';
        return;
      }
      done = true;
      picked = null;
      draw();
      check.disabled = true;
      root.classList.add('is-open');
      api.sfx.open();
      msg.textContent = 'The seal splits. Five lords. Six plinths. The one in the middle of the base is still empty. Behind you, the Jedi student says it quietly: “There’s room for one more.”';
      msg.after(api.won());
    });

    draw();

    root.append(el('div', { class: 'tomb-layout' },
      el('div', { class: 'tomb-main' },
        el('div', { class: 'tomb-face' },
          el('div', { class: 'tomb-seal' }, 'SEAL'),
          el('div', { class: 'tomb-inscr', html: `
            Only one rules. He who held the throne a hundred years stands alone at the top.<br>
            The masked conqueror stands below the ruler, on the right as you face the seal.<br>
            The two who fought over the ruler’s crown hold the two ends of the base.<br>
            The first lord stands directly above the one who sailed to war.` }),
          tomb,
          el('div', { class: 'tomb-door' }, 'DOOR'))),
      el('div', { class: 'tomb-side' },
        el('p', { class: 'tomb-label' }, 'In the sand'),
        pool,
        el('p', { class: 'muted-note tomb-note' }, 'Drag a statue onto a plinth, or click it and then click a plinth. The Jedi student outside can read their legends.'),
        el('div', { class: 'stack' }, check), msg)));
    return root;
  },
};
