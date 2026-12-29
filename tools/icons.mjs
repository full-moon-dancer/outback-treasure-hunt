// Renders the button pictures into img/. Run: node tools/icons.mjs
import { createRequire } from 'module';
import { build } from 'esbuild';
import { writeFileSync, rmSync, readFileSync } from 'fs';
import { execFileSync } from 'child_process';
import { lineOf } from './models.mjs';
import { SIGNS } from './words.mjs';
import { CARS } from '../src/cars.js';
const BUNDLE = `tools/icons.${process.pid}.bundle.js`; // one each, so several can run at once
const say = (text, o = {}) => ({ text, line: lineOf(text), ...o });
const { chromium } = createRequire('/')('playwright');
await build({ entryPoints: ['tools/icons.js'], bundle: true, outfile: BUNDLE, format: 'iife' });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message));
await p.route('http://localhost/**', (r) => { const f = new URL(r.request().url()).pathname.slice(1); r.fulfill({ body: readFileSync(f === 'tools/icons.js' ? BUNDLE : f), contentType: f.endsWith('html') ? 'text/html' : f.endsWith('js') ? 'text/javascript' : 'application/octet-stream' }); });
await p.goto('http://localhost/tools/icons.html'); await p.waitForFunction(() => window.shoot);
// the shelf of costumes and paint jobs: one big picture with 6 by 4 little ones on it
const TILE = [{ n: 'tile' }], cells = [
  ...['plain', 'dino', 'astro', 'pirate', 'hero', 'cow', 'fire', 'roo', 'cat', 'shark', 'knight', 'wizard'].map((c) => [...TILE, { person: { c }, k: c === 'wizard' ? 1.24 : c === 'roo' || c === 'astro' || c === 'shark' || c === 'knight' ? 1.33 : 1.42, y: -1.46, z: 0.9, ry: 0.28 }]),
  ...['teal', 'red', 'yellow', 'green', 'blue', 'purple', 'pink', 'white', 'flames', 'spots', 'rainbow', 'gold'].map((ute) => [...TILE, { ute, k: 0.5, x: 0.12, y: -0.62, z: 1.6, ry: 2.35, rx: 0.2 }])];
// the presents for the ute, in the same order as in src/people.js, and one still wrapped
const toy = (wear, size, y, ry, rx = 0.2, x = 0) => [{ wear, k: 3.2 / size, y: y * 3.2 / size, x: x * 3.2 / size, ry, rx }], gifts = [
  toy([['toySurf', [-0.62, 0, 0.5]]], 3.0, -2.62, 1.0, 0.5), toy([['pup', [0, 0, 0]], ['pupHead', [0, 0.78, -0.06]], ['pupTail', [0, 0.2, 0.33]]], 1.62, -0.63, 0.5), toy([['toyFlag', [0, 0, 0]]], 2.15, -0.93, 1.4, 0.1, 0.35), toy([['toyPuss', [0.42, -2.34, 0.62]]], 1.28, -0.31, 0.5),
  toy([['pinStick', [0, 0, 0]], ['pinWheel', [0, 0.9, 0.06]]], 1.6, -0.62, 2.8, 0.1), toy([['balloons', [0, 0, 0]]], 2.4, -1.05, 0.3, 0.05), toy([['toyDuck', [0, -1.52, 2]]], 1.35, -0.5, 0.5), [...[['flowerPink', -0.75, 0.45, 0.2], ['flowerBlue', 0.85, 0.35, -0.2], ['flowerPurple', 0.02, -0.55, 0.5]].map(([n, x, y, rz]) => ({ n, x, y, rz, k: 1.05, rx: 0.1, z: y < 0 ? 0.3 : 0 }))],
  toy([['toyHorns', [0, -1.75, 2.92]]], 2.65, 0, 0.2, 0.1), toy([['toyRockets', [0, -1.18, -1.2]], ['flame', [1.36, 0, 1.0]], ['flame', [-1.36, 0, 1.0]]], 3.3, 0, 0.7, 0.45), toy([['toyTeddy', [0, -1.02, 3.14]]], 1.5, -0.26, 0.4), toy([['toySunnies', [0, -1.86, 1.44]]], 2.3, 0, 0.3), toy([['gift', [0, 0, 0]]], 1.5, -0.55, 0.5)];
