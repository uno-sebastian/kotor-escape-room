/** The run itself: clock, room navigation, hints, rewards and the two endings. */

import * as S from './state.js';
import * as A from './audio.js';
import { $, el, showScreen, openOverlay, closeOverlay, overlayIsOpen, toast, mmss, hintIcons, continueButton } from './ui.js';
import { ROOMS, roomById, roomIndex } from './rooms.js';
import { ITEMS, ITEM_ORDER } from './items.js';
import { stillInside } from './scenes.js';
import { playFinale, finaleIsOn, endFinale } from './finale.js';

let ticker = null;
let warned = false;

/* --- unlocking ------------------------------------------------------------ */

export function isUnlocked(room) {
  const st = S.get();
  if (st.test) return true;   // test mode: every seal opens
  if (room.needsAll) return ITEM_ORDER.every((i) => st.items.includes(i));
  const i = roomIndex(room.id);
  return i === 0 || st.solved.includes(ROOMS[i - 1].id);
}

/* --- clock ---------------------------------------------------------------- */

export function startClock() {
  S.update({ running: true });
  if (ticker) return;
  ticker = setInterval(() => {
    const st = S.get();
    if (!st.running) return;
    const left = st.secondsLeft - 1;
    if (left <= 0) {
      S.update({ secondsLeft: 0, running: false });
      finish('trapped');
      return;
    }
    if (left === 300 && !warned) { warned = true; toast('Five minutes left. The trail is going cold.'); A.sfx.doom(); }
    S.update({ secondsLeft: left }, { silent: true });
    paintClock();
  }, 1000);
}

export function stopClock() {
  clearInterval(ticker);
  ticker = null;
  S.update({ running: false }, { silent: true });
}

function paintClock() {
  const st = S.get();
  const clock = $('#clock');
  clock.textContent = mmss(st.secondsLeft);
  clock.classList.toggle('is-urgent', st.secondsLeft <= 300);
  $('#clock-state').textContent = st.running ? 'Running' : 'Held';
}

/* --- painting ------------------------------------------------------------- */

export function paint() {
  const st = S.get();
  const room = roomById(st.currentRoom) || ROOMS[0];

  paintClock();
  $('#hud-room').textContent = room.name;
  A.setAmbience(room.sound);   // each world has its own bed; it crossfades on the way in

  // hints
  $('#hints').replaceChildren(...hintIcons(S.MAX_HINTS, st.hintsUsed));
  $('#btn-hint').disabled = S.hintsLeft() <= 0 || !!st.finished;
  $('#test-badge').hidden = !st.test;

  // room seals
  const nav = $('#roomnav');
  nav.replaceChildren(...ROOMS.map((r, i) => {
    const unlocked = isUnlocked(r);
    const solved = st.solved.includes(r.id);
    const seal = el('button', {
      class: `room-seal${solved ? ' is-solved' : ''}`,
      type: 'button',
      disabled: !unlocked,
      'aria-current': r.id === st.currentRoom ? 'true' : 'false',
      title: unlocked ? r.name : 'Locked',
    }, r.needsAll ? '★' : String(i + 1));
    seal.addEventListener('click', () => goTo(r.id));
    return seal;
  }));

  // inventory
  $('#inventory').replaceChildren(...ITEM_ORDER.map((id) => {
    const held = st.items.includes(id);
    return el('li', {
      class: `inv-slot${held ? ' is-held' : ''}`,
      title: held ? ITEMS[id].name : 'Not yet found',
      html: ITEMS[id].icon,
    });
  }));

  $('#journal-count').textContent = String(st.journal.length);

  paintScene(room);
}

