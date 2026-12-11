import { JSDOM } from 'jsdom';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://example.org/', pretendToBeVisual: true });
for (const k of ['window', 'document', 'localStorage', 'HTMLElement', 'Node',
  'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'Event', 'KeyboardEvent']) {
  try { globalThis[k] = dom.window[k]; } catch { /* read-only */ }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => dom.window.document.querySelector(s);
const $$ = (s) => Array.from(dom.window.document.querySelectorAll(s));
const txt = (n) => (n?.textContent || '').trim();
const findByText = (sel, needle) => $$(sel).find((n) => txt(n).includes(needle));

let failures = 0;
const check = (l, ok, extra = '') => { console.log(`${ok ? '  ok  ' : ' FAIL '} ${l}${extra ? ' — ' + extra : ''}`); if (!ok) failures++; };

await import('../js/main.js');
const S = await import('../js/state.js');

$('#btn-begin').click(); await sleep(20);
for (let i = 0; i < 3; i++) { $('#btn-story-next').click(); await sleep(10); }

console.log('\n— hints —');
const before = S.get().secondsLeft;
$('#btn-hint').click(); await sleep(20);
check('hint charges three minutes', before - S.get().secondsLeft === 180, `${before} → ${S.get().secondsLeft}`);
check('first hint is the gentlest tier', txt($('#overlay-body')).includes('three datapads'));
check('one skull spent', $$('.skull.is-spent').length === 1);
$('.overlay-close').click(); await sleep(10);
$('#btn-hint').click(); await sleep(20);
check('second hint escalates', txt($('#overlay-body')).includes('floor under each console'));
$('.overlay-close').click(); await sleep(10);
$('#btn-hint').click(); await sleep(20);
check('third hint gives the answer', txt($('#overlay-body')).includes('Console 2.'));
$('.overlay-close').click(); await sleep(10);
check('hint button now disabled', $('#btn-hint').disabled === true);
check('hints logged to the journal', S.get().journal.length === 3);

console.log('\n— wrong answers —');
const consoles = () => $$('#overlay-body .console');
const FATES = { grassland: 'life', oceanic: 'life', arboreal: 'life', barren: 'death', desert: 'death', volcanic: 'death' };
const judge = async (fates) => {
  for (const [world, fate] of Object.entries(fates)) {
    $(`#overlay-body .world-card[data-world="${world}"] .fate-btn[data-fate="${fate}"]`).click(); await sleep(3);
  }
  findByText('#overlay-body button', 'Enter the judgement').click(); await sleep(20);
};
$$('.hotspot')[0].click(); await sleep(20);
consoles()[2].click(); await sleep(10);
check('the cracked console shocks you', txt($('#overlay-body .verdict')).includes('jolt'));
check('a wrong console keeps you at the consoles', consoles().length === 5 && !$('#overlay-body .world-card'));
consoles()[4].click(); await sleep(10);
check('the droid\'s console is a decoy', txt($('#overlay-body .verdict')).includes('droid'));
consoles()[1].click(); await sleep(10);
findByText('#overlay-body button', 'Enter the judgement').click(); await sleep(10);
check('an incomplete judgement is refused without a reset', txt($('#overlay-body .verdict')).includes('Every world') && $$('#overlay-body .world-card').length === 6);
await judge({ ...FATES, desert: 'life', oceanic: 'death' });
check('a wrong judgement resets to the consoles', consoles().length === 5 && !$('#overlay-body .world-card'));
check('the saved judgement is cleared too', Object.keys(S.puzzleState('dantooine').fates || {}).length === 0 && S.puzzleState('dantooine').stage === 1);
check('still unsolved', S.get().solved.length === 0);

console.log('\n— stage 2 survives a closed overlay —');
consoles()[1].click(); await sleep(10);
$('.overlay-close').click(); await sleep(10);
$$('.hotspot')[0].click(); await sleep(20);
check('reopening returns to the world quiz', $$('#overlay-body .world-card').length === 6);

// now solve it properly
await judge(FATES);
await sleep(700);
$('.overlay-close').click(); await sleep(20);

console.log('\n— persistence —');
check('a run is saved', S.hasSave() === true);
const snapshot = S.get();
S.update({ secondsLeft: 1234 });
await sleep(320); // let the debounced write land
S.load();
check('reload restores solved rooms', S.get().solved.includes('dantooine'));
check('reload restores the inventory', S.get().items.includes('map_dantooine'));
check('reload restores the clock', S.get().secondsLeft === 1234);
check('reload holds the clock rather than resuming it', S.get().running === false);
check('lab puzzle state survives independently', typeof S.puzzleState('lab') === 'object');

console.log('\n— running out of time —');
S.update({ secondsLeft: 2 });
const Game = await import('../js/game.js');
Game.startClock();
await sleep(2400);
check('the trapped ending fires', $('#screen-end').classList.contains('is-active'));
check('ending copy matches the loss', txt($('#end-title')).includes('candles go out'));
check('save is cleared after an ending', S.hasSave() === false);
check('rank for a loss', txt($$('#end-stats dd')[3]) === 'Houseguest');

console.log('\n— the game-master timer —');
$('#btn-again').click(); await sleep(20);
$('#btn-gm').click(); await sleep(20);
check('gm screen opens at 40:00', txt($('#gm-clock')) === '40:00');
$('#gm-hint').click(); await sleep(10);
check('gm hint charges three minutes', txt($('#gm-clock')) === '37:00');
$('#gm-escaped').click(); await sleep(10);
check('gm marks an escape', txt($('#gm-status')) === 'Escaped');
$('#gm-reset').click(); await sleep(10);
check('gm resets cleanly', txt($('#gm-clock')) === '40:00' && txt($('#gm-status')) === 'Ready');

console.log(`\n${failures ? `${failures} FAILURE(S)` : 'edge cases passed'}\n`);
process.exit(failures ? 1 : 0);
