import { TIMING } from './useTimeline.js';

/* The whole soundtrack is generated once with the Web Audio API (no audio files)
   and played as a single buffer. If the browser blocks autoplay, playback joins
   at the current point of the animation on the visitor's first interaction. */

const LENGTH = 8.5; // seconds

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function compose(ctx, out, reduced) {
  const sr = ctx.sampleRate;

  // --- hall reverb, built from decaying noise ---
  const impulse = ctx.createBuffer(2, sr * 1.8, sr);
  for (let c = 0; c < 2; c++) {
    const d = impulse.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  reverb.connect(wet).connect(out);

  const white = ctx.createBuffer(1, sr * 2, sr);
  const brown = ctx.createBuffer(1, sr * 2, sr);
  let last = 0;
  for (let i = 0; i < sr * 2; i++) {
    const r = Math.random() * 2 - 1;
    white.getChannelData(0)[i] = r;
    last = (last + 0.02 * r) / 1.02;
    brown.getChannelData(0)[i] = last * 3.5; // deep rumble
  }

  // envelope -> stereo position -> dry output + optional reverb
  function voice(at, length, peak, { attack = 0.01, hold = attack, pan = 0, panTo, send = 0 } = {}) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + attack);
    g.gain.setValueAtTime(peak, at + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    const p = ctx.createStereoPanner();
    p.pan.setValueAtTime(pan, at);
    if (panTo !== undefined) p.pan.linearRampToValueAtTime(panTo, at + length);
    g.connect(p).connect(out);
    if (send) {
      const s = ctx.createGain();
      s.gain.value = send;
      p.connect(s).connect(reverb);
    }
    return g;
  }

  function filter(type, at, length, from, to = from, q = 0.7) {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(to, at + length);
    return f;
  }

  function noise(at, length, peak, { buffer = white, type = 'lowpass', from = 1000, to, q, ...v } = {}) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(filter(type, at, length, from, to, q)).connect(voice(at, length, peak, v));
    src.start(at);
    src.stop(at + length);
  }

  function tone(at, freq, length, peak, { type = 'sine', to, detune = 0, cutoff, ...v } = {}) {
    const o = ctx.createOscillator();
    o.type = type;
    o.detune.value = detune;
    o.frequency.setValueAtTime(freq, at);
    if (to) o.frequency.exponentialRampToValueAtTime(to, at + length);
    const env = voice(at, length, peak, v);
    if (cutoff) o.connect(filter('lowpass', at, length, cutoff[0], cutoff[1])).connect(env);
    else o.connect(env);
    o.start(at);
    o.stop(at + length);
  }

  // --- instruments ---
  // wide, warm strings / brass: three detuned saws per note
  const pad = (at, notes, length, peak, cutoff, attack = 0.5) =>
    notes.forEach((n) =>
      [-11, 0, 11].forEach((detune) =>
        tone(at, hz(n), length, peak, {
          type: 'sawtooth', detune, cutoff, pan: detune / 18,
          attack, hold: Math.max(attack, length - 0.7), send: 0.6,
        })
      )
    );

  const bell = (at, note, peak = 0.12, pan = 0) => {
    tone(at, hz(note), 1.4, peak, { pan, send: 0.9 });
    tone(at, hz(note) * 2.76, 0.5, peak * 0.25, { pan, send: 0.9 });
  };

  const kick = (at, peak = 0.55) => tone(at, 140, 0.35, peak, { to: 42, attack: 0.004 });

  const hit = (at, peak) =>
    noise(at, 0.16, peak, { type: 'bandpass', from: 1900, q: 0.8, attack: 0.003, send: 0.4 });

  const crash = (at, peak) =>
    noise(at, 2.8, peak, { type: 'highpass', from: 4500, attack: 0.005, send: 0.7 });

  function ignition(at) {
    for (let i = 0; i < 14; i++) {
      noise(at + i * 0.028 + Math.random() * 0.015, 0.07, 0.25 + i * 0.015, {
        from: 4000, to: 700, attack: 0.003, pan: Math.random() - 0.5,
      });
    }
    tone(at, 110, 0.9, 0.5, { to: 30, send: 0.3 });
  }

  if (reduced) {
    pad(0, [60, 64, 67, 72], 2.4, 0.03, [500, 3000]);
    bell(0.1, 84);
    return;
  }

  const launch = TIMING.launch / 1000;
  const title = TIMING.title / 1000;
  const subtitle = TIMING.subtitle / 1000;
  const tagline = TIMING.tagline / 1000;
  const done = TIMING.done / 1000;

  // 1. flight: dark A minor -> hopeful F, with a heartbeat that builds
  pad(0, [45, 52, 57, 60], 1.9, 0.022, [250, 1400], 0.4);
  pad(1.6, [41, 53, 57, 60], 1.2, 0.024, [600, 2200]);
  [0.35, 0.7, 1.05, 1.4, 1.75, 2.0, 2.25, 2.45].forEach((t, i) => kick(t, 0.25 + i * 0.035));
  [69, 72, 76, 81, 76, 72, 69, 76, 81, 84].forEach((n, i) =>
    bell(0.3 + i * 0.17, n, 0.035, i % 2 ? 0.6 : -0.6)
  );

  // engine flies from the left to the centre
  ignition(0.03);
  noise(0, 2.9, 0.5, { buffer: brown, from: 220, to: 600, attack: 0.3, hold: 2.4, pan: -0.9, panTo: 0 });
  noise(0, 2.9, 0.09, { type: 'bandpass', from: 700, to: 1700, attack: 0.8, hold: 2.3, pan: -0.9, panTo: 0 });
  [81, 85, 88].forEach((n, i) => bell(1.9 + i * 0.09, n, 0.09, 0.2)); // cheerful wave

  // 2. blast off: engine roar sweeps up and away to the right
  ignition(launch - 0.2);
  noise(launch, 1.5, 0.7, { from: 250, to: 7000, attack: 0.5, hold: 0.8, panTo: 0.85, send: 0.4 });
  noise(launch, 1.4, 0.55, { buffer: brown, from: 800, to: 200, attack: 0.1, panTo: 0.7 });
  pad(launch, [43, 55, 59, 62], 0.95, 0.03, [400, 5000], 0.7); // G: tension
  // riser and drum roll into the title
  tone(launch - 0.4, 180, 1.35, 0.09, { type: 'sawtooth', to: 1400, attack: 1.2, cutoff: [600, 6000], send: 0.5 });
  for (let t = launch, gap = 0.16; t < title - 0.12; t += gap, gap = Math.max(0.045, gap * 0.85)) {
    hit(t, 0.08 + (t - launch) * 0.25);
  }

  // 3. "HACKATHON": huge impact, then a triumphant C major
  kick(title, 0.9);
  tone(title, 90, 2.2, 0.7, { to: 28 });
  crash(title, 0.3);
  noise(title, 1.2, 0.5, { buffer: brown, from: 900, to: 80, attack: 0.005, send: 0.8 });
  pad(title, [48, 55, 60, 64, 67], 1.9, 0.033, [5000, 1800], 0.03);
  pad(title + 1.1, [41, 53, 60, 65, 69], 1, 0.025, [2000, 3000], 0.2);
  pad(title + 2, [48, 55, 64, 67, 72, 76], done - title - 1.1, 0.022, [2500, 3500], 0.3);

  // "IDEA BUILDING": sparkle run
  [72, 76, 79, 84, 88, 91].forEach((n, i) => bell(subtitle + i * 0.07, n, 0.08, -0.7 + i * 0.28));
  kick(subtitle, 0.6);
  crash(subtitle, 0.1);

  // tagline: one bell + drum per word
  [76, 79, 84, 88].forEach((n, i) => {
    bell(tagline + i * 0.18, n, 0.14, -0.45 + i * 0.3);
    kick(tagline + i * 0.18, 0.4);
  });

  // hero melody over the final chord
  [[5.4, 79], [5.7, 84], [6.0, 88], [6.3, 91]].forEach(([t, n]) => {
    bell(t, n, 0.1);
    tone(t, hz(n - 12), 0.6, 0.06, { type: 'triangle', send: 0.5 });
  });

  // 4. open the homepage
  noise(done - 0.5, 1.5, 0.28, { type: 'bandpass', from: 300, to: 6000, q: 1.2, attack: 0.6, send: 0.6, pan: -0.5, panTo: 0.5 });
}

