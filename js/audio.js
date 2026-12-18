/**
 * Every sound in the game is generated at runtime with the Web Audio API,
 * so the project ships with no binary assets at all. Each world has its own
 * ambient bed (a drone, a sparse motif, sometimes wind or wildlife); effects
 * are short envelopes on oscillators and filtered noise.
 */

let ctx = null;
let master = null;
let ambience = null;
let muted = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  return ctx;
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.5, ctx.currentTime, 0.08);
}

export function isMuted() { return muted; }

/** Must be called from a user gesture — browsers block audio otherwise. */
export function unlock() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume();
}

function env(node, { attack = 0.01, decay = 0.25, peak = 0.5 } = {}) {
  const g = ctx.createGain();
  const t = ctx.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  node.connect(g);
  g.connect(master);
  return { g, stopAt: t + attack + decay + 0.05 };
}

function tone(freq, opts = {}) {
  const c = ensure();
  if (!c) return;
  const osc = c.createOscillator();
  osc.type = opts.type || 'triangle';
  osc.frequency.setValueAtTime(freq, c.currentTime);
  if (opts.glide) {
    osc.frequency.exponentialRampToValueAtTime(opts.glide, c.currentTime + (opts.decay || 0.25));
  }
  const { stopAt } = env(osc, opts);
  osc.start();
  osc.stop(stopAt);
}

function noise({ decay = 0.3, peak = 0.25, freq = 900, type = 'lowpass' } = {}) {
  const c = ensure();
  if (!c) return;
  const len = Math.max(1, Math.floor(c.sampleRate * decay));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  src.connect(filter);
  const { stopAt } = env(filter, { attack: 0.005, decay, peak });
  src.start();
  src.stop(stopAt);
}

/* --- the ambient beds ----------------------------------------------------- */

/*
 * One bed per world. Each is a filtered drone, a slow breath on its volume, a
 * sparse motif, and optionally wind (looped noise through a moving band-pass)
 * and an occasional extra sound. Dantooine's ruins and the station share one.
 */
const THEMES = {
  // the ruins: a detuned D drone and a wandering D minor pluck
  ruins: {
    drone: [[73.42, 'sawtooth', 0.5], [110.00, 'sawtooth', 0.18], [146.83, 'sine', 0.18]], lp: 320, level: 0.10,
    motif: [293.66, 349.23, 440.00, 349.23, 293.66, 261.63], every: 2600, chance: 0.55,
    voice: { type: 'triangle', peak: 0.07, decay: 1.4, mult: 2 },
  },
  // the Dune Sea: an open A drone, hot wind, and a bright, bent scale
  tatooine: {
    drone: [[55.00, 'triangle', 0.5], [82.41, 'sine', 0.3], [110.00, 'sawtooth', 0.08]], lp: 520, level: 0.09,
    wind: { freq: 700, q: 0.8, gain: 0.5, sweep: 400 },
    motif: [440.00, 466.16, 554.37, 587.33, 659.25, 587.33, 554.37, 466.16], every: 2200, chance: 0.5,
    voice: { type: 'sawtooth', peak: 0.03, decay: 0.6, mult: 1 },
  },
  // the Shadowlands: a deep G under the trees, a woody pentatonic, and things chirping
  kashyyyk: {
    drone: [[49.00, 'sine', 0.6], [73.42, 'triangle', 0.25], [98.00, 'sawtooth', 0.06]], lp: 260, level: 0.11,
    motif: [196.00, 220.00, 293.66, 329.63, 392.00, 329.63], every: 3000, chance: 0.5,
    voice: { type: 'triangle', peak: 0.08, decay: 0.9, mult: 1 },
    extra: { every: 1900, chance: 0.4, play: () => {
      const f = 1800 + Math.random() * 1400;
      [0, 90, 180].slice(0, 1 + Math.floor(Math.random() * 3)).forEach((d) =>
        setTimeout(() => tone(f, { type: 'sine', peak: 0.025, decay: 0.07, glide: f * 1.35 }), d));
    } },
  },
  // the rift: everything muffled by deep water, a slow shimmer, bubbles
  manaan: {
    drone: [[43.65, 'sine', 0.7], [65.41, 'sine', 0.35], [87.31, 'triangle', 0.12]], lp: 180, level: 0.13, breath: 0.08,
    motif: [698.46, 783.99, 880.00, 987.77, 880.00], every: 3400, chance: 0.45,
    voice: { type: 'sine', peak: 0.04, decay: 2.4, mult: 1 },
    extra: { every: 1300, chance: 0.45, play: () => {
      const f = 260 + Math.random() * 200;
      tone(f, { type: 'sine', peak: 0.04, decay: 0.12, glide: f * 2.6 });
    } },
  },
  // the Valley of the Dark Lords: a tritone drone, dry wind, and a slow tolling bell
  korriban: {
    drone: [[65.41, 'sawtooth', 0.45], [92.50, 'sawtooth', 0.2], [130.81, 'sine', 0.15]], lp: 240, level: 0.10,
    wind: { freq: 320, q: 1.2, gain: 0.35, sweep: 160 },
    motif: [130.81, 155.56, 123.47, 185.00], every: 4200, chance: 0.6,
    voice: { type: 'sine', peak: 0.09, decay: 3.2, mult: 1, partial: 2.76 },
  },
};

let theme = 'ruins';
let noiseBuf = null;

