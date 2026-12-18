import { JSDOM } from 'jsdom';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://example.org/', pretendToBeVisual: true });
globalThis.__echoesReadScale = 0;   // reading pauses at their old minimums, for the tests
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

/** A solved puzzle shows Continue straight away: press it. */
async function carryOn(label = 'Continue is up the moment it is solved') {
  await sleep(5);
  const b = $('#overlay-body .btn-continue');
  check(label, !!b);
  if (b) b.click();
  await sleep(30);
}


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
check('Continue is up the moment it is solved', !!$('#overlay-body .btn-continue'));
$('.overlay-close').click();   // closing it any other way still moves on
await sleep(1200 + 1700);
check('solved once both are done', S.get().solved.includes('dantooine'));
check('the scene lights the floor channels', $$('#scene .ruin-channel').length === 2);
$('.overlay-close').click(); await sleep(20);

console.log('\n— persistence —');
check('a run is saved', S.hasSave() === true);
const snapshot = S.get();
S.update({ secondsLeft: 1234, running: false });   // paused, so a clock tick can't overwrite 1234 before the save lands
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
await carryOn();
await sleep(1200 + 1300);
check('solution B solves the room', S.get().solved.includes('tatooine') && S.get().items.includes('map_tatooine'));
$('.overlay-close').click(); await sleep(20);

console.log('\n— the forge: wrong answers, resume, hints, old saves —');
const { ITEM_ORDER } = await import('../js/items.js');
const Forge = await import('../js/puzzles/forge.js');
const key = (k) => dom.window.document.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: k, bubbles: true }));
const star = (order) => Object.fromEntries(order.map((p, i) => [p, ITEM_ORDER[i]]));
check('star: from the crown', Forge.starIsRight(star([0, 2, 4, 1, 3])));
check('star: any start', Forge.starIsRight(star([4, 1, 3, 0, 2])));
check('star: either direction', Forge.starIsRight(star([1, 4, 2, 0, 3])));
check('star: collected order round the rim is wrong', !Forge.starIsRight(star([0, 1, 2, 3, 4])));
S.update({ items: [...ITEM_ORDER], solved: ['dantooine', 'tatooine', 'kashyyyk', 'manaan', 'korriban'], hintsUsed: 0 });
await sleep(1500); // let Tatooine's late reward land, then put it away
if (!$('#overlay').hidden) { $('.overlay-close').click(); await sleep(10); }
Game.goTo('forge'); await sleep(20);
check('standing in the station', txt($('#hud-room')) === 'The Station — Control Chamber');
const openForge = async () => { $$('.hotspot').find((h) => txt(h).includes('consoles')).click(); await sleep(20); };
await openForge();
const placeStar = async (order) => {
  for (let i = 0; i < 5; i++) {
    $$('#overlay-body .offer')[i].click(); await sleep(3);
    $$('#overlay-body .point')[order[i]].click(); await sleep(3);
  }
  findByText('#overlay-body button', 'Align the collectors').click(); await sleep(10);
};
findByText('#overlay-body button', 'Align the collectors').click(); await sleep(5);
check('the star wants all five', txt($('#overlay-body .verdict')).includes('Not fewer'));
await placeStar([0, 1, 2, 3, 4]);
check('a wrong star order scatters', txt($('#overlay-body .verdict')).includes('scatter'));
await sleep(1000);
check('…and empties the star', $$('#overlay-body .point.filled').length === 0 && (S.puzzleState('forge').done || 0) === 0);
await placeStar([3, 0, 2, 4, 1]); // from the lower left, backwards along the stroke
check('any start, either way, is right', S.puzzleState('forge').done === 1);
await carryOn('the star stage waits for Continue');
for (const w of ['Grassland', 'Oceanic', 'Arboreal', 'Desert']) { findByText('#overlay-body .forge-pod', w).click(); await sleep(3); }
findByText('#overlay-body button', 'Close the circuit').click(); await sleep(10);
check('an extra pod keeps the battery cold', txt($('#overlay-body .verdict')).includes('stays cold') && S.puzzleState('forge').done === 1);
await sleep(1000);
check('…and empties the pods', $$('#overlay-body .forge-pod.is-on').length === 0);
$('.overlay-close').click(); await sleep(10);
$('#btn-hint').click(); await sleep(20);
check('the hint is for the stage you are on', txt($('#overlay-body')).includes('Dantooine consoles told you'));
$('.overlay-close').click(); await sleep(10);
await sleep(320);
S.load();
await openForge();
check('reload resumes at the battery', $$('#overlay-body .forge-pod').length === 6 && $$('#overlay-body .forge-sec.is-lit').length === 1);
$$('#overlay-body .forge-sec')[0].click(); await sleep(5);
check('a lit stage can be looked at again', $$('#overlay-body .point.filled').length === 5 && $$('#overlay-body .point:disabled').length === 5);
$$('#overlay-body .forge-sec')[1].click(); await sleep(5);
for (const w of Forge.LIFE) { findByText('#overlay-body .forge-pod', w).click(); await sleep(3); }
findByText('#overlay-body button', 'Close the circuit').click(); await carryOn('the battery waits for Continue');
const typeCode = async (code) => { for (const k of code) key(k); key('Enter'); await sleep(10); };
const floorSays = () => txt($('#overlay-body .forge-settler .verdict'));
await typeCode('105');
check('three digits are not enough', floorSays().includes('Four workers'));
key('Backspace'); key('Backspace'); key('Backspace'); await sleep(5);
await typeCode('1552');
check('Brask’s lie about Sefa (1552) is wrong', floorSays().includes('DO NOT MATCH') && S.puzzleState('forge').done === 2);
await sleep(700);
await typeCode('1055');
check('Brask’s lie about Kel (1055) is wrong', floorSays().includes('DO NOT MATCH') && S.puzzleState('forge').done === 2);
await sleep(700);
await typeCode('1052');
check('1052 wakes the foundries', S.puzzleState('forge').done === 3);
check('the clock stops the moment the code is right', !S.get().running);
await carryOn('the last stage waits for Continue');
const Finale = await import('../js/finale.js');
const csLine = () => txt($('#cutscene .cs-line'));
const jediSpeaks = () => !!$('#cutscene .cs-jedi.is-speaking');
check('the last stage closes the puzzle', $('#overlay').hidden && !!$('#cutscene'));
const heldAt = S.get().secondsLeft;
await sleep(1100);
check('the clock stops with the last puzzle', !S.get().running && S.get().secondsLeft === heldAt);
check('the station powers up in the scene', $$('#scene .forge-conduit.is-waking').length === 4);
key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5);
check('he hangs back first', csLine().includes('meant it to stay shut') && jediSpeaks());
key('1'); await sleep(5);
check('no reply while he is still speaking', !S.puzzleState('forge').sat && $$('#cutscene .cs-reply').length === 0);
key('Enter'); await sleep(5);
key('1'); await sleep(5);
check('you sit', S.puzzleState('forge').sat === true && csLine().includes('You sit'));
key('Enter'); await sleep(5); key('Enter'); await sleep(5);
const timeBefore = S.get().secondsLeft;
key('1'); await sleep(5); key('Enter'); await sleep(5);
key('2'); await sleep(5); key('Enter'); await sleep(5);
key('1'); await sleep(5); key('Enter'); await sleep(5);
check('light and neutral do nothing', !S.get().solved.includes('forge') && S.get().secondsLeft === timeBefore
  && $$('#cutscene .cs-reply:not(.is-used)').length === 1 && txt($('#cutscene .cs-reply:not(.is-used)')).includes('build'));