function paintScene(room, extra = {}) {
  const st = S.get();
  // a room's intro (animation plus one line) plays on the first visit only
  const intro = !!room.intro && !(st.seen || []).includes(room.id);
  const finale = finaleDue(room);
  $('#scene').innerHTML = room.scene(st, { intro, waking: finale, ...extra });
  $('#scene-caption').textContent = room.caption;

  const layer = $('#hotspots');
  // a hotspot tied to a figure goes when the figure has left the scene
  const shown = room.hotspots.filter((h) => !h.who || stillInside(st, h.who));
  layer.replaceChildren(...shown.map((h) => {
    const done = h.action === 'puzzle' && st.solved.includes(room.id);
    const spot = el('button', {
      class: `hotspot${done ? ' is-done' : ''}`,
      type: 'button',
      style: `left:${h.x}%; top:${h.y}%; width:${h.w}%; height:${h.h}%`,
    }, el('span', { class: 'hotspot-label' }, done ? 'Already done' : h.label));
    spot.addEventListener('click', () => {
      A.sfx.click();
      if (h.action === 'puzzle') openPuzzle(room);
      else if (h.action === 'panel') openOverlay(h.label, h.panel(S.get()));
      else openOverlay(h.label, el('div', { class: 'vellum' }, el('p', {}, h.text)));
    });
    return spot;
  }));

  if (intro) {
    S.update({ seen: [...(st.seen || []), room.id] }, { silent: true });
    A.sfx.thunder();
    // the line waits until the dust has settled, then stays up until dismissed
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => showIntro(room), still ? 0 : 2100);
  }

  // the forge's last stage is done: the station powers up, then the seat dialogue
  if (finale && !finaleIsOn() && !overlayIsOpen()) startFinale(room);
}

/* --- the forge's last scene ------------------------------------------------ */

function finaleDue(room) {
  const st = S.get();
  return !!room.puzzle.finaleDue?.(S.puzzleState(room.id)) && !st.solved.includes(room.id) && !st.finished;
}

function startFinale(room) {
  stopClock();   // the last puzzle is done: the dialogue doesn't count against you
  A.sfx.thunder();
  playFinale({
    saved: S.puzzleState(room.id),
    save: (patch) => S.puzzleState(room.id, patch),
    sfx: A.sfx,
    still: !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    done: () => solveRoom(room),
  });
}

function showIntro(room) {
  if (S.get().currentRoom !== room.id) return;
  if (overlayIsOpen()) { setTimeout(() => showIntro(room), 500); return; }
  const go = el('button', { class: 'btn btn-primary', type: 'button', onClick: () => closeOverlay() }, 'Find a way out');
  openOverlay(room.name, el('div', {},
    el('div', { class: 'vellum' }, el('p', {}, room.intro)),
    el('div', { class: 'stack', style: 'justify-content:center; margin-top:1.2rem' }, go)));
}

/* --- navigation ----------------------------------------------------------- */

export function goTo(roomId) {
  const room = roomById(roomId);
  if (!room || !isUnlocked(room)) return;
  // test mode: hand over the coordinates the forge needs
  const st = S.get();
  if (st.test && room.needsAll && !ITEM_ORDER.every((i) => st.items.includes(i))) {
    S.update({ items: [...ITEM_ORDER] }, { silent: true });
  }
  S.update({ currentRoom: roomId });
  A.sfx.open();
}

/* --- puzzles -------------------------------------------------------------- */

function openPuzzle(room) {
  const st = S.get();
  if (finaleDue(room)) { if (!finaleIsOn()) startFinale(room); return; }
  if (st.solved.includes(room.id)) {
    openOverlay(room.puzzle.title, el('div', { class: 'vellum' },
      el('p', {}, 'Done. The ruin has given up what it knew, and there is nothing left here for you.')));
    return;
  }

  // set the moment the puzzle is solved: from then on, closing the puzzle in
  // any way (Continue, the close button, Escape) carries on to the reward
  let won = false;
  const api = {
    sfx: A.sfx,
    say: (m) => toast(m),
    load: () => S.puzzleState(room.id),
    hintsTaken: () => S.get().hintTier[room.id] || 0,
    save: (patch) => {
      S.puzzleState(room.id, patch);
      // the final puzzle is solved: stop the clock now, before any animation
      if (finaleDue(room)) stopClock();
    },
    wrong: () => A.sfx.wrong(),
    solve: () => { won = true; closeOverlay(); },
    /** The puzzle is solved: returns the Continue button to show under its last line. */
    won: () => { won = true; return continueButton(() => closeOverlay()); },
    finale: () => closeOverlay(),   // the scene repaints, sees the forge is ready and plays the last scene
  };

  const body = el('div', {},
    room.puzzle.brief ? el('p', { class: 'puzzle-brief' }, room.puzzle.brief) : null,
    room.puzzle.render(api));
  openOverlay(room.puzzle.title, body, { onClose: () => (won ? solveRoom(room) : paintScene(roomById(S.get().currentRoom))) });
}

