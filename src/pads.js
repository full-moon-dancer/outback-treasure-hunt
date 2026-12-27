// Controller check: does this TV's browser read one controller, and two at once?
import { VERSION } from './version.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);
const panels = [...document.querySelectorAll('.player')].map((el) => { const [stickTick, buttonTick] = el.querySelectorAll('.ticks span'); return { el, stick: el.querySelector('.stick'), stickTick, buttonTick, index: null, left: false, right: false, pressed: false, down: false, x: 0, y: 0, stamp: 0, reads: 0, rate: 0 }; });
let together = 0, bothOk = false, frames = 0, last = performance.now(), fps = 0, shown = -1, problem = '', keys = [], peak = 0;
const can = typeof navigator.getGamepads === 'function';

addEventListener('error', (e) => { problem = e.message; });
addEventListener('pointerdown', sound.wake);
// A TV can also turn controller buttons into remote-control keys. Note any that arrive.
addEventListener('keydown', (e) => { sound.wake(); const k = e.key && e.key !== 'Unidentified' ? e.key : e.keyCode; if (!e.repeat) { keys.push(k); keys = keys.slice(-6); } if (/^Arrow|Enter/.test(e.key) && document.activeElement !== $('home')) e.preventDefault(); });

const connected = () => { try { return can ? [...navigator.getGamepads()].filter((p) => p && p.connected) : []; } catch (e) { problem = e.message; return []; } };
const tick = (el, on) => { if (on && !el.classList.contains('ok')) { el.classList.add('ok'); sound.ding(together++ % 5 + 2); } };

// The way back to the game: any of the small buttons in the middle, at any time. Once a controller has passed, any button on it will do
let leave = true, going = false;
const done = (s) => s.left && s.right && s.pressed;
function read() {
  const pads = connected(), now = performance.now(), out = pads.some((p) => [8, 9, 16, 17].some((i) => p.buttons[i] && p.buttons[i].pressed) || panels.some((s) => s.index === p.index && s.ready && now - s.ready > 1200 && p.buttons.some((b) => b.pressed)));
  if (out && !leave && !going) { going = true; sound.click(); $('home').click(); setTimeout(() => { going = false; }, 3000); } leave = pads.some((p) => p.buttons.some((b) => b.pressed)); peak = Math.max(peak, pads.length);
  for (const p of pads) { // a controller takes the first free place when someone uses it
    const down = p.buttons.some((b) => b.pressed), push = p.axes.slice(0, 2).some((a) => Math.abs(a) > 0.6);
    if (panels.some((s) => s.index === p.index) || !(down || push)) continue;
    const free = panels.find((s) => s.index === null) || panels.find((s) => !pads.some((q) => q.index === s.index));
    if (free) { free.index = p.index; sound.click(); }
  }
  const active = panels.map((s) => {
    const p = pads.find((q) => q.index === s.index);
    s.el.classList.toggle('on', !!p); s.gone = s.index !== null && !p;
    if (!p) { s.down = false; s.x = s.y = 0; s.el.classList.remove('press'); s.stick.style.transform = ''; return false; }
    const dead = (v) => (Math.abs(v || 0) < 0.12 ? 0 : v); s.x = dead(p.axes[0]); s.y = dead(p.axes[1]);
    s.down = p.buttons.some((b) => b.pressed);
    if (p.timestamp !== s.stamp) { s.stamp = p.timestamp; s.reads++; }
    if (s.x < -0.6) s.left = true; if (s.x > 0.6) s.right = true; if (s.down) s.pressed = true;
    if (done(s) && !s.ready) s.ready = now; tick(s.stickTick, s.left && s.right); tick(s.buttonTick, s.pressed);
    s.stick.style.transform = `translate(${s.x * 42}%, ${s.y * 42}%)`; s.el.classList.toggle('press', s.down);
    return Math.hypot(s.x, s.y) > 0.5;
  });
  document.body.classList.toggle('some', pads.length > 0); document.body.classList.toggle('ready', panels.some((s) => s.ready && now - s.ready > 1200));
  const [a, b] = panels.map(done);
  if (active[0] && active[1] && a && b && !bothOk) { bothOk = true; sound.hooray(); }
  return { pads, a, b };
}

// What to do next: which clay sign to show, and the same thing in words for screen readers
const SAY = ['Press a button on your controller', 'Push the stick left and right, then press a button', 'That one works! Now press a button on the other one', 'Now both push your sticks at the same time', 'Both controllers work!', 'A controller dropped out. Press a button to wake it', 'This TV can’t read controllers'];
const signs = [...document.querySelectorAll('#say img')];
function message({ a, b }) {
  if (!can) return 6; if (bothOk) return 4; if (panels.some((s) => s.gone)) return 5; if (a && b) return 3;
  if (panels.some((s, i) => s.index !== null && ![a, b][i])) return 1; return a || b ? 2 : 0;
}

function details({ pads }) {
  const chrome = /Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);
  const lines = [`v${VERSION} · Chromium ${chrome ? chrome[1] : '?'} · ${Math.round(fps)} fps · controllers now ${pads.length}, most at once ${peak}${keys.length ? ` · TV keys: ${keys.join(' ')}` : ''}${problem ? ` · problem: ${problem}` : ''}`];
  for (const p of pads) {
    const s = panels.find((q) => q.index === p.index);
    lines.push(`${s ? panels.indexOf(s) + 1 : '–'}: ${p.id.replace(/\s+/g, ' ').slice(0, 70)} · ${p.mapping || 'no'} layout · stick ${p.axes.slice(0, 2).map((v) => v.toFixed(1)).join(' ')} · pressed ${p.buttons.flatMap((q, i) => (q.pressed ? [i] : [])).join(' ') || '–'} · ${p.axes.length} axes, ${p.buttons.length} buttons${s ? ` · ${s.rate} updates/s` : ''}`);
  }
  return lines.join('\n');
}

function frame(now) {
  requestAnimationFrame(frame); frames++;
  const state = read(), say = message(state);
  if (say !== shown) { shown = say; signs.forEach((m, i) => m.classList.toggle('on', i === say)); $('say').setAttribute('aria-label', SAY[say]); document.body.classList.toggle('done', bothOk); }
  if (now - last > 250 && frames % 15 === 0) $('info').textContent = details(state);
  if (now - last >= 1000) { fps = frames * 1000 / (now - last); for (const s of panels) { s.rate = Math.round(s.reads * 1000 / (now - last)); s.reads = 0; } frames = 0; last = now; $('info').textContent = details(state); }
}
requestAnimationFrame(frame);