function windNoise(c) {
  if (!noiseBuf) {
    const len = c.sampleRate * 2;
    noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  return src;
}

/** Build a bed and fade it in. Returns what is needed to fade it out again. */
function bed(c, t) {
  const bus = c.createGain();
  bus.gain.setValueAtTime(0.0001, c.currentTime);
  bus.gain.linearRampToValueAtTime(t.level, c.currentTime + 1.6);
  bus.connect(master);
  const nodes = [];

  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = t.lp;
  for (const [f, type, gain] of t.drone) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.detune.value = (Math.random() - 0.5) * 8;
    const g = c.createGain();
    g.gain.value = gain;
    o.connect(g); g.connect(lp);
    o.start();
    nodes.push(o);
  }

  // a slow breath so the drone never sits perfectly still
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = (t.breath ?? 0.05) / t.level;   // as a share of the bed's volume
  const breath = c.createGain();   // the breath rides on its own gain, so the fades stay clean
  breath.gain.value = 1;
  lfo.connect(lfoGain); lfoGain.connect(breath.gain);
  lp.connect(breath); breath.connect(bus);
  lfo.start();
  nodes.push(lfo);

  if (t.wind) {
    const src = windNoise(c);
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = t.wind.freq;
    bp.Q.value = t.wind.q;
    const sweep = c.createOscillator();
    const sweepGain = c.createGain();
    sweep.frequency.value = 0.05 + Math.random() * 0.04;
    sweepGain.gain.value = t.wind.sweep;
    sweep.connect(sweepGain); sweepGain.connect(bp.frequency);
    const g = c.createGain();
    g.gain.value = t.wind.gain;
    src.connect(bp); bp.connect(g); g.connect(bus);
    src.start(); sweep.start();
    nodes.push(src, sweep);
  }

  let step = 0;
  const timers = [setInterval(() => {
    if (muted || !ctx) return;
    if (Math.random() < t.chance) {
      const f = t.motif[step % t.motif.length] * t.voice.mult;
      tone(f, { type: t.voice.type, peak: t.voice.peak, decay: t.voice.decay, attack: 0.02 });
      if (t.voice.partial) tone(f * t.voice.partial, { type: 'sine', peak: t.voice.peak * 0.25, decay: t.voice.decay * 0.6, attack: 0.02 });
      step++;
    }
  }, t.every)];
  if (t.extra) {
    timers.push(setInterval(() => {
      if (!muted && ctx && Math.random() < t.extra.chance) t.extra.play();
    }, t.extra.every));
  }
  return { bus, nodes, timers, name: null };
}

function fadeOut(a) {
  a.timers.forEach(clearInterval);
  if (!ctx) return;
  const now = ctx.currentTime;
  a.bus.gain.cancelScheduledValues(now);
  a.bus.gain.setValueAtTime(a.bus.gain.value, now);
  a.bus.gain.linearRampToValueAtTime(0.0001, now + 1.2);
  setTimeout(() => {
    try { a.nodes.forEach((n) => n.stop()); } catch { /* already stopped */ }
    a.bus.disconnect();
  }, 1400);
}

/** Start the bed for the current world (it carries on until stopped). */
export function startAmbience() {
  const c = ensure();
  if (!c || ambience) return;
  ambience = bed(c, THEMES[theme]);
  ambience.name = theme;
}

/**
 * Which world's bed to play: `ruins`, `tatooine`, `kashyyyk`, `manaan` or
 * `korriban`. If a bed is playing it crossfades to the new one.
 */
export function setAmbience(name) {
  if (!THEMES[name]) name = 'ruins';
  theme = name;
  if (!ambience || ambience.name === name) return;
  fadeOut(ambience);
  ambience = bed(ctx, THEMES[name]);
  ambience.name = name;
}

export function stopAmbience() {
  if (!ambience) return;
  fadeOut(ambience);
  ambience = null;
}

/* --- effects -------------------------------------------------------------- */

export const sfx = {
  click:   () => tone(420, { type: 'square', peak: 0.06, decay: 0.05 }),
  pick:    () => tone(660, { type: 'sine', peak: 0.1, decay: 0.09 }),
  place:   () => tone(330, { type: 'sine', peak: 0.12, decay: 0.14 }),
  open:    () => { noise({ decay: 0.5, peak: 0.12, freq: 1600, type: 'highpass' }); tone(196, { peak: 0.1, decay: 0.5 }); },
  wrong:   () => tone(150, { type: 'sawtooth', peak: 0.14, decay: 0.3, glide: 80 }),
  solved:  () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => tone(f, { type: 'triangle', peak: 0.16, decay: 0.7 }), i * 110)); },
  hint:    () => { noise({ decay: 0.9, peak: 0.1, freq: 700 }); tone(233, { peak: 0.09, decay: 0.9, glide: 466 }); },
  item:    () => { tone(880, { type: 'sine', peak: 0.14, decay: 0.5 }); setTimeout(() => tone(1174, { type: 'sine', peak: 0.1, decay: 0.8 }), 90); },
  thud:    () => { noise({ decay: 0.16, peak: 0.32, freq: 320 }); tone(72, { type: 'sine', peak: 0.28, decay: 0.22, glide: 40 }); },
  tick:    () => tone(1200, { type: 'square', peak: 0.03, decay: 0.03 }),
  thunder: () => { noise({ decay: 2.4, peak: 0.5, freq: 260 }); tone(48, { type: 'sawtooth', peak: 0.3, decay: 2.2 }); },
  shutter: () => { noise({ decay: 3.2, peak: 0.35, freq: 190 }); tone(58, { type: 'sawtooth', peak: 0.16, decay: 3, glide: 36 }); },
  victory: () => { [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => tone(f, { type: 'triangle', peak: 0.18, decay: 1.4 }), i * 150)); },
  doom:    () => { [220, 207.65, 196, 164.81].forEach((f, i) => setTimeout(() => tone(f, { type: 'sawtooth', peak: 0.2, decay: 1.2 }), i * 260)); },
};
