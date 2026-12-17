/**
 * Single source of truth for a run. Everything the UI draws comes from here,
 * and every change is persisted so a refresh mid-run is survivable.
 */

const KEY = 'kotor-escape-run-v1';
export const START_SECONDS = 45 * 60;
export const HINT_PENALTY = 3 * 60;
export const MAX_HINTS = 3;

function blank() {
  return {
    v: 1,
    secondsLeft: START_SECONDS,
    running: false,
    hintsUsed: 0,
    hintTier: {},        // roomId -> how many hints revealed for that room
    currentRoom: 'dantooine',
    solved: [],          // roomIds
    items: [],           // itemIds, in the order collected
    lines: [],           // lines earned (no room awards any now)
    journal: [],         // { id, title, text }
    puzzles: {},         // roomId -> puzzle-local persisted state
    seen: [],            // roomIds whose first-entry intro has already played
    muted: false,
    finished: null,      // 'escaped' | 'trapped'
    test: false,         // test mode (the typed cheat): this run is flagged, never a normal one
  };
}

let state = blank();
const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  for (const fn of listeners) fn(state);
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  }, 250);
}

/** Mutate state through here so persistence and redraws never drift apart. */
export function update(patch, { silent = false } = {}) {
  state = typeof patch === 'function' ? patch(state) : { ...state, ...patch };
  save();
  if (!silent) emit();
  return state;
}

export function get() { return state; }

export function hasSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed && parsed.v === 1 && !parsed.finished && parsed.secondsLeft > 0
      && (parsed.solved.length > 0 || parsed.secondsLeft < START_SECONDS);
  } catch { return false; }
}

/** Old journal titles, oldest wording first, and what they read now. */
const OLD_TITLES = [
  [/ — the house whispers$/, ' — through the Force'],
  [/^The Star Map opens$/, 'The Ruin Answers'],
  [/^The Pillar Opens$/, 'The Ruin Answers'],
  [/^The Machine Opens$/, 'The Machine Answers'],
  [/^The Ruin Opens$/, 'The Deep Answers'],
  [/^The Tomb Opens$/, 'The Tomb Answers'],
  [/^The Forge — Control Chamber — /, 'The Station — Control Chamber — '],
];

/** Old clue and hint wording that gave the trail away; journal entries keep their text, so swap it. */
const OLD_TEXT = [
  ['The lit route points to a world of twin suns', 'The echo shows you a world of twin suns'],
  ['The second route on the map leads to a world of giant trees', 'The echo you carry out shows you a world of giant trees'],
  ['The next route on the map leads to a world with no land at all', 'The echo: no land at all'],
  ['The last route on the map leads to a dead red world', 'It shows you a dead red world'],
  ['Five pillars, five routes, and every one of them ends at the same point that no chart has ever shown.',
    'Five echoes, and every one of them was pointing at the same place, somewhere no chart has ever shown.'],
  ['The coordinates go along that line', 'The echoes go along that line'],
  ['each set of coordinates sits one stroke on', 'each echo sits one stroke on'],
  ['The forge feeds on life.', 'The station feeds on life.'],
];

/** Saves from before a rewrite carry the old journal wording; bring them up to date. */
function retitle(entry) {
  const title = OLD_TITLES.reduce((t, [from, to]) => t.replace(from, to), entry.title);
  const text = OLD_TEXT.reduce((t, [from, to]) => t.replace(from, to), entry.text ?? '');
  return title === entry.title && text === (entry.text ?? '') ? entry : { ...entry, title, text };
}

/**
 * The last room used to be the séance parlour ('ritual'). It is the forge now,
 * with a different puzzle: move the player across and drop the old progress.
 */
function fromRitual(s) {
  if (!s.puzzles?.ritual && s.currentRoom !== 'ritual' && !s.solved.includes('ritual') && !s.hintTier?.ritual) return s;
  const { ritual: _p, ...puzzles } = s.puzzles || {};
  const { ritual: _h, ...hintTier } = s.hintTier || {};
  return {
    ...s, puzzles, hintTier,
    currentRoom: s.currentRoom === 'ritual' ? 'forge' : s.currentRoom,
    solved: s.solved.filter((id) => id !== 'ritual'),
  };
}

export function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    if (parsed && parsed.v === 1) {
      state = fromRitual({ ...blank(), ...parsed, running: false });
      state.journal = state.journal.map(retitle);
      emit();
      return true;
    }
  } catch { /* fall through */ }
  return false;
}

export function reset() {
  const muted = state.muted;
  state = { ...blank(), muted };
  save();
  emit();
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

/* --- convenience readers -------------------------------------------------- */

export const isSolved = (roomId) => state.solved.includes(roomId);
export const hasItem = (itemId) => state.items.includes(itemId);
export const hintsLeft = () => (state.test ? Infinity : MAX_HINTS - state.hintsUsed);

/** Puzzle modules stash their own progress here without knowing about storage. */
export function puzzleState(roomId, patch) {
  if (patch === undefined) return state.puzzles[roomId] || {};
  const next = { ...(state.puzzles[roomId] || {}), ...patch };
  update({ puzzles: { ...state.puzzles, [roomId]: next } }, { silent: true });
  return next;
}
