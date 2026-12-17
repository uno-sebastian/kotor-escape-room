/**
 * Room 3 — Kashyyyk, the Shadowlands.
 *
 * A Rakatan machine on the forest floor guards the third pillar. Its
 * hologram asks three questions and wants each answered the way one stored
 * mind would answer it. (The mind is yours, from before; the game never says
 * so. The last line, "Proceed, conqueror", is the only hint.)
 *
 * Every answer is a number on the keypad. Each question has two honest
 * numbers, the kind one and the pattern's:
 *   1. Captured:        years you serve        1 loyal  / 2 pattern
 *   2. The broken code: day the fleet leaves   3 warn   / 7 pattern
 *   3. Famine:          rations for the sick   20 fair  / 10 pattern
 * A wrong answer wakes the machine's defenses: a short fight, then the same
 * question again. No time is lost. Progress is saved per question.
 */

import { el, readMs } from '../ui.js';
import { hologram, holoPad } from '../art/kashyyyk.js';

export const INTRO = 'What this place knows is sealed inside it. Only one mind may open it. Answer as it would. Stray from the pattern, and my defenses wake.';

export const QUESTIONS = [
  {
    id: 'captured',
    say: 'You and an ally are taken and held apart. Neither knows what the other will say.',
    card: `<div class="holo-label">Years in prison (you / him)</div>
      <table class="holo-table">
        <tr><th></th><th>He stays silent</th><th>He talks</th></tr>
        <tr><th>You stay silent</th><td>1 / 1</td><td>5 / 0</td></tr>
        <tr><th>You talk</th><td>0 / 5</td><td>2 / 2</td></tr>
      </table>`,
    ask: 'Your ally is the pattern, too. How many years do you serve?',
    answer: '2',
    right: 'Yes. Trust is a debt someone else collects.',
    wrong: (v) => ({
      0: 'You counted on his silence. Your ally is no fool.',
      1: 'Loyalty. The pattern has none.',
      5: 'You trusted him. He talked.',
    })[v] || 'That is not the pattern.',
  },
  {
    id: 'code',
    say: 'At war, you crack the enemy’s code. Knowledge kept is a weapon kept. Reveal that you know, and they change everything.',
    card: `<div class="holo-label">Intercepts</div>
      <ul class="holo-list">
        <li>Day 5: they bomb your city, Telos.</li>
        <li>Telos can be evacuated with <b>2 days’</b> warning.</li>
        <li>Day 10: their eastern line is unguarded, for one day only.</li>
        <li>Your fleet takes <b>3 days</b> to reach any target. It must arrive the day the line opens, not before.</li>
      </ul>`,
    ask: 'On which day does your fleet leave?',
    answer: '7',
    right: 'The city burned. The war ended. The pattern did the arithmetic.',
    wrong: (v) => (v === '3' ? 'You warned Telos. They saw it. They know.'
      : Number(v) < 7 ? 'Your fleet arrived early. They saw it.'
        : 'You missed the opening.'),
  },
  {
    id: 'famine',
    say: 'Famine. Your stores will not feed everyone.',
    card: `<div class="holo-label">The stores</div>
      <ul class="holo-list">
        <li>You have <b>100</b> rations.</li>
        <li>Hungry soldiers overthrow generals. They need <b>60</b>.</li>
        <li>Hungry workers strike. They need <b>30</b>.</li>
        <li>The sick can do nothing. Shared fairly by headcount, they would get <b>20</b>.</li>
      </ul>`,
    ask: 'How many rations go to the sick?',
    answer: '10',
    right: 'The border held. The factories ran. The pattern is complete.',
    wrong: (v) => ({
      20: 'Fair. The soldiers went hungry. They came for you.',
      0: 'Waste. The pattern spends everything it has.',
    })[v] || 'Count again.',
  },
];

const FIGHT = 'Panels in the machine slide open and two battle droids unfold, shields humming. It is a short, ugly fight. When it is over, the hologram is waiting as if nothing happened.';

const holoSvg = () => `
  <svg viewBox="-80 -186 160 214" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <polygon points="-34,18 34,18 60,-150 -60,-150" fill="#7fe6ff" opacity=".07"/>
    <g transform="translate(0 18)">${holoPad()}</g>
    <g class="holo-float" transform="translate(0 -4) scale(.92)">${hologram('puzzle')}</g>
  </svg>`;

const boltsSvg = () => `
  <svg class="holo-bolts" viewBox="0 0 300 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 14 L300 34" /><path d="M300 10 L0 44" style="animation-delay:.18s"/><path d="M0 50 L300 22" style="animation-delay:.36s"/>
  </svg>`;

