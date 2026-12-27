// All sounds are made on the spot, so there are no sound files to load.
let ac, out, engine;
export function wake() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ac = new A(); out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination);
  const o1 = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), putt = ac.createOscillator(), pg = ac.createGain();
  o1.type = 'sawtooth'; o1.frequency.value = 52; o2.type = 'triangle'; o2.frequency.value = 104; f.type = 'lowpass'; f.frequency.value = 260; g.gain.value = 0;
  putt.frequency.value = 13; pg.gain.value = 0.02; putt.connect(pg); pg.connect(g.gain);
  o1.connect(f); o2.connect(f); f.connect(g); g.connect(out); o1.start(); o2.start(); putt.start();
  engine = { o1, o2, g, putt, pg };
}
export function motor(on, push) { // push 0..1: how hard you're turning
  if (!ac) return; const t = ac.currentTime;
  engine.g.gain.setTargetAtTime(on ? 0.075 : 0, t, 0.2); engine.pg.gain.setTargetAtTime(on ? 0.025 : 0, t, 0.2);
  engine.o1.frequency.setTargetAtTime(50 + push * 16, t, 0.12); engine.o2.frequency.setTargetAtTime(100 + push * 32, t, 0.12); engine.putt.frequency.setTargetAtTime(12 + push * 5, t, 0.12);
}
function note(freq, at, len, vol, type = 'sine', slide = 1) {
  if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(freq * slide, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.02);
}
const TUNE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
export const ding = (n) => { const f = TUNE[n % 10]; note(f, 0, 0.12, 0.3, 'triangle'); note(f * 1.5, 0.07, 0.35, 0.28, 'triangle'); note(f * 3, 0.07, 0.25, 0.06); };
export const swipe = () => note(260, 0, 0.12, 0.16, 'sine', 2.2);
export const thud = () => note(150, 0, 0.12, 0.2, 'sine', 0.6);
export const click = () => { note(420, 0, 0.09, 0.3, 'triangle', 1.5); note(840, 0.06, 0.16, 0.2, 'triangle'); };
export const hooray = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { note(f, 0.18 + i * 0.1, i === 6 ? 0.6 : 0.16, 0.24, 'triangle'); note(f / 2, 0.18 + i * 0.1, 0.16, 0.12, 'square'); });
export const sleep = (on) => { if (ac) on ? ac.suspend() : ac.resume(); };
