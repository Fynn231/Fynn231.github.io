/* Studio radio — DEV SIGNAL engine.
   No audio files: everything is synthesised live with Web Audio (original, nothing to license).
   Nothing is created until the visitor presses play. State reported to the UI is the real
   AudioContext / scheduler state, never optimistic. Production swaps this for the manifest-driven
   HTMLAudioElement controller described in docs/AUDIO_CONTRACT.md, keeping the same interface. */
// @ts-nocheck — Web Audio synthesis graph; behaviour covered by tests/radio.spec.ts.
import { loopWindow, loopPosition } from './loop';
const AC = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : undefined;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  // Six station identities (docs/AUDIO_CONTRACT.md, Fynn's music brief 2026-12-01). These are original procedural
  // sketches that suggest each station's mood; they are not, and never claim to be, anyone's recordings.
  const PROGRAMS = {
    after: { bpm: 70, swing: 0.6, drums: 'rnb', bars: 32, comp: [0, 6, 11], melody: 'motif', lead: 'epiano', motifRate: 0.22,
      chords: [[50, 53, 57, 60, 64], [55, 59, 62, 65, 69], [48, 52, 55, 59, 62], [57, 60, 64, 67, 71]],
      bass: [38, 43, 36, 45], scale: [69, 72, 74, 76, 77, 79, 81], pad: true, padVel: 0.018,
      sketches: [{ title: 'Last Take', seed: 17, tr: 0 }, { title: 'Low Lamp', seed: 4, tr: 2 }] },
    pocket: { bpm: 88, swing: 0.6, drums: 'hiphop', bars: 32, comp: [0, 10], melody: 'motif', lead: 'bell', motifRate: 0.4,
      chords: [[53, 57, 60, 64, 67], [52, 55, 59, 62, 66], [50, 53, 57, 60, 64], [48, 52, 55, 59, 62]],
      bass: [41, 40, 38, 36], scale: [72, 74, 76, 79, 81, 84, 86],
      sketches: [{ title: 'Walnut Hours', seed: 3, tr: 0 }, { title: 'Amber Room', seed: 9, tr: -3 }] },
    tokyo: { bpm: 150, swing: 0.5, drums: 'future', bars: 32, stabs: [0, 3, 6, 10, 12], melody: 'motif', lead: 'pluck', motifRate: 0.55,
      chords: [[54, 58, 61, 65, 68], [56, 60, 63, 67, 70], [53, 56, 60, 63, 67], [58, 61, 65, 68, 72]],
      bass: [42, 44, 41, 46], scale: [73, 75, 77, 80, 82, 85, 87], sub: true,
      sketches: [{ title: 'Sugar Circuit', seed: 12, tr: 0 }, { title: 'Pastel Express', seed: 27, tr: 2 }] },
    overclock: { bpm: 174, swing: 0.5, drums: 'dnb', bars: 48, cascade: true, pad: true, padVel: 0.022,
      chords: [[50, 53, 57, 62], [46, 50, 53, 58], [48, 52, 55, 60], [45, 49, 52, 57]],
      bass: [38, 34, 36, 33], scale: [74, 76, 77, 79, 81, 82, 85], reese: true,
      sketches: [{ title: 'Hyperthread', seed: 31, tr: 0 }, { title: 'Glass Cathedral', seed: 6, tr: -2 }] },
    below: { bpm: 140, swing: 0.5, drums: 'trap', bars: 32, melody: 'motif', lead: 'bell', motifRate: 0.3, dark: true,
      chords: [[48, 51, 55, 58], [44, 48, 51, 55], [46, 50, 53, 56], [43, 47, 50, 53]],
      bass: [36, 32, 34, 31], scale: [72, 75, 77, 79, 82, 84], sub: true, glide: true, pad: true, padVel: 0.014,
      sketches: [{ title: 'Basement Signal', seed: 41, tr: 0 }, { title: 'Static Halo', seed: 15, tr: 1 }] },
    archives: { empty: true, sketches: [] },
  };

  const listeners = new Set();
  const savedVol = (() => { try { const v = parseFloat(localStorage.getItem('studio-radio-volume') || ''); return v >= 0 && v <= 1 ? v : 0.65; } catch { return 0.65; } })();
  const S = { state: 'idle', station: 'after', sketch: 0, step: 0, volume: savedVol, muted: false, error: null };
  const COMING_SOON = 'Coming soon — original tracks are being composed. Pick another station for now.';
  let crackleGain = null;
  let ctx, master, bus, verb, analyser, noiseBuf, crackle, timer = 0, nextTime = 0, rand = Math.random;

  const emit = () => listeners.forEach(fn => fn(api.snapshot()));

  // Watchdog: if the audio clock stops advancing while we report "playing" (e.g. the output device is busy or
  // disconnected), say so instead of claiming to be on air.
  const NO_OUTPUT = 'No sound is reaching your speakers: the audio output isn\'t responding. Check your sound settings, then press play again.';
  let dog = 0, dogT = 0, dogWall = 0;
  function watch() {
    clearInterval(dog); dogT = ctx.currentTime; dogWall = performance.now();
    dog = setInterval(() => {
      if (S.state !== 'playing') { clearInterval(dog); return; }
      const now = performance.now();
      // A hidden tab may be paused by the system on purpose; don't call that a broken speaker.
      if (document.hidden) { dogT = ctx.currentTime; dogWall = now; return; }
      if (ctx.currentTime > dogT + 0.05) { dogT = ctx.currentTime; dogWall = now; return; }
      if (now - dogWall > 2500) { clearInterval(dog); stopSeq(); if (fileSrc) stopFile(0); try { ctx.suspend(); } catch {} S.state = 'error'; S.error = NO_OUTPUT; emit(); }
    }, 500);
  }

  function init() {
    if (ctx) return true;
    if (!AC) { S.state = 'unavailable'; S.error = 'Web Audio is not supported in this browser.'; emit(); return false; }
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = S.muted ? 0 : S.volume;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
    const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 6500;
    analyser = ctx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.8;
    bus = ctx.createGain(); bus.gain.value = 0.8;
    // reverb from a generated impulse response
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    verb.buffer = ir;
    const send = ctx.createGain(); send.gain.value = 0.28;
    bus.connect(tone); bus.connect(send); send.connect(verb); verb.connect(tone);
    tone.connect(comp); comp.connect(master); master.connect(analyser); analyser.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return true;
  }

  // ---------------- voices ----------------
  function env(g, t, a, peak, dec, sus = 0.0001) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(sus, 0.0001), t + a + dec); }
  function epiano(m, t, dur, vel = 0.12) {
    const g = ctx.createGain(); env(g, t, 0.006, vel, dur); g.connect(bus);
    [[1, 1], [2.0, 0.25], [3.01, 0.06]].forEach(([mul, amp]) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m) * mul; const og = ctx.createGain(); og.gain.value = amp; o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.1); });
  }
  function pad(m, t, dur, vel = 0.03) {
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = (rand() - 0.5) * 14;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.Q.value = 0.4;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + dur * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
  }
  function bass(m, t, dur, vel = 0.28) {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
    const g = ctx.createGain(); env(g, t, 0.01, vel, dur, 0.02);
    o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.1);
  }
  function kick(t, vel = 0.9) {
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    const g = ctx.createGain(); env(g, t, 0.003, vel, 0.34); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.4);
  }
  function noise(t, type, freq, dur, vel) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = 0.8;
    const g = ctx.createGain(); env(g, t, 0.002, vel, dur); s.connect(f); f.connect(g); g.connect(bus);
    s.start(t, rand() * 0.5); s.stop(t + dur + 0.05);
  }
  const snare = (t, v = 0.22) => { noise(t, 'bandpass', 1900, 0.18, v); const o = ctx.createOscillator(); o.frequency.value = 190; const g = ctx.createGain(); env(g, t, 0.002, v * 0.5, 0.08); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.12); };
  const hat = (t, v = 0.05) => noise(t, 'highpass', 7600, 0.035, v);
  const brush = (t, v = 0.05) => noise(t, 'bandpass', 4200, 0.12, v);

  function pluck(m, t, dur, vel = 0.06) {
    const g = ctx.createGain(); env(g, t, 0.003, vel, dur * 0.8);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2;
    f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.22);
    [-7, 7].forEach((d) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + 0.1); });
    f.connect(g); g.connect(bus);
  }
  function stab(m, t, dur, vel = 0.022) {
    const g = ctx.createGain(); env(g, t, 0.004, vel, dur, vel * 0.25);
    g.gain.setTargetAtTime(0.0001, t + dur, 0.04);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200;
    [-12, 0, 12].forEach((d) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + 0.3); });
    f.connect(g); g.connect(bus);
  }
  function bell(m, t, dur, vel = 0.05) {
    const g = ctx.createGain(); env(g, t, 0.002, vel, dur); g.connect(bus);
    const car = ctx.createOscillator(); car.frequency.value = mtof(m);
    const mod = ctx.createOscillator(); mod.frequency.value = mtof(m) * 3.5;
    const mg = ctx.createGain(); mg.gain.setValueAtTime(mtof(m) * 1.2, t); mg.gain.exponentialRampToValueAtTime(1, t + dur);
    mod.connect(mg); mg.connect(car.frequency); car.connect(g);
    car.start(t); mod.start(t); car.stop(t + dur + 0.1); mod.stop(t + dur + 0.1);
  }
  function sub(m, t, dur, vel = 0.32, from = null) {
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(mtof(from ?? m), t); if (from != null) o.frequency.exponentialRampToValueAtTime(mtof(m), t + 0.12);
    const sh = ctx.createWaveShaper(); const c = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; c[i] = Math.tanh(2.2 * x); } sh.curve = c;
    const g = ctx.createGain(); env(g, t, 0.005, vel, dur, vel * 0.4); g.gain.setTargetAtTime(0.0001, t + dur, 0.05);
    o.connect(sh); sh.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.4);
  }
  function reese(m, t, dur, vel = 0.07) {
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; f.Q.value = 3;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.05); g.gain.setValueAtTime(vel, t + dur - 0.05); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    [-14, 14].forEach((d) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + 0.05); });
    f.connect(g); g.connect(bus);
  }
  const rim = (t, v = 0.08) => noise(t, 'bandpass', 3200, 0.05, v);
  const clap = (t, v = 0.2) => { [0, 0.012, 0.024].forEach((d) => noise(t + d, 'bandpass', 1400, 0.09, v * 0.6)); };
  const LEAD = { epiano: (m, t, d, v) => epiano(m, t, d, v), bell: (m, t, d, v) => bell(m, t, d, v * 0.9), pluck: (m, t, d, v) => pluck(m, t, d, v) };

  function startCrackle() {
    const len = ctx.sampleRate * 3, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() < 0.0009 ? (Math.random() * 2 - 1) * 0.6 : (Math.random() * 2 - 1) * 0.004;
    crackle = ctx.createBufferSource(); crackle.buffer = b; crackle.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1200;
    const g = ctx.createGain(); g.gain.value = 0.18; crackleGain = g; crackle.connect(f); f.connect(g); g.connect(master); crackle.start();
  }

  // ---------------- sequencer ----------------
  function prog() { return PROGRAMS[S.station] || PROGRAMS.archives; }
  let motif = [];
  function makeMotif(P) {
    // A seeded two-bar phrase repeated with small variations, so melodies feel composed rather than random.
    motif = Array.from({ length: 32 }, (_, i) => (i % 2 === 0 || P.bpm < 100) && rand() < P.motifRate ? P.scale[(rand() * P.scale.length) | 0] : null);
    if (motif.every((n) => n == null)) motif[0] = P.scale[0];
  }
  function scheduleStep(step, t) {
    const P = prog(), sk = P.sketches[S.sketch], tr = sk.tr;
    const bar = Math.floor(step / 16), s = step % 16, ci = bar % P.chords.length;
    const chord = P.chords[ci].map(n => n + tr), spb = 60 / P.bpm, six = spb / 4;
    const intro = bar < 2;
    switch (P.drums) {
      case 'hiphop':
        if (s === 0 || s === 7 || (s === 10 && bar % 2)) kick(t);
        if (s === 4 || s === 12) snare(t);
        if (s % 2 === 0) hat(t, s % 4 === 0 ? 0.06 : 0.035);
        break;
      case 'rnb':
        if (s === 0 || (s === 7 && bar % 2) || s === 10) kick(t, 0.6);
        if (s === 8) { snare(t, 0.12); rim(t, 0.05); }
        if (s % 2 === 0) hat(t, 0.03); else if (rand() < 0.2) hat(t, 0.018);
        break;
      case 'future':
        if (intro) { if (s % 4 === 0) hat(t, 0.03); break; }
        if (s === 0 || s === 10 || (s === 6 && bar % 2)) kick(t, 0.85);
        if (s === 8) { snare(t, 0.2); clap(t, 0.18); }
        hat(t, s % 4 === 2 ? 0.05 : 0.022);
        break;
      case 'dnb':
        if (intro) { hat(t, 0.02); break; }
        if (s === 0 || s === 10) kick(t, 0.8);
        if (s === 4 || s === 12) snare(t, 0.24);
        if ((s === 7 || s === 15) && rand() < 0.5) snare(t, 0.07);
        if (s % 2 === 0) hat(t, 0.04); else if (rand() < 0.5) hat(t, 0.02);
        break;
      case 'trap':
        if (s === 0 || (s === 11 && bar % 2) || (s === 3 && !(bar % 2))) kick(t, 0.75);
        if (s === 8) { clap(t, 0.24); snare(t, 0.1); }
        if (bar % 4 === 3 && s >= 12) { for (let k = 0; k < 3; k++) hat(t + k * six / 3, 0.035); }
        else hat(t, s % 4 === 0 ? 0.05 : 0.028);
        break;
    }
    // bass
    if (P.sub) {
      if (s === 0) sub(P.bass[ci] + tr, t, spb * (P.glide ? 2.6 : 1.2), 0.3, P.glide && bar % 2 ? P.bass[(ci + 3) % 4] + tr : null);
      if (!P.glide && (s === 6 || s === 10)) sub(P.bass[ci] + tr + (s === 10 ? 12 : 0), t, spb * 0.4, 0.2);
    } else if (P.reese) {
      if (s === 0 && !intro) reese(P.bass[ci] + tr, t, spb * 4);
    } else {
      if (s === 0) bass(P.bass[ci] + tr, t, spb * (P.walking ? 0.9 : 1.6));
      if (P.walking && s % 4 === 0 && s) bass(chord[(s / 4) % chord.length] - 12, t, spb * 0.9, 0.22);
      if (!P.walking && s === 7) bass(P.bass[ci] + tr, t, spb * 0.6, 0.2);
    }
    // harmony
    if (P.pad && s === 0) chord.forEach(n => pad(n, t, spb * 4.2, P.padVel || 0.03));
    if (P.comp && P.comp.includes(s)) chord.forEach((n, k) => epiano(n, t + k * 0.012, s === 0 ? spb * 2.2 : spb * 0.9, s === 0 ? 0.07 : 0.05));
    if (P.stabs && P.stabs.includes(s)) chord.forEach((n) => stab(n + 12, t, six * 1.6));
    if (P.arp && s % 2 === 0) epiano(chord[(s / 2) % chord.length] + 12, t, spb * 1.4, 0.035);
    if (P.cascade) {
      // artcore-style piano: running 16th-note arpeggios that climb two octaves, then fall back
      const up = Math.floor(s / 8) % 2 === 0, i = up ? s % 8 : 7 - (s % 8);
      const n = chord[i % chord.length] + 12 * (1 + Math.floor(i / chord.length));
      epiano(n, t, six * 2.2, bar % 8 >= 6 ? 0.07 : 0.05);
      if (s === 0 && !intro) epiano(chord[0] + 24, t, spb * 2, 0.06);
    }
    // melody
    if (P.melody === 'motif' && !intro) {
      const n = motif[(bar % 2) * 16 + s];
      const vary = bar % 8 === 7 && rand() < 0.5;
      if (n != null && !vary) LEAD[P.lead](n + tr, t, spb * (P.bpm > 120 ? 0.5 : 1.1), P.dark ? 0.05 : 0.06);
    } else if (!P.melody && !P.arp && !P.cascade && bar % 4 >= 2 && s % 2 === 0 && rand() < 0.28) {
      epiano(P.scale[(rand() * P.scale.length) | 0] + tr, t, spb * 1.2, 0.06);
    }
  }
  function tick() {
    const P = prog(), spb = 60 / P.bpm, six = spb / 4;
    // Hidden tabs run this about once a second, so queue further ahead there.
    const ahead = document.hidden ? 1.6 : 0.12;
    // If we fell behind (timers frozen), skip the missed steps: scheduling them would fire them all at once.
    if (nextTime < ctx.currentTime) {
      const missed = Math.ceil((ctx.currentTime + 0.02 - nextTime) / six);
      nextTime += missed * six; S.step += missed;
      if (S.step >= P.bars * 16) { advance(1); return; }
    }
    while (nextTime < ctx.currentTime + ahead) {
      const s = S.step % 16;
      const swingOff = s % 2 ? (P.swing - 0.5) * 2 * six : 0;
      scheduleStep(S.step, nextTime + swingOff);
      nextTime += six; S.step++;
      // The next sketch starts where the queued notes end, not on top of them.
      if (S.step >= P.bars * 16) { carry = nextTime; advance(1); return; }
    }
  }
  let carry = 0;
  function startSeq() {
    rand = rng(prog().sketches[S.sketch].seed);
    makeMotif(prog());
    S.step = 0; nextTime = Math.max(ctx.currentTime + 0.08, carry); carry = 0;
    clearInterval(timer); timer = setInterval(tick, 25);
  }
  function stopSeq() { clearInterval(timer); timer = 0; }

  // ---------------- file stations (cleared audio assets; docs/AUDIO_CONTRACT.md) ----------------
  // Tracks are fetched only after Play, decoded once, looped sample-accurately with AudioBufferSourceNode.
  // At most two decoded buffers are kept (current + previous) to bound memory.
  const FILES = {};            // stationId -> [{ title, artist, url, duration, loopStartFrame, loopEndFrame }]
  const cache = new Map();     // url -> AudioBuffer (LRU, max 2)
  let fileSrc = null, fileGain = null, fileStart = 0, fileOffset = 0, fileWin = null, fileBuf = null, fileTrack = null, failures = 0, loadToken = 0;
  const isFiles = () => !!FILES[S.station];
  const tracks = () => FILES[S.station] || [];

  async function loadBuffer(t) {
    if (cache.has(t.url)) { const b = cache.get(t.url); cache.delete(t.url); cache.set(t.url, b); return b; }
    const res = await fetch(t.url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = await ctx.decodeAudioData(await res.arrayBuffer());
    cache.set(t.url, buf);
    while (cache.size > 2) cache.delete(cache.keys().next().value);
    return buf;
  }
  function stopFile(fade = 0.12) {
    if (!fileSrc) return;
    const src = fileSrc, g = fileGain, now = ctx.currentTime;
    g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(0, now + fade);
    try { src.stop(now + fade + 0.02); } catch {}
    fileSrc = null; fileGain = null; fileBuf = null; fileTrack = null; fileWin = null;
  }
  async function startFile(keepMsg = false) {
    stopFile();
    const list = tracks(), t = list[S.sketch], token = ++loadToken;
    S.state = 'loading'; if (!keepMsg) S.error = null; emit();
    let buf;
    try { buf = await loadBuffer(t); }
    catch (e) {
      if (token !== loadToken) return;
      failures++;
      if (failures < list.length) { S.error = `Couldn't load "${t.title}". Skipping to the next track.`; S.sketch = (S.sketch + 1) % list.length; emit(); return startFile(true); }
      S.state = 'unavailable'; S.error = "This station couldn't load right now. Try another station."; emit(); return;
    }
    if (token !== loadToken) return;           // user moved on while it was loading
    failures = 0;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    // Loop points are source-rate frames; convert with the metadata rate (the decoded buffer may be resampled).
    const win = loopWindow(t, buf.duration);
    if (win.reason) console.warn(`Studio FM: "${t.title}" loop metadata ignored (${win.reason}); looping the whole file.`);
    src.loopStart = win.start; src.loopEnd = win.end;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.25);
    src.connect(g); g.connect(master);
    // Start at the loop start: deliveries put a short guard (encoder priming) before it.
    src.start(0, win.start); fileStart = ctx.currentTime; fileOffset = win.start; fileWin = win; fileSrc = src; fileGain = g; fileBuf = buf; fileTrack = t;
    S.state = 'playing'; emit();
  }
  function filePosition() {
    if (!fileBuf || !fileWin) return 0;
    return loopPosition(ctx.currentTime - fileStart, fileOffset, fileWin);
  }
  function setCrackle(on) { if (crackleGain) crackleGain.gain.setTargetAtTime(on ? 0.18 : 0, ctx.currentTime, 0.05); }

  function advance(dir) {
    if (isFiles()) {
      const n = tracks().length; S.sketch = (S.sketch + dir + n) % n;
      if (S.state === 'playing' || S.state === 'loading') startFile(); else { stopFile(0); emit(); }
      return;
    }
    const P = prog(); if (P.empty) return;
    S.sketch = (S.sketch + dir + P.sketches.length) % P.sketches.length;
    if (S.state === 'playing') startSeq();
    emit();
  }

  // Leaving: queue enough notes to cover the slower timer. Coming back: wake the audio if the system suspended it
  // (phones do when you switch apps); if it won't wake without a tap, show Paused rather than claim to be on air.
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', async () => {
    if (S.state !== 'playing') return;
    if (document.hidden) { if (timer) tick(); return; }
    dogT = ctx.currentTime; dogWall = performance.now();
    if (ctx.state !== 'running') {
      await Promise.race([ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 800))]);
      if (ctx.state !== 'running' && S.state === 'playing' && !document.hidden) { stopSeq(); S.state = 'paused'; emit(); return; }
    }
    if (timer) tick();
  });

  const api = {
    stations: Object.keys(PROGRAMS),
    /** Register file-based stations from content (only approved tracks are ever passed in). */
    configure(list) {
      for (const st of list || []) if (st.source === 'files' && st.tracks && st.tracks.length) FILES[st.id] = st.tracks;
      emit();
    },
    subscribe(fn) { listeners.add(fn); fn(api.snapshot()); return () => listeners.delete(fn); },
    snapshot() {
      if (isFiles()) {
        const list = tracks(), t = list[S.sketch], dur = (fileBuf && fileBuf.duration) || t.duration || 0;
        return { ...S, kind: 'files', track: { title: t.title, artist: t.artist, n: S.sketch + 1, of: list.length },
          progress: dur && fileBuf ? Math.min(1, filePosition() / dur) : 0, durationSec: dur, empty: false };
      }
      const P = prog(), sk = P.sketches[S.sketch];
      const total = P.empty ? 0 : P.bars * 16;
      return { ...S, kind: P.empty ? 'none' : 'synth', track: sk ? { title: sk.title + ' (sketch)', artist: 'Studio synth · procedural dev audio', n: S.sketch + 1, of: P.sketches.length } : null,
        progress: total ? S.step / total : 0, durationSec: total ? total * (60 / P.bpm) / 4 : 0, empty: !!P.empty };
    },
    async play() {
      if (!isFiles() && prog().empty) { S.state = 'unavailable'; S.error = COMING_SOON; emit(); return; }
      if (!init()) return;
      const resumingFile = isFiles() && fileSrc;
      S.state = 'loading'; emit();
      try { await ctx.resume(); } catch (e) { S.state = 'error'; S.error = 'Audio could not start.'; emit(); return; }
      if (ctx.state !== 'running') { S.state = 'error'; S.error = 'The browser blocked audio.'; emit(); return; }
      if (!crackle) startCrackle();
      if (isFiles()) { setCrackle(false); if (resumingFile) { S.state = 'playing'; S.error = null; emit(); } else { failures = 0; await startFile(); } if (S.state === 'playing') watch(); return; }
      setCrackle(true);
      startSeq(); S.state = 'playing'; S.error = null; emit(); watch();
    },
    pause() { if (!ctx) return; loadToken++; stopSeq(); ctx.suspend(); S.state = 'paused'; emit(); },
    toggle() { S.state === 'playing' ? api.pause() : api.play(); },
    next() { advance(1); }, prev() { advance(-1); },
    setStation(id) {
      if (id === S.station) return;
      const wasPlaying = S.state === 'playing' || S.state === 'loading';
      stopSeq(); if (ctx) stopFile(0.08); loadToken++;
      S.station = id; S.sketch = 0; S.step = 0; S.error = null; failures = 0;
      if (!FILES[id] && (!PROGRAMS[id] || PROGRAMS[id].empty)) { if (ctx) ctx.suspend(); S.state = 'unavailable'; S.error = COMING_SOON; emit(); return; }
      S.state = ctx ? 'paused' : 'idle';
      if (wasPlaying) { api.play(); } else emit();
    },
    setVolume(v) { S.volume = v; try { localStorage.setItem('studio-radio-volume', String(v)); } catch {} if (master && !S.muted) master.gain.setTargetAtTime(v, ctx.currentTime, 0.02); emit(); },
    toggleMute() { S.muted = !S.muted; if (master) master.gain.setTargetAtTime(S.muted ? 0 : S.volume, ctx.currentTime, 0.02); emit(); },
    levels(arr) { if (!analyser || S.state !== 'playing') return false; analyser.getByteFrequencyData(arr); return true; },
    bins: 128,
  };
export interface RadioState {
  state: 'idle' | 'loading' | 'playing' | 'paused' | 'unavailable' | 'error';
  station: string; sketch: number; step: number; volume: number; muted: boolean; error: string | null;
  track: { title: string; artist: string; n: number; of: number } | null;
  progress: number; durationSec: number; empty: boolean; kind: 'synth' | 'files' | 'none';
}
export interface RadioTrack { title: string; artist: string; url: string; duration: number; sampleRate?: number; loopStartFrame: number | null; loopEndFrame: number | null }
export interface Radio {
  stations: string[]; bins: number;
  configure(list: { id: string; source: string; tracks?: RadioTrack[] }[]): void;
  subscribe(fn: (s: RadioState) => void): () => void; snapshot(): RadioState;
  play(): Promise<void>; pause(): void; toggle(): void; next(): void; prev(): void;
  setStation(id: string): void; setVolume(v: number): void; toggleMute(): void; levels(a: Uint8Array): boolean;
}
export const radio: Radio = api;
