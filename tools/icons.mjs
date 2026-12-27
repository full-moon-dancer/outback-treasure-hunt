// Renders the button pictures into img/. Needs a local web server on port 8123. Run: node tools/icons.mjs
import { createRequire } from 'module';
import { build } from 'esbuild';
import { writeFileSync, rmSync } from 'fs';
import { execFileSync } from 'child_process';
const { chromium } = createRequire('/')('playwright');
await build({ entryPoints: ['tools/icons.js'], bundle: true, outfile: 'tools/icons.bundle.js', format: 'iife' });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage(); p.on('pageerror', (e) => console.log(e.message));
await p.route('**/tools/icons.js', (r) => r.fulfill({ path: 'tools/icons.bundle.js' }));
await p.goto('http://localhost:8123/tools/icons.html'); await p.waitForFunction(() => window.shoot);
const pics = {
  drive: [[{ n: 'slabTeal' }, { n: 'bigWheel', y: 0.42, k: 1.02, rx: -0.25, rz: -0.22 }], 5.7, 3.8, 1440, 960],
  collect: [[{ n: 'slabRed' }, { n: 'coin', x: -0.52, y: 0.62, z: 0.35, k: 1.25, ry: 0.3, rz: 0.12 }, { n: 'bigHand', x: 0.98, y: 0.3, z: 0.4, k: 0.98, rz: 0.42 }], 5.7, 3.8, 1440, 960],
  coin: [[{ n: 'coin', ry: 0.38, rx: 0.1 }], 1.36, 1.36, 400, 400],
  home: [[{ n: 'house', ry: -0.25, y: -0.05 }], 2.9, 2.9, 400, 400],
};
for (const k in pics) {
  const d = await p.evaluate((a) => window.shoot(...a), pics[k]); const f = `img/${k}.png`; writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
  execFileSync('python3', ['-c', `from PIL import Image; i=Image.open('${f}'); i.resize((i.width//2,i.height//2),Image.LANCZOS).save('img/${k}.webp',quality=88,method=6)`]); rmSync(f);
}
await b.close();