check('answered thoughts are saved once each', S.puzzleState('forge').gone.length === 2);
// a reload mid-dialogue goes straight back to it, at the thought you left
Finale.endFinale(); await sleep(320);
S.load(); Game.paint(); await sleep(5);
check('reload plays the last scene again', !!$('#cutscene'));
key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5);
check('…without sitting down twice', csLine().includes('only weight in the room'));
key('Enter'); await sleep(5);
check('…with only the dark thought fresh', $$('#cutscene .cs-reply').length === 3 && $$('#cutscene .cs-reply.is-used').length === 2);
// a save from the four-stage forge, sitting in the seat: straight to the thoughts
Finale.endFinale();
S.puzzleState('forge', { done: 3, seated: true, gone: [], sat: undefined });
Game.paint(); await sleep(5);
key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5); key('Enter'); await sleep(5);
check('an old seated save goes straight to the thoughts', csLine().includes('barely stirring'));
key('Enter'); await sleep(5);
check('…all three of them, none faded', $$('#cutscene .cs-reply').length === 3 && !$('#cutscene .cs-reply.is-used'));
Finale.endFinale();

// an old save, still in the séance parlour
await sleep(320);
const old = { ...S.get(), currentRoom: 'ritual', puzzles: { ...S.get().puzzles, ritual: { phase: 'recite', order: [0, 1] } }, hintTier: { ...S.get().hintTier, ritual: 2 } };
localStorage.setItem('kotor-escape-run-v1', JSON.stringify(old));
S.load();
check('an old save moves to the forge', S.get().currentRoom === 'forge' && !S.get().puzzles.ritual && !S.get().hintTier.ritual);
check('…and keeps the rest', S.get().puzzles.forge?.done === 3 && S.get().items.length === 5);

