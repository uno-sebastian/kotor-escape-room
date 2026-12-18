import { JSDOM } from 'jsdom';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://example.org/', pretendToBeVisual: true });
globalThis.__echoesReadScale = 0;   // reading pauses at their old minimums, for the tests

for (const k of ['window', 'document', 'localStorage', 'HTMLElement', 'Node',
  'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'Event', 'KeyboardEvent']) {
  try { globalThis[k] = dom.window[k]; } catch { /* read-only global */ }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => dom.window.document.querySelector(s);
const $$ = (s) => Array.from(dom.window.document.querySelectorAll(s));
const body = () => $('#overlay-body');
const txt = (n) => (n.textContent || '').trim();

let failures = 0;
function check(label, ok, extra = '') {
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${label}${extra ? ' — ' + extra : ''}`);
  if (!ok) failures++;
}
const click = (n) => { if (!n) throw new Error('missing node to click'); n.click(); };

/** A solved puzzle shows Continue straight away: press it. */
async function carryOn(label = 'Continue is up the moment it is solved') {
  await sleep(5);
  const b = $('#overlay-body .btn-continue');
  check(label, !!b);
  if (b) b.click();
  await sleep(30);
}

const findByText = (sel, needle) => $$(sel).find((n) => txt(n).includes(needle));

await import('../js/main.js');

console.log('\n— booting —');
check('title screen is active', $('#screen-title').classList.contains('is-active'));

click($('#btn-begin'));
await sleep(30);
check('story screen shows the first beat', txt($('.story-line')).startsWith('Dantooine.'));
click($('#btn-story-next')); await sleep(10);
click($('#btn-story-next')); await sleep(10);
click($('#btn-story-next')); await sleep(30);
check('game screen is active', $('#screen-game').classList.contains('is-active'));
check('clock is running', txt($('#clock-state')) === 'Running');
check('six room seals rendered', $$('.room-seal').length === 6);
check('only room 1 is unlocked', $$('.room-seal:not([disabled])').length === 1);

async function openPuzzleHere() {
  const spot = $$('.hotspot').find((h) => !txt(h).includes('Already'));
  click(spot);
  await sleep(20);
  return body();
}
async function rewardText() { await sleep(600); return txt(body()); }
async function dismissReward() {
  await sleep(600);
  const go = findByText('#overlay-body button', 'Go to');
  if (go) { click(go); await sleep(30); }
  else { click($('.overlay-close')); await sleep(30); }
}

/* ---------------- room 1: Dantooine ruins ---------------- */
console.log('\n— dantooine —');
await openPuzzleHere();
check('two consoles', $$('#overlay-body .console').length === 2);
const answer = async (side, worlds) => {
  click($(`#overlay-body .console[data-side="${side}"]`)); await sleep(10);
  for (const w of worlds) { click($(`#overlay-body .world-pick[data-world="${w}"]`)); await sleep(3); }
  click(findByText('#overlay-body button', 'Enter')); await sleep(10);
};
// right (death) first, to show either order works
await answer('right', ['barren', 'desert', 'volcanic']);
check('the death console closes once answered', $('#overlay-body .console[data-side="right"]').disabled === true);
await answer('left', ['grassland', 'oceanic', 'arboreal']);
check('both channels lit in the chamber', $('#overlay-body .floor-seam.is-lit') !== null);
await carryOn();
await sleep(1200);
check('dantooine solved', $$('.inv-slot.is-held').length === 1);
check('the main room shows the channels lit', $$('#scene .ruin-channel').length === 2);
await sleep(1100);
check('the echo is the reward', (await rewardText(), txt($('#overlay-title'))).includes('Echo — Dantooine'));
await dismissReward();
check('moved to Tatooine', txt($('#hud-room')) === 'Tatooine — The Dune Sea');

/* ---------------- room 2: Tatooine, solution A ---------------- */
console.log('\n— tatooine —');
await openPuzzleHere();
const verdictNow = () => txt($('#overlay-body .verdict'));
const trip = async (who) => {
  if (who) { click($(`#overlay-body .dune-fig[data-who="${who}"]`)); await sleep(3); }
  click(findByText('#overlay-body button', 'Go through the tunnel')); await sleep(5);
};
check('three to lead out, plus you', $$('#overlay-body .dune-side[data-side="in"] .dune-fig').length === 4);
await trip('krayt'); await trip(null); await trip('tech');
check('the cub bleats when first left alone', verdictNow().includes('bleats for its herd'));
await trip('krayt');
check('the tech objects to the hatchling going back in', verdictNow().includes('back in there'));
await trip('cub'); await trip(null); await trip('krayt');
check('everyone is out on the sand', $$('#overlay-body .dune-side[data-side="out"] .dune-fig').length === 4);
await carryOn();
await sleep(1200);
check('tatooine solved', $$('.inv-slot.is-held').length === 2);
check('the cave mouth is sealed in the scene', $$('#scene .cave-rubble').length === 1);
check('the mines go off in the tunnel', $$('#scene .dune-boom').length === 1);
await sleep(2500);   // the reward waits for the blast
check('the chamber seals as the reward', (await rewardText()).includes('The Chamber Seals') && $$('.inv-slot.is-held').length === 2);
await dismissReward();

/* ---------------- room 3: Kashyyyk ---------------- */
console.log('\n— kashyyyk —');
check('moved to Kashyyyk', txt($('#hud-room')) === 'Kashyyyk — The Shadowlands');
check('the hologram is in the scene', $$('#scene .holo-fig').length === 1);
await openPuzzleHere();
const key = (k) => click($$('#overlay-body .holo-key').find((b) => txt(b) === k));
const enter = async (v) => { for (const c of v) key(c); key('↵'); await sleep(5); };
const nextQuestion = async () => { click(findByText('#overlay-body button', 'Next question')); await sleep(5); };
click(findByText('#overlay-body button', 'Begin')); await sleep(5);
check('question 1 asks for years', txt(body()).includes('How many years'));
await enter('1');
check('a loyal answer starts a fight', txt($('#overlay-body .holo-fight')).includes('Loyalty'));
click(findByText('#overlay-body button', 'Face the hologram')); await sleep(5);
check('the same question comes back', txt(body()).includes('How many years'));
await enter('2'); await nextQuestion();
await enter('3');
check('warning Telos is rejected', txt($('#overlay-body .holo-fight')).includes('warned Telos'));
click(findByText('#overlay-body button', 'Face the hologram')); await sleep(5);
// the keyboard: digits, Enter to submit, then Enter for "Next question"
const press = (k) => dom.window.document.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
press('7'); press('Enter'); await sleep(5);
check('Enter on the keyboard submits the answer', txt(body()).includes('pattern did the arithmetic'));
press('Enter'); await sleep(5);
check('Enter presses Next question', txt(body()).includes('How many rations'));
await enter('10');
check('the hologram says proceed, conqueror', txt(body()).includes('Proceed, conqueror'));
await carryOn();
await sleep(600);
check('kashyyyk map taken', $$('.inv-slot.is-held').length === 3);
check('the machine answers as the reward', (await rewardText()).includes('The Machine Answers'));
check('the hologram is gone from the scene', $$('#scene .holo-fig').length === 0);
await dismissReward();

/* ---------------- room 4: Manaan ---------------- */
console.log('\n— manaan —');
check('moved to Manaan', txt($('#hud-room')) === 'Manaan — The Rift');
await openPuzzleHere();
check('the rift is a 10 x 8 grid', $$('#overlay-body .sea-cell').length === 80);
check('two survey beacons on the map', $$('#overlay-body .sea-cell.is-beacon').length === 2);
check('no stun pulse before a hint', !findByText('#overlay-body button', 'stun pulse'));
const steer = async (d) => { click($('#overlay-body .sea-arrow.is-' + d)); await sleep(900); };
const seaLog = () => txt($('#overlay-body .sea-log'));
dom.window.document.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
await sleep(300);
check('the arrow keys steer the sub', txt($('#overlay-body .sea-moves')) === '1');
await steer('R'); await steer('U');
check('the nest drives the sub back', seaLog().includes('sharks'));
click(findByText('#overlay-body button', 'Start again')); await sleep(10);
check('start again clears the moves', txt($('#overlay-body .sea-moves')) === '0');
for (const d of 'RURD') await steer(d);
await steer('R');
check('the dock alone does not stop the sub', seaLog().includes('straight over the dock'));
for (const d of 'DLU') await steer(d);
check('docked the long way round', seaLog().includes('Docked in 8 moves'));
check('the sharks never knew', txt(body()).includes('never knew'));
await carryOn();
await sleep(600);
check('manaan map taken', $$('.inv-slot.is-held').length === 4);
check('the deep answers as the reward', (await rewardText()).includes('The Deep Answers'));
await dismissReward();

/* ---------------- room 5: Korriban ---------------- */
console.log('\n— korriban —');
check('moved to Korriban', txt($('#hud-room')) === 'Korriban — The Valley of the Dark Lords');
check('the jedi is in the scene', $$('#scene .tomb-pad-glow').length === 1);
click($$('.hotspot').find((h) => txt(h) === 'Jedi Student')); await sleep(20);
check('the jedi opens his datapad', $$('#overlay-body .tomb-pad-pick').length === 5);
click($$('#overlay-body .tomb-pad-pick')[2]); await sleep(5);
check('the datapad reads a legend', txt($('#overlay-body .tomb-pad')).includes('first to call himself') && txt($('#overlay-body .tomb-line')).includes('He was a Jedi. Like us.'));
check('the datapad names the lords', txt($('#overlay-body .tomb-pad-picks')).includes('Naga Sadow'));
check('nobody is named Revan or Malak', !/Revan|Malak/.test(txt(body())));
click($('.overlay-close')); await sleep(30);
await openPuzzleHere();
check('the puzzle has no datapad', !$('#overlay-body .tomb-pad'));
const statue = (id) => $(`#overlay-body .tomb-statue[data-id="${id}"]`);
const plinth = (slot) => $(`#overlay-body .tomb-zone[data-slot="${slot}"]`);
const place = async (id, slot) => { click(statue(id)); await sleep(3); click(plinth(slot)); await sleep(3); };
const seal = async () => { click(findByText('#overlay-body button', 'Break the seal')); await sleep(10); };
check('six plinths, five statues in the sand', $$('#overlay-body .tomb-zone').length === 6 && $$('#overlay-body .tomb-pool .tomb-statue').length === 5);
click(statue('C')); await sleep(3);
check('clicking a statue picks it up', !!$('#overlay-body .tomb-statue.is-picked'));
click(statue('C')); await sleep(3);
check('clicking it again puts it down', !$('#overlay-body .tomb-statue.is-picked'));
await seal();
check('the seal wants every lord up', txt($('#overlay-body .tomb-msg')).includes('Every lord needs a plinth'));
// wrong: Kressh and Sadow swapped at the base, everything else right
await place('B', 'T'); await place('C', 'ML'); await place('A', 'MR'); await place('E', 'BL'); await place('D', 'BR');
check('a placed statue shows its name and epitaph', txt(plinth('T').parentElement).includes('Marka Ragnos') && txt(plinth('T').parentElement).includes('hundred years'));
await seal();
check('a wrong order holds the seal', txt($('#overlay-body .tomb-msg')).includes('grinds'));
// swap: pick Sadow up off BR and drop him on BL; Kressh goes to BR
await place('D', 'BL');
check('a full plinth swaps', !!plinth('BL').querySelector('[data-id="D"]') && !!plinth('BR').querySelector('[data-id="E"]'));
// a statue goes back to the sand and up again
click(statue('A')); await sleep(3); click($('#overlay-body .tomb-pool')); await sleep(3);
check('a statue can go back to the sand', $$('#overlay-body .tomb-pool .tomb-statue').length === 1);
await place('A', 'MR');
await seal();
check('the seal opens', txt($('#overlay-body .tomb-msg')).includes('still empty'));
check('room for one more', txt($('#overlay-body .tomb-msg')).includes('room for one more'));
await carryOn();
await sleep(600);
check('korriban map taken', $$('.inv-slot.is-held').length === 5);
check('the tomb answers as the reward', (await rewardText()).includes('The Tomb Answers'));
await dismissReward();

/* ---------------- room 6: the forge ---------------- */
console.log('\n— the forge —');
check('the forge unlocked', $$('.room-seal:not([disabled])').length === 6);
check('standing in the station', txt($('#hud-room')) === 'The Station — Control Chamber');
check('no Addams left in the room', !/Itt|séance/i.test(txt($('#scene-caption'))));
await openPuzzleHere();
check('three stages on the schematic', $$('#overlay-body .forge-sec').length === 3);
// stage 1: collected order along the stroke, from the top
const STROKE = [0, 2, 4, 1, 3];
for (let step = 0; step < 5; step++) {
  click($$('#overlay-body .offer')[step]); await sleep(3);
  click($$('#overlay-body .point')[STROKE[step]]); await sleep(3);
}
check('all five points filled', $$('#overlay-body .point.filled').length === 5);
click(findByText('#overlay-body button', 'Align the collectors'));
await sleep(20);
check('the star stage lights', $$('#overlay-body .forge-sec.is-lit').length === 1);
await carryOn('the star stage waits for Continue');
// stage 2: the life worlds
check('on to the battery', $$('#overlay-body .forge-pod').length === 6);
for (const w of ['Grassland', 'Oceanic', 'Arboreal']) { click(findByText('#overlay-body .forge-pod', w)); await sleep(3); }
click(findByText('#overlay-body button', 'Close the circuit'));
await carryOn('the battery waits for Continue');
// stage 3: the foundry floor
check('seven echoes on the floor', $$('#overlay-body .forge-ghost').length === 7);
check('a body in one berth', $$('#overlay-body .forge-berth.is-body').length === 1);
click($$('#overlay-body .forge-ghost')[2]); await sleep(5);
check('an echo speaks when clicked', txt($('#overlay-body .forge-speech')).includes('Brask'));
click($('#overlay-body .forge-droid')); await sleep(5);
check('the droid plays its log', txt($('#overlay-body .forge-log')).includes('Ask the yellow star'));
const padKey = (k) => click($$('#overlay-body .holo-key').find((b) => txt(b) === k));
for (const k of '1552') padKey(k);
padKey('↵'); await sleep(5);
check('believing Brask is wrong', txt($('#overlay-body .forge-settler .verdict')).includes('DO NOT MATCH'));
await sleep(700);
for (const k of '1052') press(k);
press('Enter'); await sleep(20);
check('the keyboard enters the code', txt($('#overlay-body .forge-settler .verdict')).includes('foundries wake'));
await carryOn('the last stage waits for Continue');
// the last scene: the puzzle closes, the station powers up, then the seat dialogue
const cs = () => $('#cutscene');
const csLine = () => txt($('#cutscene .cs-line'));
const inBottom = () => !!$('#cutscene .cs-bar-bottom .cs-line');
const inTop = () => !!$('#cutscene .cs-bar-top .cs-line');
const speaking = () => $('#cutscene .cs-bust.is-speaking')?.classList.contains('cs-jedi') ? 'jedi' : $('#cutscene .cs-you.is-speaking') ? 'you' : '';
const fresh = () => $$('#cutscene .cs-reply:not(.is-used)').length;
const used = () => $$('#cutscene .cs-reply.is-used').length;
check('the puzzle closes after three stages', $('#overlay').hidden && !!cs());
check('the station powers up in the scene', $$('#scene .forge-conduit.is-waking').length === 4);
check('the HUD is hidden', document.body.classList.contains('is-cutscene'));
check('the window is still shuttered', !!$('#scene .forge-shutter') && !document.body.classList.contains('is-window-open'));
press('Enter'); await sleep(5);
check('the shutter opens before the dialogue', document.body.classList.contains('is-window-open') && cs().classList.contains('is-powering'));
press('Enter'); await sleep(5);
check('the letterbox bars close in', !cs().classList.contains('is-powering'));
press('Enter'); await sleep(5);
check('you both come into frame', !!$('#cutscene .cs-you.is-in') && !!$('#cutscene .cs-jedi.is-in'));
check('his figure in the room scene can be hidden', !!$('#scene .forge-jedi') && document.body.classList.contains('is-cutscene'));
press('Enter'); await sleep(5);
check('the Jedi Student hangs back, in the bottom bar', csLine().includes('meant it to stay shut') && speaking() === 'jedi'
  && inBottom() && !$('#cutscene .cs-bar-top').textContent && !$('#cutscene .cs-who'));
press('Enter'); await sleep(5);
check('then his line moves up and one reply waits below', $$('#cutscene .cs-bar-bottom .cs-reply').length === 1 && inTop() && csLine().includes('stay shut') && speaking() === 'you');
click($('#cutscene .cs-reply')); await sleep(5);
check('you sit at the front console', csLine().includes('You sit at the front console') && inBottom());
press('Enter'); await sleep(5);
check('he felt it stir', csLine().includes('barely stirring') && speaking() === 'jedi');
press('Enter'); await sleep(5);
check('three thoughts', fresh() === 3 && used() === 0);
click(findByText('#cutscene .cs-reply', 'never wake again')); await sleep(5);
check('the light thought gets an answer', csLine().includes('Better it’s us'));
press('Enter'); await sleep(5);
check('the light thought stays, faded', fresh() === 2 && used() === 1 && $('#cutscene .cs-reply').classList.contains('is-used'));
press('2'); await sleep(5);
check('the neutral thought too (by number)', csLine().includes('only weight in the room'));
press('Enter'); await sleep(5);
check('two faded, one fresh, numbers kept', fresh() === 1 && used() === 2 && txt($$('#cutscene .cs-reply')[2]).startsWith('3.'));
press('1'); await sleep(5);
check('a faded thought can be picked again', csLine().includes('Better it’s us'));
press('Enter'); await sleep(5);
click(findByText('#cutscene .cs-reply', 'what I could build')); await sleep(20);
check('the station answers the dark thought', csLine().includes('station answers it'));
await sleep(2800);
check('the scene is gone', !cs());
check('the HUD is back', !document.body.classList.contains('is-cutscene'));
check('the window stays open afterwards', !!$('#scene .forge-shutter.is-open') && !document.body.classList.contains('is-window-open'));
check('ending screen shown', $('#screen-end').classList.contains('is-active'));
check('the thank-you shows after a win', !$('#end-thanks').hidden && txt($('#end-thanks')).includes('BioWare'));
check('escaped ending', txt($('#end-title')) === 'The station wakes' && txt($('#end-blurb')).includes('smiles'));
const stats = $$('#end-stats dd').map(txt);
check('stats populated', stats.length === 4 && /^\d\d:\d\d$/.test(stats[0]), stats.join(' | '));
check('the story comes first, the results wait', !$('#end-story').hidden && $('#end-results').hidden);
click($('#btn-end-next')); await sleep(5);
check('then the results: you did it', $('#end-story').hidden && !$('#end-results').hidden
  && txt($('#end-kicker')) === 'You did it!' && txt($('#end-headline')) === 'Run complete');
check('every world ticked off', $$('#end-worlds li.is-done').length === 6);
check('the rank says what it took', txt($('#end-rank-note')).length > 0 && /^\d\d:\d\d$/.test(stats[1]));

console.log(`\n${failures ? `${failures} FAILURE(S)` : 'full playthrough passed'}\n`);
process.exit(failures ? 1 : 0);
