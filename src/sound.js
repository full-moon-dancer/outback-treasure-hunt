// All sounds are made on the spot, so there are no sound files to load.
let ac, out, engine;
export function wake() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try { ac = new A({ latencyHint: 0.05 }); } catch { ac = new A(); } out = ac.createGain(); /* a cushion of a twentieth of a second, so the sound doesn't run dry while the TV is busy drawing */ out.gain.value = 0.5; out.connect(ac.destination);
  const o1 = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), putt = ac.createOscillator(), pg = ac.createGain();
  o1.type = 'sawtooth'; o1.frequency.value = 52; o2.type = 'triangle'; o2.frequency.value = 104; f.type = 'lowpass'; f.frequency.value = 260; g.gain.value = 0;
  putt.frequency.value = 13; pg.gain.value = 0.02; putt.connect(pg); pg.connect(g.gain);
  o1.connect(f); o2.connect(f); f.connect(g); g.connect(out); o1.start(); o2.start(); putt.start();
  engine = { o1, o2, g, putt, pg, f };
}
// how each engine sounds: its note, how much it rises when it works hard, how bright it is, how fast it putters, how loud, and how much it putters
const ENGINES = { ute: [50, 16, 260, 12, 0.075, 0.025], car: [62, 20, 230, 19, 0.060, 0.012], bus: [38, 9, 210, 9, 0.090, 0.030], truck: [33, 8, 240, 8, 0.095, 0.034], tractor: [44, 7, 330, 6.2, 0.080, 0.052], bike: [74, 40, 420, 21, 0.055, 0.026], fan: [118, 26, 520, 33, 0.040, 0.016], ship: [146, 60, 620, 5, 0.030, 0.012], van: [66, 20, 300, 15, 0.055, 0.020], racer: [104, 96, 640, 36, 0.042, 0.010], quad: [68, 34, 400, 18, 0.055, 0.028], monster: [30, 12, 300, 7, 0.100, 0.046], dodgem: [88, 40, 560, 44, 0.036, 0.018], jet: [92, 26, 380, 27, 0.034, 0.008], boat: [56, 26, 300, 17, 0.052, 0.022] };
export function motor(on, push, kind = 'ute') { // push 0..1: how hard you're turning
  if (!ac) return; const t = ac.currentTime, [f, up, bright, putt, loud, deep] = ENGINES[kind] || ENGINES.ute;
  engine.g.gain.setTargetAtTime(on ? loud : 0, t, 0.2); engine.pg.gain.setTargetAtTime(on ? deep : 0, t, 0.2); engine.f.frequency.setTargetAtTime(bright, t, 0.2);
  engine.o1.frequency.setTargetAtTime(f + push * up, t, 0.12); engine.o2.frequency.setTargetAtTime((f + push * up) * 2, t, 0.12); engine.putt.frequency.setTargetAtTime(putt * (1 + push * 0.42), t, 0.12);
}
// Now and then a TV lets go of the sound while it's busy, and never picks it up again. So keep an eye on the sound's own clock: if it stops, wake it up, and if that doesn't help, start afresh
const guard = { t: 0, was: -1, stuck: 0, again: 0 };
export function tend(dt) { // returns how many times it has had to start afresh
  if (!ac || document.hidden || (guard.t += dt) < 0.5) return guard.again; const going = ac.state === 'running' && ac.currentTime > guard.was; guard.was = ac.currentTime; guard.stuck = going ? 0 : guard.stuck + guard.t; guard.t = 0;
  if (guard.stuck > 0.9 && ac.state !== 'running') ac.resume().catch(() => {}); if (guard.stuck > 2.4) { const old = ac; ac = out = engine = hiss = shower = hum = breeze = wail = undefined; live = 0; guard.stuck = guard.again < 5 ? -2 : -40; guard.was = -1; guard.again++; old.close().catch(() => {}); wake(); } return guard.again;
}
let live = 0; const MOST = 26, room = (vol) => live < MOST || vol > 0.25, count = (o) => { live++; o.onended = () => { live = Math.max(0, live - 1); }; }; // when there's a lot going on, the quietest sounds are left out
function note(freq, at, len, vol, type = 'sine', slide = 1) {
  if (!ac || !room(vol)) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(freq * slide, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.02); count(o);
}
const TUNE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
export const ding = (n) => { const f = TUNE[n % 10]; note(f, 0, 0.12, 0.3, 'triangle'); note(f * 1.5, 0.07, 0.35, 0.28, 'triangle'); note(f * 3, 0.07, 0.25, 0.06); };
export const swipe = () => note(260, 0, 0.12, 0.16, 'sine', 2.2);
export const thud = () => note(150, 0, 0.12, 0.2, 'sine', 0.6);
export const click = () => { note(420, 0, 0.09, 0.3, 'triangle', 1.5); note(840, 0.06, 0.16, 0.2, 'triangle'); };
export const hooray = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { note(f, 0.18 + i * 0.1, i === 6 ? 0.6 : 0.16, 0.24, 'triangle'); note(f / 2, 0.18 + i * 0.1, 0.16, 0.12, 'square'); });
export const sleep = (on) => { if (ac) (on ? ac.suspend() : ac.resume()).catch(() => {}); };
let hiss, shower;
const noise = () => { if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const n = ac.createBufferSource(); n.buffer = hiss; n.loop = true; return n; };
export function rain(v) { // 0..1: pattering, for as long as it lasts
  if (!ac || (!shower && v < 0.01)) return;
  if (!shower) { const n = noise(), lo = ac.createBiquadFilter(), hi = ac.createBiquadFilter(), g = ac.createGain(); hi.type = 'highpass'; hi.frequency.value = 260; lo.type = 'lowpass'; lo.frequency.value = 1500; lo.Q.value = 0.2; g.gain.value = 0; n.connect(hi); hi.connect(lo); lo.connect(g); g.connect(out); n.start(); shower = { g, v: 0 }; }
  if (Math.abs(v - shower.v) < 0.02 && (v > 0 || shower.v === 0)) return; shower.v = v; const g = shower.g.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v * 0.055, t, 0.4); if (v > 0) g.setTargetAtTime(v * 0.016, t + 4, 2.5); // it says hello, then settles down to a whisper, because it goes on for a whole drive
}
export function thunder(vol = 1) { // a deep, rolling rumble, never a sudden crack
  if (!ac) return; const t = ac.currentTime, n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); n.playbackRate.value = 0.5; f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(90, t + 3);
  g.gain.setValueAtTime(0.0001, t); [[0.18, 0.75], [0.42, 0.4], [0.75, 0.62], [1.15, 0.3], [1.5, 0.42], [2.2, 0.14], [3.3, 0.0001]].forEach(([at, v]) => g.gain.exponentialRampToValueAtTime(Math.max(0.0001, v * vol), t + at));
  n.connect(f); f.connect(g); g.connect(out); n.start(t, Math.random() * 0.5); n.stop(t + 3.4);
}
function rush(at, len, vol, from, to, q = 1) { // a burst of filtered noise: splashes, chomps, sawing
  if (!ac || !room(vol)) return; const t = ac.currentTime + at;
  const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); n.connect(f); f.connect(g); g.connect(out); n.start(t, Math.random() * 0.5); n.stop(t + len + 0.02); count(n);
}
let jet = null; // the rockets: a roar for as long as they burn. 0 cuts it short
export function jets(len) {
  if (!ac) return; const t = ac.currentTime; if (jet) { jet.gain.cancelScheduledValues(t); jet.gain.setTargetAtTime(0.0001, t, 0.12); jet = null; } if (!len) return;
  const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1500, t + 0.5); f.frequency.exponentialRampToValueAtTime(420, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.30, t + 0.18); g.gain.setTargetAtTime(0.17, t + 0.5, 0.4); g.gain.setTargetAtTime(0.0001, t + len - 0.3, 0.25); n.connect(f); f.connect(g); g.connect(out); n.start(t, Math.random() * 0.5); n.stop(t + len + 1.4); count(n); jet = g;
  note(130, 0, 0.7, 0.14, 'sawtooth', 2.6); note(392, 0.05, 0.5, 0.10, 'triangle', 2);
}
export const splash = () => { rush(0, 0.7, 0.5, 1800, 500, 0.7); rush(0.08, 0.5, 0.25, 3500, 1200, 0.8); };
export const moo = () => { note(150, 0, 0.55, 0.3, 'sawtooth', 0.7); note(226, 0.02, 0.5, 0.14, 'triangle', 0.7); }; // the dinosaur says hello
export const chomp = () => { rush(0, 0.12, 0.7, 900, 300, 2); note(120, 0, 0.14, 0.4, 'triangle', 0.5); rush(0.14, 0.08, 0.4, 700, 300, 2); };
export const munch = () => { for (let i = 0; i < 4; i++) rush(0.45 + i * 0.32, 0.12, 0.35, 650, 350, 2); };
export const saw = () => { for (let i = 0; i < 6; i++) rush(i * 0.07, 0.07, 0.35, i % 2 ? 2600 : 1700, i % 2 ? 1800 : 2600, 5); };
export const squelch = () => { rush(0, 0.25, 0.4, 400, 1500, 3); note(180, 0.02, 0.2, 0.35, 'sine', 2.6); note(520, 0.2, 0.12, 0.25, 'triangle', 1.5); };
export const oops = () => { note(440, 0, 0.16, 0.22, 'triangle', 0.8); note(330, 0.15, 0.3, 0.22, 'triangle', 0.7); };
export const scatter = (n) => { for (let i = 0; i < n; i++) note(1500 + (i * 379) % 900, 0.06 + i * 0.07, 0.14, 0.12, 'triangle'); };
export const pay = (n) => { for (let i = 0; i < n; i++) note(1100 - i * 60, i * 0.11, 0.12, 0.2, 'triangle'); note(1320, n * 0.11 + 0.05, 0.4, 0.25, 'triangle'); note(1980, n * 0.11 + 0.05, 0.35, 0.12); };
export const dig = () => { rush(0, 0.28, 0.42, 260, 900, 1.2); note(92, 0, 0.18, 0.28, 'sine', 0.6); rush(0.34, 0.34, 0.20, 1300, 500, 1); }; // the bucket goes into the clay
export const servo = (up) => { note(up ? 150 : 210, 0, 0.42, 0.05, 'sawtooth', up ? 1.5 : 0.66); rush(0, 0.4, 0.05, 500, 700, 4); }; // the arm moves
export const creak = () => { note(190, 0, 0.6, 0.12, 'sawtooth', 1.7); rush(0, 0.5, 0.12, 500, 900, 6); };
export const sparkle = () => [1047, 1319, 1568, 2093, 2637, 3136].forEach((f, i) => note(f, 0.35 + i * 0.07, 0.5, 0.13));
export const whee = () => { note(300, 0, 1.1, 0.25, 'triangle', 4); note(303, 0, 1.1, 0.15, 'sine', 4); };
export const step = (left) => { note(left ? 74 : 86, 0, 0.13, 0.42, 'sine', 0.55); rush(0, 0.06, 0.10, 420, 200, 1); }; // a soft, heavy dinosaur foot
export const drum = () => { for (let i = 0; i < 11; i++) note(170 + i * 9, i * 0.085, 0.07, 0.10 + i * 0.018, 'triangle', 0.7); }; // the jar is full: something is about to happen
export const present = () => { rush(0, 0.18, 0.5, 700, 2600, 1.5); [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => note(f, 0.04 + i * 0.055, 0.5, 0.15, 'triangle')); };
let hum; // a fat bumblebee
export function buzz(v) { // 0..1.4: how close it is
  if (!ac || (!hum && v < 0.02)) return; if (!hum) { const o = ac.createOscillator(), w = ac.createOscillator(), wg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 128; w.frequency.value = 7; wg.gain.value = 9; w.connect(wg); wg.connect(o.frequency); f.type = 'lowpass'; f.frequency.value = 620; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(out); o.start(); w.start(); hum = { o, g, v: 0 }; }
  if (Math.abs(v - hum.v) < 0.015 && (v > 0 || hum.v === 0)) return; hum.v = v; hum.g.gain.setTargetAtTime(v * 0.075, ac.currentTime, 0.08); hum.o.frequency.setTargetAtTime(118 + v * 52, ac.currentTime, 0.1);
}
export const zoom = () => { note(190, 0, 0.5, 0.16, 'sawtooth', 1.9); note(196, 0.02, 0.5, 0.12, 'triangle', 1.9); };
export const giggle = () => [620, 740, 660, 800, 700, 900].forEach((f, i) => note(f, 0.18 + i * 0.075, 0.09, 0.14, 'triangle', 1.25));
export const gulp = () => { note(120, 0, 0.4, 0.26, 'sawtooth', 1.8); note(300, 0.3, 0.22, 0.2, 'triangle', 0.6); note(180, 0.46, 0.25, 0.22, 'triangle', 1.7); }; // the snapping plant says hello
export const drop = () => note(900, 0, 0.75, 0.2, 'triangle', 0.3); // falling out of the sky into a new place
export const chug = (i) => { note(i % 2 ? 74 : 66, 0, 0.09, 0.20, 'square', 0.7); rush(0, 0.05, 0.10, 500, 260, 1.5); };
export const toot = () => { note(440, 0, 0.12, 0.2, 'square'); note(554, 0, 0.12, 0.14, 'square'); note(440, 0.18, 0.28, 0.2, 'square'); note(554, 0.18, 0.28, 0.14, 'square'); };
export const hop = () => note(330, 0, 0.22, 0.24, 'triangle', 2.1);
export const pop = () => { rush(0, 0.07, 0.6, 1600, 500, 1); note(700, 0, 0.09, 0.3, 'triangle', 0.4); };
export const toss = () => { note(380, 0, 0.35, 0.2, 'sine', 1.9); rush(0, 0.2, 0.12, 900, 2200, 1); };
export const yum = () => { munch(); note(294, 0.5, 0.28, 0.22, 'triangle', 1.25); note(392, 0.85, 0.5, 0.24, 'triangle', 0.85); }; // mmm!
export const skid = () => { rush(0, 0.9, 0.35, 1500, 420, 1.6); note(250, 0, 0.6, 0.12, 'sawtooth', 0.6); };
export const twang = (k = 1) => { note(190 * k, 0, 0.17, 0.16, 'triangle', 2.3); note(300 * k, 0.05, 0.12, 0.06, 'sine', 1.7); }; // a pogo stick
export const bonk = (k = 1) => { note(120, 0, 0.16, 0.30 * k, 'sine', 0.55); note(260, 0.01, 0.22, 0.20 * k, 'triangle', 1.9); rush(0, 0.09, 0.22 * k, 1800, 500, 1.2); }; // two dodgems
export const squeal = () => { rush(0, 0.42, 0.11, 2100, 1300, 5); note(760, 0, 0.36, 0.035, 'sawtooth', 0.82); };
export const boing = () => { note(210, 0, 0.32, 0.3, 'triangle', 2.4); note(330, 0.16, 0.22, 0.2, 'sine', 1.7); };
// the jungle: a very big sleepy crocodile
function rattle(v) { // twelve little snorts, all from one voice
  if (!ac) return; const t0 = ac.currentTime + 0.15, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; g.gain.setValueAtTime(0.0001, ac.currentTime);
  for (let i = 0; i < 12; i++) { const t = t0 + i * 0.17, f = 50 + i * 1.2; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.85, t + 0.15); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15 * v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); }
  o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 2.1); count(o);
}
export const snore = (inwards, v) => { if (inwards) { rush(0, 2.5, 0.20 * v, 130, 240, 2.5); rattle(v); } else { rush(0, 1.7, 0.14 * v, 640, 230, 1.2); note(420, 0.1, 1.2, 0.025 * v, 'sine', 0.6); } };
export const ah = (n) => { rush(0, 0.5 + 0.1 * n, 0.10 + 0.07 * n, 380 + 90 * n, 800 + 260 * n, 2.2); note(130 + 26 * n, 0, 0.45 + 0.1 * n, 0.07 + 0.035 * n, 'sawtooth', 1.45); }; // ah... aah... aaah...
export const choo = () => { rush(0, 0.10, 0.45, 2600, 3800, 1.5); rush(0.10, 1.5, 0.75, 1500, 210, 0.7); note(210, 0.10, 0.55, 0.30, 'sawtooth', 0.4); note(105, 0.12, 0.7, 0.30, 'triangle', 0.45); };
export const swoosh = (v) => rush(0, 0.45, 0.34 * v, 300, 1500, 1.1);
export const clap = () => { rush(0, 0.07, 0.7, 1500, 900, 0.9); note(520, 0.05, 0.12, 0.2, 'triangle', 1.6); };
export const stretch = () => { note(150, 0, 0.7, 0.13, 'sawtooth', 1.9); note(230, 0.55, 0.3, 0.16, 'triangle', 1.5); }; // a tree getting up
export const wink = () => { note(880, 0, 0.12, 0.20, 'triangle', 1.3); note(1320, 0.11, 0.4, 0.22, 'triangle'); };
// the farm: sheep, a whistle, a horn, and a lot of wind
export function baa(pitch = 1, vol = 1, at = 0) {
  if (!ac) return; const t = ac.currentTime + at, len = 0.5 + 0.35 / pitch * 0.5, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(), v = ac.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(330 * pitch, t); o.frequency.linearRampToValueAtTime(385 * pitch, t + 0.09); o.frequency.linearRampToValueAtTime(290 * pitch, t + len); f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.value = 950 * Math.sqrt(pitch); w.frequency.value = 8.5 * Math.sqrt(pitch); wg.gain.value = 0.42; v.gain.value = 0.58; w.connect(wg); wg.connect(v.gain); // the wobble is what makes it a sheep
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.42 * vol, t + 0.05); g.gain.setValueAtTime(0.42 * vol, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(f); f.connect(v); v.connect(g); g.connect(out); o.start(t); w.start(t); o.stop(t + len + 0.03); w.stop(t + len + 0.03);
}
export const whistle = () => { note(1500, 0, 0.16, 0.20, 'sine', 1.5); note(2250, 0.17, 0.12, 0.16, 'sine', 0.72); note(1500, 0.32, 0.34, 0.22, 'sine', 1.75); };
export const ratchet = (i = 0) => { rush(0, 0.05, 0.5, 2600, 1300, 3); note(300 + i * 34, 0, 0.09, 0.26, 'triangle', 0.8); note(620 + i * 60, 0.05, 0.08, 0.12, 'square', 0.9); }; // winding up the golden key
export const unfold = (up) => { const f = up ? [196, 247, 294, 370, 440, 587] : [587, 440, 370, 294, 247, 196]; f.forEach((v, i) => { note(v, i * 0.13, 0.15, 0.16, 'square', up ? 1.25 : 0.8); note(v / 2, i * 0.13, 0.16, 0.24, 'triangle', up ? 1.3 : 0.75); rush(i * 0.13, 0.08, 0.35, up ? 500 + i * 260 : 1800 - i * 220, up ? 1400 + i * 300 : 700, 2); }); }; // clunk, whirr, clunk: into a robot, or back again
export const beep = () => [[880, 0], [1175, 0.13], [988, 0.26], [1568, 0.42]].forEach(([f, at], i) => note(f, at, i === 3 ? 0.3 : 0.1, 0.13, 'square', i === 3 ? 1.2 : 1)); // the robot says hello
export const stomp = () => { note(92, 0, 0.32, 0.6, 'sine', 0.45); rush(0, 0.16, 0.4, 420, 120, 1); };
export const skate = (left) => rush(0, 0.34, 0.13, left ? 900 : 1050, left ? 1700 : 1500, 1.2);
export const horn = () => { for (const at of [0, 0.24]) { note(392, at, 0.17, 0.14, 'square'); note(494, at, 0.17, 0.12, 'square'); } };
export const shears = () => { for (let i = 0; i < 9; i++) { rush(i * 0.10, 0.05, 0.20, 3200, 5200, 4); rush(i * 0.10 + 0.05, 0.04, 0.16, 5200, 3000, 4); } };
export const gust = (vol, len) => { rush(0, len, 0.34 * vol, 260, 900, 1.4); rush(len * 0.3, len, 0.26 * vol, 700, 240, 1.2); };
let breeze;
export function wind(v) { // 0..1: a soft whoosh that comes and goes
  if (!ac || (!breeze && v < 0.01)) return; if (!breeze) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.9; w.frequency.value = 0.23; wg.gain.value = 170; w.connect(wg); wg.connect(f.frequency); g.gain.value = 0; n.connect(f); f.connect(g); g.connect(out); n.start(); w.start(); breeze = { g, v: 0 }; }
  if (Math.abs(v - breeze.v) < 0.03 && (v > 0 || breeze.v === 0)) return; breeze.v = v; breeze.g.gain.setTargetAtTime(v * 0.10, ac.currentTime, 0.4);
}
export function cow(pitch = 1, vol = 1) {
  if (!ac) return; const t = ac.currentTime, len = 1.25, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(128 * pitch, t); o.frequency.linearRampToValueAtTime(172 * pitch, t + 0.35); o.frequency.linearRampToValueAtTime(140 * pitch, t + len); f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(760, t + 0.4); f.frequency.linearRampToValueAtTime(420, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22 * vol, t + 0.14); g.gain.setValueAtTime(0.22 * vol, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.05);
}
export const squeak = (i = 0) => { const f = [620, 760, 560, 880][i % 4]; note(f, 0, 0.11, 0.17, 'triangle', 1.7); note(f * 1.55, 0.09, 0.16, 0.15, 'triangle', i % 4 === 2 ? 1.35 : 0.72); note(f * 0.5, 0, 0.13, 0.08, 'sawtooth', 1.5); }; // a baby dinosaur's roar
export const nibble = () => { note(300, 0, 0.09, 0.2, 'sine', 1.9); note(190, 0.08, 0.10, 0.2, 'sine', 0.6); };
export const crack = () => { rush(0, 0.05, 0.6, 2600, 1500, 3); rush(0.07, 0.05, 0.5, 3000, 1700, 3); rush(0.13, 0.16, 0.6, 2200, 700, 1.4); };
export const flap = () => { rush(0, 0.16, 0.10, 500, 180, 1); };
export const pat = () => { note(210, 0, 0.09, 0.2, 'sine', 0.6); };
export const snuffle = (k = 1) => { for (const [at, f] of [[0, 130], [0.17, 112], [0.40, 148]]) { note(f * k, at, 0.12, 0.20, 'sawtooth', 0.72); rush(at, 0.10, 0.12, 620, 300, 1.6); } }; // a wombat
export const patter = (left) => { note(left ? 250 : 285, 0, 0.045, 0.05, 'sine', 0.6); };
export const clop = (left) => { note(left ? 330 : 392, 0, 0.05, 0.16, 'triangle', 0.6); rush(0, 0.035, 0.12, 900, 500, 2); }; // a hoof

