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
check('first hint is the gentlest tier', txt($('#overlay-body')).includes('names are hard enough'));
check('one hint spent', $$('.hint-icon.is-spent').length === 1);
$('.overlay-close').click(); await sleep(10);
$('#btn-hint').click(); await sleep(20);
check('second hint escalates', txt($('#overlay-body')).includes('only its half'));
$('.overlay-close').click(); await sleep(10);
$('#btn-hint').click(); await sleep(20);
check('third hint gives the answer', txt($('#overlay-body')).includes('Left console, life: grassland, oceanic, arboreal'));
$('.overlay-close').click(); await sleep(10);
check('hint button now disabled', $('#btn-hint').disabled === true);
check('hints logged to the journal', S.get().journal.length === 3);

console.log('\n— wrong answers —');
const consoleBtn = (side) => $(`#overlay-body .console[data-side="${side}"]`);
const pick = async (worlds) => { for (const w of worlds) { $(`#overlay-body .world-pick[data-world="${w}"]`).click(); await sleep(3); } };
const enter = async () => { findByText('#overlay-body button', 'Enter').click(); await sleep(10); };
const LIFE = ['grassland', 'oceanic', 'arboreal'];
const DEATH = ['barren', 'desert', 'volcanic'];
$$('.hotspot')[0].click(); await sleep(20);
check('two consoles, no datapads', $$('#overlay-body .console').length === 2 && !$('#overlay-body .datapads'));
consoleBtn('left').click(); await sleep(10);
check('the left console asks for life', txt($('#overlay-body .term-text')).includes('gave life'));
check('pictures shown after the first hint', $$('#overlay-body .world-art').length === 6);
check('the screen offers three numbered choices', $$('#overlay-body .term-choices li').length === 3);
await enter();
check('an empty answer is refused without a reset', txt($('#overlay-body .term-reply')).includes('at least one') && $$('#overlay-body .world-pick').length === 6);
await pick(['grassland']);
$$('#overlay-body .term-choice').find((n) => txt(n) === 'Kick the computer.').click(); await sleep(10);
check('kicking the computer hurts', txt($('#overlay-body .term-reply')) === 'You kick the computer. Your foot hurts.');
check('kicking changes nothing else', $$('#overlay-body .world-pick').length === 6
  && $('#overlay-body .world-pick[data-world="grassland"]').getAttribute('aria-pressed') === 'true'
  && !txt($('#overlay-body .verdict')).includes('Error'));
await pick(['grassland']); // undo the pick before the real answer
await pick(LIFE); await enter();
check('a correct console closes', consoleBtn('left').disabled === true && !$('#overlay-body .world-pick'));
check('its progress is saved', S.puzzleState('dantooine').done.life === true);
consoleBtn('right').click(); await sleep(10);
check('the right console asks for death', txt($('#overlay-body .term-text')).includes('ended'));
await pick(['barren', 'desert']); await enter(); // one short
check('a wrong answer shows an error', txt($('#overlay-body .verdict')).includes('Error'));
check('a wrong answer resets BOTH consoles', !consoleBtn('left').disabled && !consoleBtn('right').disabled);
check('the saved progress is cleared too', S.puzzleState('dantooine').done.life === false && S.puzzleState('dantooine').done.death === false);
consoleBtn('left').click(); await sleep(10);
await pick([...LIFE, 'desert']); await enter(); // one too many
check('an extra world is wrong too', !consoleBtn('left').disabled && txt($('#overlay-body .verdict')).includes('Error'));
check('still unsolved', S.get().solved.length === 0);

console.log('\n— progress survives a closed overlay —');
consoleBtn('left').click(); await sleep(10);
await pick(LIFE); await enter();
consoleBtn('right').click(); await sleep(10);
await pick(['volcanic']);
$('.overlay-close').click(); await sleep(10);
$$('.hotspot')[0].click(); await sleep(20);
check('reopening returns to the open console', $$('#overlay-body .world-pick').length === 6 && $('#overlay-body .world-pick[data-world="volcanic"]').getAttribute('aria-pressed') === 'true');
$$('#overlay-body button').find((n) => txt(n) === 'Step back.').click(); await sleep(10);
check('the finished console stays closed', consoleBtn('left').disabled === true);