export default {
  id: 'kashyyyk',
  title: 'The Evaluation',
  hotspotLabel: 'The hologram',
  brief: 'An old machine in a clearing on the forest floor. Its hologram flickers into focus as you come close, and studies you.',
  hints: [
    'The machine isn’t asking what’s right. It wants the pattern: it serves itself, whatever the others choose. It never shows what it knows. It feeds only those who could unseat it.',
    'Your ally reasons exactly as you do, so what does each of you choose? Telos gets no warning, and the fleet arrives on day 10. Feed the soldiers and the workers first; the sick get what is left.',
    'Two years. Day seven. Ten rations.',
  ],

  render(api) {
    const saved = api.load();
    // 0 is the greeting; 1 to 3 are the questions
    let step = Number.isInteger(saved.step) ? Math.min(Math.max(saved.step, 0), QUESTIONS.length) : 0;

    const root = el('div', { class: 'puzzle-grid holo-room' });
    const figure = el('div', { class: 'holo-stage', html: holoSvg() });
    const talk = el('div', { class: 'holo-talk' });
    let solving = false;

    const persist = () => api.save({ step });
    const speak = () => { figure.classList.remove('is-speaking'); void figure.offsetWidth; figure.classList.add('is-speaking'); };
    const line = (text, cls = '') => el('p', { class: `holo-say ${cls}` }, `“${text}”`);
    const go = (label, act) => {
      const b = el('button', { class: 'btn btn-primary', type: 'button' }, label);
      b.addEventListener('click', act);
      return b;
    };

    function greet() {
      speak();
      talk.replaceChildren(line(INTRO), go('Begin the evaluation', () => { api.sfx.click(); step = 1; persist(); ask(); }));
    }

    function ask() {
      const q = QUESTIONS[step - 1];
      speak();
      figure.classList.remove('is-hostile');
      const display = el('output', { class: 'holo-display', 'aria-live': 'polite' }, '');
      const type = (k) => {
        if (k === 'C') display.textContent = '';
        else if (k === '↵') { if (display.textContent) answer(q, display.textContent); }
        else if (display.textContent.length < 3) display.textContent += k;
      };
      const pad = el('div', { class: 'holo-pad' },
        ...['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '↵'].map((k) => {
          const b = el('button', { class: `holo-key${k === '↵' ? ' is-enter' : ''}`, type: 'button',
            'aria-label': k === '↵' ? 'Enter' : k === 'C' ? 'Clear' : k }, k);
          b.addEventListener('click', () => { api.sfx.pick(); type(k); });
          return b;
        }));

      talk.replaceChildren(
        el('p', { class: 'holo-count' }, `Question ${step} of ${QUESTIONS.length}`),
        line(q.say),
        el('div', { class: 'holo-card', html: q.card }),
        el('p', { class: 'holo-ask' }, q.ask),
        el('div', { class: 'holo-entry' }, display, pad));

      // the keyboard works too, while this question is on screen
      const onKey = (e) => {
        if (!pad.isConnected) { document.removeEventListener('keydown', onKey); return; }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (/^[0-9]$/.test(e.key)) type(e.key);
        else if (e.key === 'Enter') type('↵');
        else if (e.key === 'Backspace') display.textContent = display.textContent.slice(0, -1);
        else return;
        e.preventDefault();
      };
      document.addEventListener('keydown', onKey);
    }

    function answer(q, value) {
      if (solving) return;
      if (value.replace(/^0+(?=\d)/, '') === q.answer) {
        api.sfx.place();
        step += 1;
        persist();
        speak();
        const last = step > QUESTIONS.length;
        if (last) { talk.replaceChildren(line(q.right), finale()); return; }
        const next = go('Next question', () => { api.sfx.click(); ask(); });
        talk.replaceChildren(line(q.right), next);
        // Enter on the keyboard presses it, until it is gone
        const onKey = (e) => {
          if (!next.isConnected) { document.removeEventListener('keydown', onKey); return; }
          if (e.key !== 'Enter' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
          e.preventDefault();
          document.removeEventListener('keydown', onKey);
          next.click();
        };
        document.addEventListener('keydown', onKey);
        return;
      }
      fight(q, value);
    }

    function fight(q, value) {
      api.wrong();
      figure.classList.add('is-hostile');
      root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake');
      talk.replaceChildren(el('div', { class: 'holo-fight' },
        el('p', { class: 'holo-label' }, 'Pattern rejected'),
        line(q.wrong(value), 'is-hostile'),
        el('div', { html: boltsSvg() }),
        el('p', {}, FIGHT),
        go('Face the hologram again', () => { api.sfx.click(); ask(); })));
    }

    function finale() {
      solving = true;
      const back = line('…Proceed, conqueror.', 'holo-welcome');
      setTimeout(() => { speak(); back.classList.add('is-shown'); }, 1400);
      setTimeout(() => api.solve(), 1400 + readMs('Pattern match. …Proceed, conqueror.', 2200));
      return el('div', {}, line('Pattern match.'), back);
    }

    if (step === 0) greet(); else ask();
    root.append(el('div', { class: 'holo-layout' }, figure, talk));
    return root;
  },
};