// raise the finished mix to a consistent loudness without clipping
function normalize(buffer, target = 0.92) {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c));
  let peak = 0;
  channels.forEach((d) => { for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i])); });
  if (peak > 0) channels.forEach((d) => { for (let i = 0; i < d.length; i++) d[i] *= target / peak; });
  return buffer;
}

export function createSoundtrack(reduced) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Ctx || !Offline) return null;

  let startedAt = null; // set by start(), together with the animation
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);

  let buffer = null;
  let source = null; // set once, so audio can never play twice
  let stopped = false;
  const events = ['pointerdown', 'pointerup', 'touchend', 'keydown'];

  const removeListeners = () => events.forEach((e) => window.removeEventListener(e, unlock, true));

  function play() {
    if (stopped || source || !buffer || startedAt === null || ctx.state !== 'running') return;
    const offset = (performance.now() - startedAt) / 1000;
    if (offset >= buffer.duration) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(master);
    source.start(0, offset);
    removeListeners();
  }

  function unlock(e) {
    // skipping the intro should not start its sound
    if (e.key === 'Escape' || e.target.closest?.('.skip')) return;
    ctx.resume().then(play).catch(() => {});
  }

  events.forEach((e) => window.addEventListener(e, unlock, true));

  const offline = new Offline(2, Math.ceil(44100 * LENGTH), 44100);
  const compressor = offline.createDynamicsCompressor(); // glues the mix together
  compressor.threshold.value = -18;
  compressor.ratio.value = 4;
  compressor.connect(offline.destination);
  compose(offline, compressor, reduced);
  const ready = offline.startRendering().then((b) => { buffer = normalize(b); play(); });

  ctx.resume().then(play).catch(() => {}); // try autoplay

  return {
    ready, // resolves when the mix has been generated
    start() {
      startedAt = performance.now();
      play();
    },
    stop(fade = 0.2) {
      if (stopped) return;
      stopped = true;
      removeListeners();
      master.gain.setTargetAtTime(0, ctx.currentTime, fade / 4);
      setTimeout(() => ctx.close(), fade * 1000 + 100);
    },
  };
}