// Sirens: one long note each, going up and down in its own way. The fire engine howls slowly up and down, the ambulance goes nee-naw, and the police car whoops.
// the note, how far it swings (in hundredths of a semitone), how many times a second, and the shape of the swing
const SIRENS = { siren: [690, 760, 0.30, 'sine'], yelp: [830, 260, 0.92, 'square'], whoop: [800, 640, 2.3, 'sawtooth'] }; let wail;
function sing(kind) {
  const [f, wide, often, shape] = SIRENS[kind], a = ac.createOscillator(), b = ac.createOscillator(), l = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(), q = ac.createGain(); a.type = 'triangle'; b.type = 'sawtooth'; a.frequency.value = b.frequency.value = f; q.gain.value = 0.16; l.type = 'lowpass'; l.frequency.value = 1500; g.gain.value = 0; w.type = shape; w.frequency.value = often; wg.gain.value = wide; w.connect(wg); wg.connect(a.detune); wg.connect(b.detune);
  a.connect(l); b.connect(q); q.connect(l); l.connect(g); g.connect(out); for (const o of [a, b, w]) o.start(); return { kind, g, v: 0, end(at) { for (const o of [a, b, w]) o.stop(at); count(a); } };
}
export function siren(kind, v) { // v 0..1: how loud, for as long as it lasts
  if (!ac || (!wail && v < 0.01)) return; const t = ac.currentTime; if (wail && (v < 0.01 || wail.kind !== kind)) { wail.g.gain.setTargetAtTime(0, t, 0.12); wail.end(t + 0.8); wail = null; if (v < 0.01) return; } if (!wail) wail = sing(kind); if (Math.abs(v - wail.v) > 0.02) { wail.v = v; wail.g.gain.setTargetAtTime(0.075 * v, t, 0.10); }
}
const short = (kind, len) => { if (!ac) return; const t = ac.currentTime, s = sing(kind); s.g.gain.setTargetAtTime(0.10, t, 0.05); s.g.gain.setTargetAtTime(0, t + len, 0.14); s.end(t + len + 0.9); }; // just a taste of it
// what each ride says when you press the button, or pick it in the garage
const VOICES = {
  toot() { for (const at of [0, 0.22]) { note(349, at, 0.16, 0.15, 'square'); note(440, at, 0.16, 0.11, 'square'); } },
  beep() { for (const at of [0, 0.13, 0.26]) { note(587, at, 0.08, 0.13, 'square'); note(740, at, 0.08, 0.10, 'square'); } },
  posh() { [784, 988, 1175, 1568].forEach((f, i) => { note(f, i * 0.15, 0.9, 0.16, 'triangle'); note(f * 2.76, i * 0.15, 0.5, 0.03); note(f / 2, i * 0.15, 0.5, 0.08); }); }, // wedding bells
  bus() { rush(0, 0.55, 0.34, 5200, 2400, 0.8); for (const f of [233, 294]) note(f, 0.34, 0.42, 0.14, 'square'); },
  meep() { for (const at of [0, 0.15]) { note(880, at, 0.09, 0.12, 'square'); note(1109, at, 0.09, 0.06, 'square'); } },
  putt() { for (let i = 0; i < 7; i++) { note(88, i * 0.10, 0.08, 0.34, 'sawtooth', 0.6); rush(i * 0.10, 0.05, 0.22, 700, 200, 1); } note(262, 0.72, 0.30, 0.14, 'square'); note(330, 0.72, 0.30, 0.10, 'square'); },
  airhorn() { for (const f of [139, 175, 208]) { note(f, 0, 0.32, 0.15, 'sawtooth'); note(f, 0.36, 0.70, 0.15, 'sawtooth'); } },
  backing() { for (const at of [0, 0.42, 0.84]) note(1245, at, 0.22, 0.09, 'square'); rush(0, 1.1, 0.10, 240, 520, 2); },
  whoosh() { rush(0, 1.1, 0.42, 300, 2100, 0.9); note(120, 0, 0.9, 0.12, 'sawtooth', 2.1); },
  zap() { note(220, 0, 0.55, 0.13, 'sawtooth', 5.2); note(1760, 0.16, 0.5, 0.10, 'triangle', 0.28); [1319, 1568, 2093, 2637].forEach((f, i) => note(f, 0.5 + i * 0.07, 0.16, 0.09, 'triangle')); },
  ahoy() { [233, 294].forEach((f) => { note(f, 0, 0.75, 0.13, 'sawtooth'); note(f / 2, 0, 0.75, 0.10, 'triangle'); }); rush(0.1, 0.9, 0.14, 500, 1800, 0.8); }, // a friendly toot from a boat, and a bit of a splash
  chime() { [659, 523].forEach((f, i) => { note(f, i * 0.42, 1.1, 0.20, 'triangle'); note(f * 2, i * 0.42, 0.7, 0.06); note(f * 3.01, i * 0.42, 0.35, 0.025); }); rush(0.75, 1.3, 0.12, 260, 1100, 0.8); }, // 'ding dong', like just before somebody speaks to the passengers
  moo() { cow(0.95, 1.1); },
  ding() { for (const at of [0, 0.16, 0.32, 0.48]) { note(2093, at, 0.24, 0.10, 'triangle'); note(2637, at, 0.20, 0.05, 'triangle'); } for (const at of [0.80, 1.0]) { note(392, at, 0.14, 0.12, 'square'); note(494, at, 0.14, 0.08, 'square'); } }, // a postie's bell
  siren() { short('siren', 3.2); }, yelp() { short('yelp', 2.2); }, whoop() { short('whoop', 1.8); },
  winch() { for (let i = 0; i < 8; i++) { note(150 + i * 9, i * 0.075, 0.06, 0.13, 'square', 1.1); rush(i * 0.075, 0.035, 0.16, 2200, 1200, 3); } note(120, 0, 0.62, 0.10, 'sawtooth', 1.5); rush(0.66, 0.06, 0.5, 2600, 1400, 3); note(1180, 0.66, 0.42, 0.10, 'triangle', 0.98); note(1770, 0.66, 0.26, 0.05, 'triangle', 0.98); },
  vroom() { let at = 0; for (const [f, d] of [[130, 0.42], [165, 0.42], [196, 0.75]]) { note(f, at, d, 0.13, 'sawtooth', 1.9); note(f * 2, at, d, 0.05, 'square', 1.9); rush(at, d, 0.08, 700, 2200, 1); at += d; } },
  rev() { for (const [at, d] of [[0, 0.32], [0.36, 0.32], [0.72, 0.62]]) { note(84, at, d, 0.24, 'sawtooth', 1.7); note(168, at, d, 0.07, 'square', 1.7); } },
  roar() { for (let i = 0; i < 12; i++) note(58 + 22 * Math.sin(i * 0.5), i * 0.085, 0.10, 0.28, 'sawtooth', i % 2 ? 0.8 : 1.2); rush(0, 1.0, 0.24, 240, 800, 0.8); note(110, 0.95, 0.5, 0.16, 'sawtooth', 0.6); },
  boing() { note(220, 0, 0.30, 0.24, 'triangle', 2.4); note(520, 0.22, 0.34, 0.14, 'triangle', 0.45); for (let i = 0; i < 5; i++) rush(0.55 + i * 0.07, 0.04, 0.16, 5200, 3600, 3); [523, 659, 784].forEach((f, i) => note(f, 0.6 + i * 0.12, 0.16, 0.09, 'square')); },
  snort() { rush(0, 0.24, 0.34, 520, 260, 1.4); rush(0.32, 0.30, 0.38, 560, 240, 1.4); cow(0.70, 1.0); },
  neigh() { for (let i = 0; i < 9; i++) note(980 - i * 62 + (i % 2) * 90, i * 0.075, 0.10, 0.11, 'sawtooth', 0.86); rush(0.62, 0.35, 0.20, 900, 420, 1.2); [1568, 1976, 2349, 3136].forEach((f, i) => note(f, 0.25 + i * 0.09, 0.3, 0.06, 'triangle')); },
  grumble() { for (let i = 0; i < 13; i++) note(96 + 26 * Math.sin(i * 0.55), i * 0.075, 0.085, 0.24, 'sawtooth', i % 2 ? 0.8 : 1.15); note(210, 0.2, 0.7, 0.10, 'triangle', 0.55); },
  rumble() { moo(); },
};
export const isSiren = (kind) => kind in SIRENS;
export const clonk = () => { note(620, 0, 0.30, 0.16, 'triangle', 0.97); note(1130, 0, 0.20, 0.09, 'triangle', 0.97); note(150, 0, 0.12, 0.30, 'sine', 0.6); }; // the crane's hook touches the ground
export const voice = (kind) => (VOICES[kind] || VOICES.toot)();
export const shutter = () => { for (let i = 0; i < 9; i++) { rush(i * 0.055, 0.05, 0.20, 1500 + i * 130, 700, 2.2); note(150 + i * 14, i * 0.055, 0.04, 0.09, 'square'); } note(420, 0.52, 0.12, 0.14, 'triangle', 1.5); }; // a garage door rattling up