let seed = 5; const odd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, heap = []; for (let row = 0; row < 8; row++) for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.28 + (row % 2 ? 0.14 : 0) + (odd() - 0.5) * 0.08, y = -0.56 + row * 0.145 - x * x * 0.32 + (odd() - 0.5) * 0.05; heap.push({ n: 'coin', x, y, z: -row * 0.11 + (i % 2) * 0.055, k: 0.38, rx: -0.30 + (odd() - 0.5) * 0.3, ry: (odd() - 0.5) * 0.5, rz: (odd() - 0.5) * 1.2 }); }
const pics = {
  jarback: [[{ n: 'jarBack', y: -0.08 }], 2.3, 2.3, 800, 800], jarfront: [[{ n: 'jarFront', y: -0.08 }], 2.3, 2.3, 800, 800], heap: [heap, 1.4, 1.2, 640, 548],
  turn: [[{ n: 'turnKnob', ry: 0.12, rx: -0.08 }], 2.2, 2.2, 640, 640], turnpad: [[{ n: 'turnKnob', x: -0.36, y: 0.38, k: 0.98 }, { n: 'padStick', x: 0.72, y: -0.34, z: 0.8, k: 1.5 }, { n: 'knob', x: 0.72, y: -1.02, z: 0.9, k: 0.34, rz: -Math.PI / 2 }], 2.9, 2.9, 720, 720],
  bot: [[{ wear: [['botHead', [0, -0.92, 0]]], k: 1.04, ry: 0.32, rx: 0.10 }], 2.1, 2.1, 640, 640], botpad: [[{ wear: [['botHead', [0, -0.92, 0]]], x: -0.28, y: 0.26, ry: 0.32, rx: 0.10 }, { n: 'padButton', x: 0.72, y: -0.62, z: 1.0, k: 1.5 }], 2.7, 2.7, 720, 720],
  tap: [[{ n: 'padButton', k: 2.3, y: 0.25 }, { n: 'bigHand', x: 0.28, y: -0.62, z: 0.8, k: 0.92, rz: 0.28 }], 2.6, 2.6, 640, 640], halt: [[{ n: 'pauseKnob', ry: -0.12, rx: -0.08 }], 2.2, 2.2, 640, 640],
  padtip: [[{ n: 'padTeal' }, { n: 'padStick', x: -0.86, y: 0.32, z: 0.72 }, { n: 'padButton', x: 0.86, y: 0.32, z: 0.66 }, { n: 'squares', x: -0.27, y: 0.40, z: 0.62, k: 0.22 }, { n: 'bars', x: 0.25, y: 0.42, z: 0.74, k: 0.5 }, { n: 'bigHand', x: 0.72, y: -0.56, z: 1.1, k: 0.72, rz: 0.5 }], 4.2, 3.2, 1400, 1066],
  tabpaint: [[{ n: 'slabTeal' }, { n: 'dollops', z: 0.3, y: 0.08, k: 0.98 }], 5.7, 3.8, 960, 640], tabtoys: [[{ n: 'slabPink' }, { n: 'gift', k: 1.95, y: -1.05, z: 0.6, ry: 0.5, rx: 0.25 }], 5.7, 3.8, 960, 640],
  build: [[{ n: 'slabBuild' }, { person: { c: 'pirate', wave: 1 }, k: 1.12, x: -0.85, y: -0.46, z: 0.5, ry: 0.35 }, { person: { c: 'dino' }, k: 1.12, x: 0.85, y: -0.46, z: 0.5, ry: -0.3 }], 5.7, 3.8, 1440, 960],
  me: [[{ person: { c: 'dino', headOnly: 1 }, y: -1.38, ry: 0.3 }], 1.24, 1.24, 640, 640],
  whocollect: [[{ n: 'slabRed' }, { n: 'coin', x: -0.75, y: 0.05, z: 0.35, k: 1.45, ry: 0.3, rz: 0.12 }, { n: 'bigHand', x: 1.05, y: -0.12, z: 0.4, k: 1.15, rz: 0.42 }], 5.7, 3.8, 960, 640],
  whodrive: [[{ n: 'slabTeal' }, { n: 'bigWheel', y: 0.06, k: 1.3, rx: -0.25, rz: -0.22 }], 5.7, 3.8, 960, 640],
  arrow: [[{ n: 'knob' }], 2.2, 2.2, 480, 480],
  done: [[{ n: 'slabGreen' }, { n: 'tick', k: 1.2 }], 5.7, 3.8, 1440, 960],
  rowhat: [[{ wear: [['hatBush', [0, 0, 0]]], y: -0.50, rx: 0.52, ry: 0.3 }], 1.36, 1.36, 480, 480],
  rowhair: [[{ person: { w: { hat: 'none', hair: 'pigs' }, headOnly: 1 }, y: -1.36, ry: 0.25 }], 1.4, 1.4, 480, 480],
  rowtop: [[{ wear: [['body', [0, 0, 0]], ['arm', [-0.27, 0.9, 0], -0.75], ['arm', [0.27, 0.9, 0], 0.75]], y: -0.68, ry: 0.15 }], 1.5, 1.5, 480, 480],
  rowlegs: [[{ wear: [['legs', [0, 0, 0]]], y: -0.27, ry: 0.3 }], 0.86, 0.86, 480, 480],
  potface: [[{ white: [['face', [0, 0, 0]]], y: -0.29 }], 0.94, 0.94, 480, 480],
  pothead: [[{ person: { w: { hat: 'none', hair: 'bald' }, headOnly: 1 }, y: -1.34 }], 1.32, 1.32, 480, 480],
  pothair: [[{ white: [['hairPigs', [0, 0, 0]]], y: -0.36, holdout: 1 }], 1.32, 1.32, 480, 480],
  potshirt: [[{ white: [['body', [0, 0, 0]], ['arm', [-0.27, 0.9, 0], -0.75], ['arm', [0.27, 0.9, 0], 0.75]], y: -0.68 }], 1.62, 1.62, 480, 480],
  drive: [[{ n: 'slabDrive' }, { n: 'bigWheel', y: 0.42, k: 1.02, rx: -0.25, rz: -0.22 }], 5.7, 3.8, 1440, 960],
  collect: [[{ n: 'slabCollect' }, { n: 'coin', x: -0.52, y: 0.62, z: 0.35, k: 1.25, ry: 0.3, rz: 0.12 }, { n: 'bigHand', x: 0.98, y: 0.3, z: 0.4, k: 0.98, rz: 0.42 }], 5.7, 3.8, 1440, 960],
  coin: [[{ n: 'coin', ry: 0.38, rx: 0.1 }], 1.36, 1.36, 640, 640],
  padteal: [[{ n: 'padTeal' }], 4.2, 3, 1400, 1000],
  padred: [[{ n: 'padRed' }], 4.2, 3, 1400, 1000],
  padstick: [[{ n: 'padStick' }], 0.76, 0.76, 360, 360],
  padbutton: [[{ n: 'padButton' }], 0.76, 0.76, 360, 360],
  pads: [[{ n: 'padTeal' }, { n: 'padStick', x: -0.86, y: 0.32, z: 0.72 }, { n: 'padButton', x: 0.86, y: 0.32, z: 0.66 }], 4.2, 3, 700, 500],
  both: [[{ n: 'slabTogether' }, { n: 'bigWheel', x: -1.05, y: 0.45, k: 0.82, rx: -0.2, rz: -0.22 }, { wear: [['babyHead', [0, -0.5, 0]], ['babyJaw', [0, -0.30, -0.14], 0, undefined, -0.34]], x: 1.02, y: 0.34, z: 0.9, k: 1.62, ry: 0.34, rx: 0.06 }], 5.7, 3.8, 1440, 960],
  again: [[{ n: 'slabAgain' }], 5.7, 3.8, 1440, 960],
  hand: [[{ n: 'bigHand', rz: 0.5 }], 2.2, 2.2, 480, 480],
  togarden: [[{ n: 'slabGreen' }, { wear: [['bloom', [0, 0, 0], 0, { petal: [243, 127, 180] }]], k: 0.375, x: 0.15, y: -1.55, z: 0.9, ry: Math.PI + 0.15 }, { wear: [['toadstool', [0, 0, 0]]], k: 0.40, x: -1.45, y: -1.2, z: 0.7 }, { wear: [['daisy', [0, 0, 0]]], k: 0.275, x: 1.55, y: -1.5, z: 0.7, ry: Math.PI - 0.2 }], 5.7, 3.8, 960, 640],
  todesert: [[{ n: 'slabTeal' }, { wear: [['dune', [0, 0, 0]]], k: 0.215, y: -1.52, z: 0.5, rx: 0.25 }, { wear: [['gum1', [0, 0, 0]]], k: 0.36, x: 0.85, y: -1.15, z: 1.0, ry: 0.3 }, { wear: [['rock1', [0, 0, 0]]], k: 0.62, x: -1.25, y: -1.22, z: 1.3 }, { wear: [['spinifex', [0, 0, 0]]], k: 0.62, x: -0.25, y: -1.25, z: 1.5 }], 5.7, 3.8, 960, 640],
  tojungle: [[{ n: 'slabNight' }, { wear: [['crocFace', [0, 0, 0]], ['crocEye', [5.1, 6.7, 4.6]], ['crocEye', [-5.1, 6.7, 4.6]], ['crocLid', [5.1, 6.7, 4.6], 0, null, 0.35], ['crocLid', [-5.1, 6.7, 4.6], 0, null, -0.46]], k: 0.15, x: 0.05, y: -0.72, z: 0.4, rx: 0.12 }, { wear: [['fanpalm', [0, 0, 0]]], k: 0.27, x: -1.62, y: -1.3, z: 0.2, ry: 0.4 }, { wear: [['hibiscus', [0, 0, 0]]], k: 0.42, x: 1.75, y: -1.42, z: 1.4, ry: Math.PI }], 5.7, 3.8, 960, 640],
  tofarm: [[{ n: 'slabSky' }, { wear: [['down1', [0, 0, 0]]], k: 0.042, x: 0, y: -1.32, z: 0.25 }, { wear: [['turbine', [0, 0, 0]], ['rotor', [0, 15, 2.6], 0.5]], k: 0.112, x: -1.5, y: -1.12, z: 0.6, ry: Math.PI + 0.25 }, { wear: [['sheepFine', [0, 0, 0]]], k: 1.05, x: 0.3, y: -1.25, z: 1.3, ry: 0.5 }, { wear: [['posy', [0, 0, 0]]], k: 0.80, x: 1.62, y: -1.22, z: 1.3 }], 5.7, 3.8, 960, 640],
  next3: [[{ n: 'slabNextSky' }, { wear: [['down1', [0, 0, 0]]], k: 0.036, x: 0, y: -0.36, z: 0.25 }, { wear: [['turbine', [0, 0, 0]], ['rotor', [0, 15, 2.6], 0.5]], k: 0.078, x: -1.5, y: -0.18, z: 0.6, ry: Math.PI + 0.25 }, { wear: [['sheepFine', [0, 0, 0]]], k: 0.74, x: 0.3, y: -0.26, z: 1.3, ry: 0.5 }, { wear: [['posy', [0, 0, 0]]], k: 0.55, x: 1.45, y: -0.24, z: 1.3 }], 5.7, 3.8, 1440, 960],
  title: [[say(SIGNS.title[0], { y: -0.33 })], lineOf(SIGNS.title[0]).w + 1.1, 1.5, 3400, Math.round(3400 * 1.5 / (lineOf(SIGNS.title[0]).w + 1.1))],
  next1: [[{ n: 'slabNextGreen' }, { wear: [['bloom', [0, 0, 0], 0, { petal: [243, 127, 180] }]], k: 0.235, x: 0.1, y: -0.5, z: 0.9, ry: Math.PI + 0.15 }, { wear: [['toadstool', [0, 0, 0]]], k: 0.33, x: -1.4, y: -0.42, z: 0.8 }, { wear: [['daisy', [0, 0, 0]]], k: 0.21, x: 1.45, y: -0.5, z: 0.8, ry: Math.PI - 0.2 }], 5.7, 3.8, 1440, 960],
  next2: [[{ n: 'slabNextNight' }, { wear: [['crocFace', [0, 0, 0]], ['crocEye', [5.1, 6.7, 4.6]], ['crocEye', [-5.1, 6.7, 4.6]], ['crocLid', [5.1, 6.7, 4.6], 0, null, 0.35], ['crocLid', [-5.1, 6.7, 4.6], 0, null, -0.46]], k: 0.112, x: 0.05, y: 0.02, z: 0.4, rx: 0.12 }, { wear: [['fanpalm', [0, 0, 0]]], k: 0.17, x: -1.5, y: -0.40, z: 0.3, ry: 0.4 }, { wear: [['hibiscus', [0, 0, 0]]], k: 0.30, x: 1.55, y: -0.44, z: 1.0, ry: Math.PI }], 5.7, 3.8, 1440, 960],
  next0: [[{ n: 'slabNextPurple' }, { wear: [['dune', [0, 0, 0]]], k: 0.15, y: -0.36, z: 0.5, rx: 0.12 }, { wear: [['gum1', [0, 0, 0]]], k: 0.235, x: 0.62, y: -0.14, z: 0.9, ry: 0.3 }, { wear: [['rock1', [0, 0, 0]]], k: 0.42, x: -0.95, y: -0.16, z: 1.1 }, { wear: [['spinifex', [0, 0, 0]]], k: 0.42, x: -0.2, y: -0.18, z: 1.2 }], 5.7, 3.8, 1440, 960],
  ...Object.fromEntries(['loading', 'paused', 'stick', 'button', 'say0', 'say1', 'say2', 'say3', 'say4', 'say5', 'say6'].map((k) => { const l = SIGNS[k], two = l.length > 1, w = Math.max(...l.map((t) => lineOf(t).w)) + 0.8, h = two ? 2.7 : 1.6, z = two ? 200 : 360; return [k, [l.map((t, i) => say(t, { y: two ? 0.42 - 1.16 * i : -0.33 })), w, h, Math.round(w * z), Math.round(h * z)]]; })),
  clay: [[{ wall: '#f3ae68' }], 16, 9, 2560, 1440], tick: [[{ n: 'tick' }], 2.4, 2.4, 480, 480], bars: [[{ n: 'bars' }], 1.4, 1.4, 400, 400], squares: [[{ n: 'squares' }], 1.4, 1.4, 400, 400],
  onward: [[{ n: 'slabGreen' }, { n: 'onward', x: -0.08 }], 5.7, 3.8, 1440, 960],
  pillred: [[{ n: 'pillRed' }], 4.2, 1.44, 840, 288], pillgreen: [[{ n: 'pillGreen' }], 4.2, 1.44, 840, 288], pillgrey: [[{ n: 'pillGrey' }], 4.2, 1.44, 840, 288],
  tileon: [[{ n: 'tileOn' }], 4.5, 4.1, 720, 656],
  tilebare: [TILE, 4.1, 3.6, 656, 576],
  swap: [[{ n: 'slabPurple', y: 0 }, { n: 'swapping', y: -0.95, z: 0.1, k: 0.72 }, { n: 'bigWheel', x: -1.15, y: 0.42, k: 0.72, rx: -0.2, rz: -0.22 }, { wear: [['babyHead', [0, -0.5, 0]], ['babyJaw', [0, -0.30, -0.14], 0, undefined, -0.34]], x: 1.12, y: 0.30, z: 0.9, k: 1.42, ry: 0.34, rx: 0.06 }], 5.7, 3.8, 1440, 960],
  garage: [[{ n: 'slabPurple' }, { n: 'shed', z: 0.25, y: 0.02 }], 5.7, 3.8, 960, 640],
  home: [[{ n: 'house', ry: -0.25, y: -0.05 }], 2.9, 2.9, 920, 920],
};
// everything in the garage, six by four, in the order they stand in src/cars.js: [how big, how high, turned how far]
const PARK = { ute: [0.60, -0.74, 2.35], wagon: [0.56, -0.86, 2.35], taxi: [0.64, -0.66, 2.35], limo: [0.50, -0.56, 2.25], bus: [0.52, -0.80, 2.35], bike: [0.92, -0.80, 2.2], tractor: [0.60, -0.76, 2.35], dumper: [0.54, -0.84, 2.35], digger: [0.52, -0.92, 2.3], hover: [0.62, -0.72, 2.35], ship: [0.62, -0.66, 2.25], cow: [0.80, -1.02, 2.3], unicorn: [0.70, -1.12, 2.3], camel: [0.68, -1.06, 2.3], dino: [0.40, -1.10, 2.3], van: [0.64, -0.82, 2.35], fire: [0.50, -0.80, 2.35], ambo: [0.58, -0.84, 2.35], racer: [0.56, -0.42, 2.3], monster: [0.52, -0.90, 2.35], dodgem: [0.62, -1.06, 2.35], quad: [0.82, -0.86, 2.3], bull: [0.80, -1.02, 2.3], police: [0.64, -0.70, 2.35], crane: [0.50, -1.10, 2.35], plane: [0.212, -0.50, 2.3], boat: [0.54, -0.62, 2.35] };
const only = process.argv.slice(2), parked = !only.length || only.includes('cars'), presents = !only.length || only.includes('toys'), digits = !only.length || only.includes('digits'), sheet = !only.length || only.includes('shelf'), turning = !only.length || only.includes('spin');
if (turning) { const files = [], N = 10; for (let i = 0; i < N; i++) { const f = `img/spin-${i}.png`; writeFileSync(f, Buffer.from((await p.evaluate((a) => window.shoot(...a), [[{ n: 'coin', ry: i / N * Math.PI, rx: 0.12 }], 1.36, 1.36, 800, 800])).split(',')[1], 'base64')); files.push(f); } // half a turn of a coin, for the loading screen: both its faces are the same
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\no=Image.new('RGBA',(${N}*200,200))\nfor i,f in enumerate(sys.argv[1:]): o.paste(Image.open(f).convert('RGBA').resize((200,200),Image.LANCZOS),(i*200,0))\no.save('img/spin.webp',quality=86,method=6)`, ...files]); files.forEach((f) => rmSync(f)); }
if (sheet) { const files = []; for (let i = 0; i < cells.length; i++) { const f = `img/shelf-${i}.png`; writeFileSync(f, Buffer.from((await p.evaluate((a) => window.shoot(...a), [cells[i], 4.1, 3.6, 656, 576])).split(',')[1], 'base64')); files.push(f); }
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\no=Image.new('RGBA',(6*328,4*288))\nfor i,f in enumerate(sys.argv[1:]): o.paste(Image.open(f).convert('RGBA').resize((328,288),Image.LANCZOS),(i%6*328,i//6*288))\no.save('img/shelf.webp',quality=86,method=6)`, ...files]); files.forEach((f) => rmSync(f)); }
if (parked) { const files = []; for (let i = 0; i < CARS.length; i++) { const { id } = CARS[i], [k, y, ry] = PARK[id], f = `img/car-${i}.png`; writeFileSync(f, Buffer.from((await p.evaluate(async ([c, ...a]) => { await window.fetchCar(c); return window.shoot(...a); }, [id, [{ car: id, k, y, ry, z: 1.2, rx: 0.2 }], 4.1, 3.6, 984, 864])).split(',')[1], 'base64')); files.push(f); }
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\no=Image.new('RGBA',(7*380,4*334))\nfor i,f in enumerate(sys.argv[1:]): o.paste(Image.open(f).convert('RGBA').resize((380,334),Image.LANCZOS),(i%7*380,i//7*334))\no.save('img/cars.webp',quality=88,method=6)`, ...files]); files.forEach((f) => rmSync(f)); }
if (presents) { const files = []; for (let i = 0; i < gifts.length; i++) { const f = `img/toy-${i}.png`; writeFileSync(f, Buffer.from((await p.evaluate((a) => window.shoot(...a), [gifts[i], 4.1, 3.6, 984, 864])).split(',')[1], 'base64')); files.push(f); }
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\no=Image.new('RGBA',(7*492,2*432))\nfor i,f in enumerate(sys.argv[1:]): o.paste(Image.open(f).convert('RGBA').resize((492,432),Image.LANCZOS),(i%7*492,i//7*432))\no.save('img/toys.webp',quality=88,method=6)`, ...files]); files.forEach((f) => rmSync(f)); }
if (digits) { const files = [], ten = lineOf('0123456789'); for (let i = 0; i < 10; i++) { const f = `img/digit-${i}.png`, t = String(i); writeFileSync(f, Buffer.from((await p.evaluate((a) => window.shoot(...a), [[{ text: t, line: { w: 0.76, x: [0.38 - ((ten.x[i + 1] ?? ten.w) - ten.x[i]) / 2] }, y: -0.35 }], 1.2, 1.2, 480, 480])).split(',')[1], 'base64')); files.push(f); }
  execFileSync('python3', ['-c', `import sys\nfrom PIL import Image\no=Image.new('RGBA',(10*240,240))\nfor i,f in enumerate(sys.argv[1:]): o.paste(Image.open(f).convert('RGBA').resize((240,240),Image.LANCZOS),(i*240,0))\no.save('img/digits.webp',quality=90,method=6)`, ...files]); files.forEach((f) => rmSync(f)); }
for (const k in pics) { if (only.length && !only.includes(k)) continue;
  const d = await p.evaluate((a) => window.shoot(...a), pics[k]); const f = `img/${k}.png`; writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', `from PIL import Image; i=Image.open('${f}'); i.resize((i.width//2,i.height//2),Image.LANCZOS).save('img/${k}.webp',quality=${k === 'clay' ? 60 : 88},method=6)`]); rmSync(f);
}
await b.close(); rmSync(BUNDLE);