function solveRoom(room) {
  const st = S.get();
  if (st.solved.includes(room.id)) return;

  A.sfx.solved();
  const patch = { solved: [...st.solved, room.id] };
  if (room.item) patch.items = [...st.items, room.item];
  if (room.line) patch.lines = [...st.lines, room.line];
  if (room.reward) {
    patch.journal = [...st.journal, {
      id: room.id, title: room.reward.title, text: room.reward.clue,
    }];
  }
  S.update(patch);
  // a room can play a one-off animation in its scene once the puzzle closes
  if (room.blastOnSolve) { paintScene(room, { blast: true }); A.sfx.thunder(); }

  if (room.id === 'forge') { finish('escaped'); return; }

  setTimeout(() => showReward(room), room.rewardDelay ?? 420);
}

function showReward(room) {
  A.sfx.item();
  const slot = $('#inventory').children[ITEM_ORDER.indexOf(room.item)];
  if (slot) { slot.classList.add('just-got'); setTimeout(() => slot.classList.remove('just-got'), 950); }

  const next = ROOMS[roomIndex(room.id) + 1];
  const body = el('div', {},
    el('div', { class: 'vellum' },
      el('h4', {}, room.reward.title),
      el('p', {}, room.reward.text),
      room.line ? el('p', {}, el('em', {}, `“${room.line}”`)) : null,
      el('p', { class: 'muted-note' }, room.reward.clue)),
  );

  if (next) {
    const go = el('button', { class: 'btn btn-primary', type: 'button' }, `Go to ${next.name}`);
    go.addEventListener('click', () => { closeOverlay(); goTo(next.id); });
    body.append(el('div', { class: 'stack', style: 'justify-content:center; margin-top:1.2rem' }, go));
  }

  openOverlay(`Learned: ${ITEMS[room.item].name}`, body);
}

/* --- hints ---------------------------------------------------------------- */

export function takeHint() {
  const st = S.get();
  if (S.hintsLeft() <= 0 || st.finished) return;
  const room = roomById(st.currentRoom);
  if (st.solved.includes(room.id)) {
    toast('This room is finished. Take your hint somewhere it will do some good.');
    return;
  }

  // a room in stages (the forge) gives hints for the stage you are on
  const saved = S.puzzleState(room.id);
  const scope = room.puzzle.hintScope?.(saved) || room.id;
  const hints = room.puzzle.hintsFor?.(saved) || room.puzzle.hints;
  const tier = Math.min(hints.length - 1, st.hintTier[scope] || 0);
  const text = hints[tier];

  // test mode: hints cost nothing and never run out
  S.update({
    hintsUsed: st.test ? st.hintsUsed : st.hintsUsed + 1,
    secondsLeft: st.test ? st.secondsLeft : Math.max(0, st.secondsLeft - S.HINT_PENALTY),
    hintTier: { ...st.hintTier, [scope]: tier + 1 },
    journal: [...st.journal, { id: `${scope}-hint-${tier}`, title: `${room.name} — through the Force`, text }],
  });
  A.sfx.hint();
  openOverlay('Through the Force', el('div', { class: 'vellum' },
    el('p', {}, text),
    el('p', { class: 'muted-note' }, st.test ? 'Test mode: this one was free.' : 'Three minutes, gone. Even the Force takes its time.')));
}

/* --- journal -------------------------------------------------------------- */

export function openJournal() {
  const st = S.get();
  const list = el('div', { class: 'journal-list' });
  if (!st.journal.length) {
    list.append(el('p', { class: 'journal-empty' }, 'Nothing written down yet. Solve something.'));
  } else {
    for (const entry of st.journal) {
      list.append(el('div', { class: 'journal-entry' },
        el('h4', {}, entry.title), el('p', {}, entry.text)));
    }
  }
  if (st.lines.length) {
    list.append(el('div', { class: 'journal-entry' },
      el('h4', {}, 'Lines remembered, so far'),
      ...st.lines.map((l) => el('p', {}, el('em', {}, l)))));
  }
  openOverlay('Journal', list);
}

/* --- endings -------------------------------------------------------------- */