// now solve it properly
consoleBtn('right').click(); await sleep(10);
await pick(DEATH); await enter();
await sleep(1200 + 1700);
check('solved once both are done', S.get().solved.includes('dantooine'));
check('the scene lights the floor channels', $$('#scene .ruin-channel').length === 2);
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

console.log('\n— tatooine: failures, safe pairs, reload, solution B —');
const Game = await import('../js/game.js');
Game.goTo('tatooine'); await sleep(20);
check('standing in Tatooine', txt($('#hud-room')) === 'Tatooine — The Dune Sea');
const openTunnel = async () => { $$('.hotspot').find((h) => txt(h).includes('tunnel')).click(); await sleep(20); };
await openTunnel();
const fig = (who) => $(`#overlay-body .dune-fig[data-who="${who}"]`);
const sideOf = (who) => fig(who)?.closest('.dune-side')?.dataset.side;
const verdictNow = () => $('#overlay-body .verdict');
const trip = async (who) => {
  if (who) { fig(who).click(); await sleep(3); }
  findByText('#overlay-body button', 'Go through the tunnel').click(); await sleep(5);
};
const allInside = () => ['you', 'tech', 'krayt', 'cub'].every((w) => sideOf(w) === 'in');
const failedWith = (frag) => verdictNow().classList.contains('is-no') && txt(verdictNow()).includes(frag) && allInside();
check('everyone starts inside', allInside());
await trip(null);
check('all three left together fail', failedWith('mines go for everyone'));
await trip('cub');
check('tech + hatchling fail', failedWith('A net snaps out'));
await trip('tech');
check('hatchling + cub fail', failedWith('very full hatchling'));
check('a failure resets the trips', S.puzzleState('tatooine').trips === 0 && txt($('#overlay-body .dune-trips')) === 'Trips: 0');
check('still unsolved after failures', !S.get().solved.includes('tatooine'));
fig('tech').click(); await sleep(3);
check('picking someone marks them', fig('tech').getAttribute('aria-pressed') === 'true');
fig('krayt').click(); await sleep(3);
check('only one passenger at a time', fig('krayt').getAttribute('aria-pressed') === 'true' && fig('tech').getAttribute('aria-pressed') === 'false');
fig('krayt').click(); await sleep(3);
check('clicking again unpicks', fig('krayt').getAttribute('aria-pressed') === 'false');
await trip('krayt');
check('tech + cub left together are safe', sideOf('tech') === 'in' && sideOf('cub') === 'in' && sideOf('krayt') === 'out' && !verdictNow().classList.contains('is-no'));
check('the trip counter counts', txt($('#overlay-body .dune-trips')) === 'Trips: 1');
check('people on the far side cannot be picked', fig('tech').disabled === true && fig('krayt').disabled === false);
await trip(null); await trip('cub'); await trip('krayt');
check('the cub bleats when first left alone (solution B)', txt(verdictNow()).includes('bleats for its herd'));
check('no objection when the tech is still inside', !txt(verdictNow()).includes('back in there'));

$('.overlay-close').click(); await sleep(10);
await sleep(320); // let the debounced write land
S.puzzleState('tatooine', { where: { tech: 'out', krayt: 'out', cub: 'out' }, you: 'out' }); // scribble over memory only
S.load();
await openTunnel();
check('reload keeps who is where', sideOf('you') === 'in' && sideOf('tech') === 'in' && sideOf('krayt') === 'in' && sideOf('cub') === 'out');
check('reload keeps the trip count', txt($('#overlay-body .dune-trips')) === 'Trips: 4');
await trip('tech'); await trip(null); await trip('krayt');
await sleep(1200 + 1300);
check('solution B solves the room', S.get().solved.includes('tatooine') && S.get().items.includes('map_tatooine'));
$('.overlay-close').click(); await sleep(20);

console.log('\n— running out of time —');
S.update({ secondsLeft: 2 });
Game.startClock();
await sleep(2400);
check('the trapped ending fires', $('#screen-end').classList.contains('is-active'));
check('ending copy matches the loss', txt($('#end-title')).includes('trail goes cold'));
check('save is cleared after an ending', S.hasSave() === false);
check('rank for a loss', txt($$('#end-stats dd')[3]) === 'Stranded');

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