// an old save whose journal still has the map and pillar wording
localStorage.setItem('kotor-escape-run-v1', JSON.stringify({ ...S.get(), journal: [
  { id: 'dantooine', title: 'The Pillar Opens', text: 'The lit route points to a world of twin suns and endless sand.' },
  { id: 'tatooine', title: 'The Chamber Seals', text: 'The second route on the map leads to a world of giant trees.' },
  { id: 'manaan', title: 'The Ruin Opens', text: 'The last route on the map leads to a dead red world of tombs.' },
  { id: 'forge-sun-hint-0', title: 'The Forge — Control Chamber — through the Force', text: 'The coordinates go along that line in the order you found them.' },
] }));
S.load();
const jr = S.get().journal;
check('old journal titles are renamed', jr[0].title === 'The Ruin Answers' && jr[2].title === 'The Deep Answers'
  && jr[3].title === 'The Station — Control Chamber — through the Force');
check('…and the map wording is gone', !/route|map|coordinates|pillar|forge/i.test(jr.map((e) => e.title + e.text).join(' ')));

console.log('\n— running out of time —');
S.update({ secondsLeft: 2 });
Game.startClock();
await sleep(2400);
check('the trapped ending fires', $('#screen-end').classList.contains('is-active'));
check('ending copy matches the loss', txt($('#end-title')).includes('trail goes cold'));
check('save is cleared after an ending', S.hasSave() === false);
check('the last scene goes with it', !$('#cutscene') && !document.body.classList.contains('is-cutscene'));
check('rank for a loss', txt($$('#end-stats dd')[3]) === 'Stranded');
check('a loss: out of time, fewer ticks', txt($('#end-kicker')) === 'Out of time' && $$('#end-worlds li.is-done').length === 5
  && $$('#end-burst span').length === 0);

console.log('\n— test mode (the typed cheat) —');
const typePhrase = async (text) => { for (const c of text) key(c); await sleep(5); };
$('#btn-again').click(); await sleep(20);
$('#btn-begin').click(); await sleep(20);
for (let i = 0; i < 3; i++) { $('#btn-story-next').click(); await sleep(10); }
for (let i = 0; i < 50 && !$('#screen-game').classList.contains('is-visible'); i++) await sleep(20);   // the phrase only counts once the game screen is up
check('a normal run starts without it', S.get().test === false && $('#test-badge').hidden);
await typePhrase('kotor is not the best');
check('a near miss does nothing', S.get().test === false);
await typePhrase('kotor is the best');
check('typing the phrase turns test mode on', S.get().test === true && !$('#test-badge').hidden);
check('every seal opens', $$('.room-seal:not([disabled])').length === 6);
const tBefore = S.get().secondsLeft;
for (let i = 0; i < 5; i++) { $('#btn-hint').click(); await sleep(10); $('.overlay-close').click(); await sleep(5); }
check('hints are free and unlimited', S.get().hintsUsed === 0 && S.get().secondsLeft >= tBefore - 1
  && !$('#btn-hint').disabled && S.get().journal.length === 5);
Game.goTo('kashyyyk'); await sleep(10);
check('any world can be picked', txt($('#hud-room')).startsWith('Kashyyyk'));
$$('.room-seal')[5].click(); await sleep(10);
check('the station opens with the echoes it needs', txt($('#hud-room')).startsWith('The Station') && S.get().items.length === 5);
Game.goTo('manaan'); await sleep(10);
const posBefore = JSON.stringify(S.puzzleState('manaan'));
$$('.hotspot').find((h) => txt(h).includes('submersible')).click(); await sleep(20);
await typePhrase('kotor is the best');
check('the phrase does not steer the sub', JSON.stringify(S.puzzleState('manaan')) === posBefore);
$('.overlay-close').click(); await sleep(10);
await sleep(320);
check('the save is flagged as a test', JSON.parse(localStorage.getItem('kotor-escape-run-v1')).test === true);
$('#btn-menu').click(); await sleep(10);
findByText('#overlay-body button', 'Abandon').click(); await sleep(20);
$('#btn-begin').click(); await sleep(20);
check('a new run is a normal one again', S.get().test === false);
$('#btn-again').click(); await sleep(10);
await typePhrase('kotor is the best');
$('#btn-begin').click(); await sleep(20);
for (let i = 0; i < 3; i++) { $('#btn-story-next').click(); await sleep(10); }
check('typed on the title screen, the next run is a test run', S.get().test === true && !$('#test-badge').hidden);
Game.stopClock();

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
