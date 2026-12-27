// Turns the letters we need into "how far is the edge" maps, so they can be sculpted in clay. Run by tools/bake.mjs.
import { createRequire } from 'module';
import { readFileSync, writeFileSync } from 'fs';
const { chromium } = createRequire('/')('playwright');
export const WORDS = ['Drive', 'Build', 'Collect', 'Together', 'Again', 'Outback Treasure Hunt', 'Next stop:', 'the flower place!', 'We’re still making it.', '0123456789'];
const font = readFileSync('node_modules/@fontsource/chango/files/chango-latin-400-normal.woff2').toString('base64');
const b = await chromium.launch(), p = await b.newPage();
await p.setContent(`<style>@font-face{font-family:Chunky;src:url(data:font/woff2;base64,${font})}</style><p style="font-family:Chunky">x</p>`); await p.evaluate(() => document.fonts.load('100px Chunky'));
const out = await p.evaluate((words) => {
  const N = 90, Q = 4, F = N * Q, PAD = 0.16, c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), chars = {}, lines = {};
  const width = (t) => { g.font = `${F}px Chunky`; return g.measureText(t).width / F; };
  const edt = (f, w, h) => { // exact distances, one direction and then the other
    const line = (a) => { const n = a.length, v = new Int32Array(n), z = new Float64Array(n + 1), d = new Float64Array(n); let k = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < n; q++) { let s; do { s = ((a[q] + q * q) - (a[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + a[v[k]]; } return d; };
    for (let x = 0; x < w; x++) { const a = new Float64Array(h); for (let y = 0; y < h; y++) a[y] = f[y * w + x]; const d = line(a); for (let y = 0; y < h; y++) f[y * w + x] = d[y]; } for (let y = 0; y < h; y++) f.set(line(f.slice(y * w, y * w + w)), y * w); return f;
  };
  for (const t of words) {
    lines[t] = { w: width(t), x: [...t].map((ch, i) => width([...t].slice(0, i + 1).join('')) - width(ch)) };
    for (const ch of t) { if (ch === ' ' || chars[ch]) continue; const adv = width(ch), nx = Math.ceil((adv + PAD * 2) * N), ny = Math.ceil((1.05 + PAD * 2) * N), w = nx * Q, h = ny * Q; c.width = w; c.height = h; g.font = `${F}px Chunky`; g.filter = `blur(${F * 0.012}px)`; g.fillText(ch, PAD * F, (PAD + 0.8) * F); // a little blur rounds off the corners
      const a = g.getImageData(0, 0, w, h).data, inn = new Float64Array(w * h), far = new Float64Array(w * h); for (let i = 0; i < w * h; i++) { const on = a[i * 4 + 3] > 127; inn[i] = on ? 1e12 : 0; far[i] = on ? 0 : 1e12; } edt(inn, w, h); edt(far, w, h);
      const d = []; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const i = ((y * Q + 2) * w) + x * Q + 2; d.push(Math.round((Math.sqrt(far[i]) - Math.sqrt(inn[i])) / F * 1000)); }
      chars[ch] = { adv, nx, ny, x0: -PAD + 0.5 / N, y0: PAD + 0.25 - 0.5 / N + (1.05 - 0.8 - 0.25), top: PAD + 0.8 - 0.5 / N, N, d }; }
  }
  return { chars, lines };
}, WORDS);
writeFileSync('tools/.cache/glyphs.json', JSON.stringify(out)); await b.close(); console.log(Object.keys(out.chars).length, 'letters');
