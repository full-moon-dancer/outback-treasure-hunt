// Renders the button pictures into img/. Run: node tools/icons.mjs
import { createRequire } from 'module';
import { build } from 'esbuild';
import { writeFileSync, rmSync, readFileSync } from 'fs';
import { execFileSync } from 'child_process';
const { chromium } = createRequire('/')('playwright');
await build({ entryPoints: ['tools/icons.js'], bundle: true, outfile: 'tools/icons.bundle.js', format: 'iife' });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message));
await p.route('http://localhost/**', (r) => { const f = new URL(r.request().url()).pathname.slice(1); r.fulfill({ body: readFileSync(f === 'tools/icons.js' ? 'tools/icons.bundle.js' : f), contentType: f.endsWith('html') ? 'text/html' : f.endsWith('js') ? 'text/javascript' : 'application/octet-stream' }); });
await p.goto('http://localhost/tools/icons.html'); await p.waitForFunction(() => window.shoot);
const pics = {
  drive: [[{ n: 'slabTeal' }, { n: 'bigWheel', y: 0.42, k: 1.02, rx: -0.25, rz: -0.22 }], 5.7, 3.8, 1440, 960],
  collect: [[{ n: 'slabRed' }, { n: 'coin', x: -0.52, y: 0.62, z: 0.35, k: 1.25, ry: 0.3, rz: 0.12 }, { n: 'bigHand', x: 0.98, y: 0.3, z: 0.4, k: 0.98, rz: 0.42 }], 5.7, 3.8, 1440, 960],
  coin: [[{ n: 'coin', ry: 0.38, rx: 0.1 }], 1.36, 1.36, 640, 640],
  padteal: [[{ n: 'padTeal' }], 4.2, 3, 1400, 1000],
  padred: [[{ n: 'padRed' }], 4.2, 3, 1400, 1000],
  padstick: [[{ n: 'padStick' }], 0.76, 0.76, 360, 360],
  padbutton: [[{ n: 'padButton' }], 0.76, 0.76, 360, 360],
  pads: [[{ n: 'padTeal' }, { n: 'padStick', x: -0.86, y: 0.32, z: 0.72 }, { n: 'padButton', x: 0.86, y: 0.32, z: 0.66 }], 4.2, 3, 700, 500],
  both: [[{ n: 'slabPurple' }, { n: 'bigWheel', x: -0.95, y: 0.45, k: 0.82, rx: -0.2, rz: -0.22 }, { n: 'coin', x: 1.0, y: 0.45, z: 0.35, k: 1.2, ry: -0.3, rz: -0.1 }], 5.7, 3.8, 1440, 960],
  again: [[{ n: 'slabTeal' }, { n: 'again', y: 0.35, k: 0.98 }], 5.7, 3.8, 1440, 960],
  hand: [[{ n: 'bigHand', rz: 0.5 }], 2.2, 2.2, 480, 480],
  flower1: [[{ n: 'flowerPink', ry: 0.25, rx: 0.15 }], 1.7, 1.7, 480, 480],
  flower2: [[{ n: 'flowerPurple', ry: -0.3, rx: 0.1, rz: 0.4 }], 1.7, 1.7, 480, 480],
  flower3: [[{ n: 'flowerBlue', ry: 0.1, rx: -0.2, rz: 0.2 }], 1.7, 1.7, 480, 480],
  home: [[{ n: 'house', ry: -0.25, y: -0.05 }], 2.9, 2.9, 920, 920],
};
for (const k in pics) {
  const d = await p.evaluate((a) => window.shoot(...a), pics[k]); const f = `img/${k}.png`; writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', `from PIL import Image; i=Image.open('${f}'); i.resize((i.width//2,i.height//2),Image.LANCZOS).save('img/${k}.webp',quality=88,method=6)`]); rmSync(f);
}
await b.close();