export function finish(how) {
  stopClock();
  endFinale();
  const st = S.get();
  S.update({ finished: how });
  S.clearSave();
  A.stopAmbience();

  const spent = S.START_SECONDS - st.secondsLeft;
  const escaped = how === 'escaped';
  if (!escaped) A.sfx.thunder();

  // first card: what happened
  $('#end-title').textContent = escaped ? 'The station wakes' : 'The trail goes cold';
  $('#end-blurb').textContent = escaped
    ? 'Light runs along the hull, section by section, all the way down to the foundries. The floor starts to hum. Somewhere below you, something heavy rolls out of the dark. Then another. It does not stop. Behind you, the Jedi Student watches the lights come on, and smiles.'
    : 'The clock runs out. The echoes fade, and whatever they were pointing at goes on sleeping. Whoever comes looking next will have to start again from Dantooine.';

  // second card: how you did
  const r = st.test ? null : rank(escaped, spent, st.hintsUsed);
  $('#end-kicker').textContent = escaped ? 'You did it!' : 'Out of time';
  $('#end-headline').textContent = escaped ? 'Run complete' : 'So close';
  $('#end-cheer').textContent = escaped
    ? `Five worlds, one station, and you found your way through all of it${st.secondsLeft > 0 ? `, with ${mmss(st.secondsLeft)} to spare` : ''}. Well played.`
    : `You cleared ${st.solved.length} of ${ROOMS.length} rooms before the clock ran out. The ruins will wait for you.`;
  $('#end-worlds').replaceChildren(...ROOMS.map((room) => {
    const done = st.solved.includes(room.id) || (escaped && room === ROOMS[ROOMS.length - 1]);
    return el('li', { class: done ? 'is-done' : '' },
      el('span', { class: 'end-tick', 'aria-hidden': 'true' }, done ? '✓' : '·'),
      el('span', {}, room.name.split(' — ')[0]),
      el('span', { class: 'sr-only' }, done ? ' (cleared)' : ' (not cleared)'));
  }));
  $('#end-stats').replaceChildren(
    el('div', {}, el('dt', {}, 'Time taken'), el('dd', {}, mmss(spent))),
    el('div', {}, el('dt', {}, 'Time to spare'), el('dd', {}, mmss(Math.max(0, st.secondsLeft)))),
    el('div', {}, el('dt', {}, 'Hints used'), el('dd', {}, `${st.hintsUsed} of ${S.MAX_HINTS}`)),
    el('div', { class: 'end-rank' }, el('dt', {}, 'Rank'), el('dd', {}, r ? r.name : 'Test run')),
  );
  $('#end-rank-note').textContent = r ? r.note : 'Test mode was on, so this run doesn’t get a rank.';
  $('#end-burst').replaceChildren(...(escaped ? Array.from({ length: 18 }, (_, i) =>
    el('span', { style: `--a:${i * 20}deg; --d:${(i % 3) * 0.12}s` })) : []));

  $('#end-thanks').hidden = !escaped;
  $('#end-story').hidden = false;
  $('#end-results').hidden = true;
  $('#end-results').classList.toggle('is-escaped', escaped);
  $('#btn-end-next').onclick = () => {
    $('#end-story').hidden = true;
    $('#end-results').hidden = false;
    if (escaped) A.sfx.victory();
    $('#btn-again').focus();
  };
  showScreen('screen-end');
}

/** Your rank, and what it took (or what the next one takes). */
function rank(escaped, spent, hints) {
  if (!escaped) return { name: 'Stranded', note: 'Reach the station before the clock runs out to earn a rank.' };
  if (spent <= 15 * 60 && hints === 0) return { name: 'Jedi Master', note: 'Under 15 minutes with no hints. The highest rank there is.' };
  if (spent <= 25 * 60 && hints <= 1) return { name: 'Jedi Knight', note: 'Next rank, Jedi Master: under 15 minutes with no hints.' };
  if (hints <= 2) return { name: 'Padawan', note: 'Next rank, Jedi Knight: under 25 minutes with at most one hint.' };
  return { name: 'Initiate', note: 'Next rank, Padawan: finish with at most two hints.' };
}

/* --- menu ----------------------------------------------------------------- */

export function openMenu(onQuit) {
  const body = el('div', {},
    el('div', { class: 'vellum' },
      el('h4', {}, 'How this works'),
      el('p', {}, 'Click anything that glows. Worlds open one at a time, and each one leaves you with an echo. Your progress is saved as you go.'),
      el('p', {}, 'Using the Force costs a hint and three minutes, and gives you a nudge for the world you are standing on: up to three per world, each one plainer than the last.')),
    el('div', { class: 'stack', style: 'justify-content:center; margin-top:1.2rem' },
      el('button', { class: 'btn', type: 'button', onClick: () => { closeOverlay(); S.update({ running: !S.get().running }); paintClock(); toast(S.get().running ? 'The clock resumes.' : 'The clock is held.'); } },
        S.get().running ? 'Hold the clock' : 'Resume the clock'),
      el('button', { class: 'btn', type: 'button', onClick: () => { closeOverlay(); onQuit(); } }, 'Abandon this run')));
  openOverlay('Menu', body);
}
