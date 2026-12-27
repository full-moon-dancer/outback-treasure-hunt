// Sculpts every model and writes models.bin + shadows.png. Run: npm run bake
// Name some models to redo only those: npm run bake -- ute gum1
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { Worker, isMainThread, parentPort } from 'worker_threads';
import { cpus } from 'os';
import { deflateSync } from 'zlib';
import { mesh, shade, thin, scene, sunAt } from './sdf.mjs';
import { MODELS, ICONS, SHADOWS, BIG_SHADOWS, bigShadowCasters, DINO_TURN, WHEELS, TRAY_SPOT, uteShadowCasters, C, BACKS } from './models.mjs';

const L = (() => { const v = [0.62, 0.72, 0.36], l = Math.hypot(...v); return v.map((x) => x / l); })();

// one job = one coloured part of one model
function makePart({ set, name, index }) {
  const def = (set === 'icons' ? ICONS : MODELS)[name], parts = def.parts(), p = parts[index];
  const f = scene([...parts.map((q) => q.shape), ...(def.near ? def.near() : [])], !!def.floor || def.sink === 0);
  const m = p.made ? p.made() : mesh(p.shape, p.res), n = m.P.length / 3;
  if (!p.made) m.C = new Float32Array(n * 3);
  if (!p.made) for (let i = 0; i < n; i++) m.C.set(typeof p.color === 'function' ? p.color(m.P[i * 3], m.P[i * 3 + 1], m.P[i * 3 + 2]) : p.color, i * 3);
  shade(m, f, L, { reach: p.reach || def.o?.reach || 1.4, start: p.start || 0.03, far: p.far || 9 });
  if (def.evenSun) m.sun.fill(1);
  if (p.made) return { P: [...m.P], N: [...m.N], C: [...m.C], ao: [...m.ao], sun: [...m.sun], I: [...m.I] };
  if (p.raw) return { P: [...m.P], N: [...m.N], C: [...m.C], ao: [...m.ao], sun: [...m.sun], I: [...m.I] }; // keep every triangle, for shapes that bend
  return thin(m, p.err, 0, p.care);
}
// one job = a quarter of one shadow tile
const T = 256;
function makeShadow({ name, from, to }) {
  const half = SHADOWS[name] || BIG_SHADOWS[name], f = scene(name === 'ute' ? uteShadowCasters() : bigShadowCasters[name] ? bigShadowCasters[name]() : MODELS[name].parts().map((p) => p.shape), false), img = new Uint8Array(T * (to - from));
  for (let j = from; j < to; j++) for (let i = 0; i < T; i++) {
    const u = (i + 0.5) / T * 2 - 1, v = (j + 0.5) / T * 2 - 1, x = u * half, z = v * half;
    let s = 1 - sunAt(f, x, 0.02, z, L, name === 'ute' ? 10 : 8, half * 2.2, 260);
    s = Math.max(s, 0.85 * Math.exp(-Math.max(0, f(x, 0.05, z)) * (name === 'ute' ? 5 : 6)));   // dark where it touches the ground
    img[(j - from) * T + i] = Math.round(255 * s * Math.min(1, (1 - Math.max(Math.abs(u), Math.abs(v))) * 8));
  }
  return img;
}
const cacheDir = 'tools/.cache/';
const assemble = (parts) => {
  const out = { P: [], N: [], C: [], ao: [], sun: [], I: [] };
  for (const t of parts) { const base = out.ao.length; for (const k of ['P', 'N', 'C', 'ao', 'sun']) for (const v of t[k]) out[k].push(v); for (const v of t.I) out.I.push(v + base); }
  return out;
};

export function pack(list) {
  const chunks = [], head = {}; let off = 0;
  const push = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - (b.length % 4)) % 4; chunks.push(b, Buffer.alloc(pad)); const o = off; off += b.length + pad; return o; };
  for (const [name, m] of list) {
    const n = m.ao.length; let s = 0; for (const v of m.P) s = Math.max(s, Math.abs(v));
    const p = new Int16Array(n * 4), nr = new Int8Array(n * 4), c = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) { p[i * 4 + k] = Math.round(m.P[i * 3 + k] / s * 32767); nr[i * 4 + k] = Math.round(m.N[i * 3 + k] * 127); c[i * 4 + k] = Math.round(Math.min(1, Math.max(0, m.C[i * 3 + k])) * 255); }
      nr[i * 4 + 3] = Math.round(m.sun[i] * 127); c[i * 4 + 3] = Math.round(m.ao[i] * 255);
    }
    head[name] = { n, t: m.I.length, s, p: push(p), r: push(nr), c: push(c), i: push(new Uint16Array(m.I)) };
    if (n > 65535) throw new Error(name + ' too big');
  }
  let j = JSON.stringify(head); while (j.length % 4) j += ' ';
  return Buffer.concat([Buffer.from(new Uint32Array([j.length]).buffer), Buffer.from(j), ...chunks]);
}

function png(w, h, gray) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const hd = Buffer.alloc(13); hd.writeUInt32BE(w); hd.writeUInt32BE(h, 4); hd[8] = 8;
  const raw = Buffer.alloc((w + 1) * h); for (let y = 0; y < h; y++) Buffer.from(gray.subarray(y * w, y * w + w)).copy(raw, y * (w + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', hd), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

if (!isMainThread) {
  parentPort.on('message', (job) => parentPort.postMessage({ job, res: job.kind === 'part' ? makePart(job) : makeShadow(job) }));
} else {
  const ask = process.argv.slice(2);
  mkdirSync(cacheDir, { recursive: true });
  const need = (file, name) => !ask.length || ask.includes(name) || !existsSync(cacheDir + file);
  const jobs = [], sets = { models: MODELS, icons: ICONS };
  for (const set in sets) for (const name in sets[set]) if (need(`${set}-${name}.json`, name)) sets[set][name].parts().forEach((p, index) => { const b = p.shape.b; jobs.push({ kind: 'part', set, name, index, cost: (b[3] - b[0]) * (b[4] - b[1]) * (b[5] - b[2]) / p.res ** 3 * (name === 'ute' ? 4 : 1) }); });
  for (const name in { ...SHADOWS, ...BIG_SHADOWS }) if (need(`shadow-${name}.bin`, name)) for (let q = 0; q < 4; q++) jobs.push({ kind: 'shadow', name, from: q * T / 4, to: (q + 1) * T / 4, index: q, cost: name === 'ute' ? 1e7 : 1e4 });
  jobs.sort((a, b) => b.cost - a.cost);
  const done = {};
  await Promise.all(Array.from({ length: Math.min(cpus().length, jobs.length) }, () => new Promise((ok, bad) => {
    const w = new Worker(new URL(import.meta.url)); w.on('error', bad);
    const next = () => { const j = jobs.shift(); if (!j) { w.terminate(); ok(); } else w.postMessage(j); };
    w.on('message', ({ job, res }) => { const k = job.kind === 'part' ? `${job.set}-${job.name}.json` : `shadow-${job.name}.bin`; (done[k] ||= [])[job.index] = res; next(); });
    next();
  })));
  for (const k in done) {
    if (k.startsWith('shadow')) writeFileSync(cacheDir + k, Buffer.concat(done[k].map((x) => Buffer.from(x))));
    else { const m = assemble(done[k]); writeFileSync(cacheDir + k, JSON.stringify(m)); console.log(k.slice(0, -5).padEnd(18), String(m.I.length / 3).padStart(6), 'triangles'); }
  }
  for (const set in sets) writeFileSync(set === 'icons' ? 'tools/icons.bin' : 'models.bin', pack(Object.keys(sets[set]).map((n) => [n, JSON.parse(readFileSync(`${cacheDir}${set}-${n}.json`))])));
  const W = T * 4, sheet = new Uint8Array(W * T * 2);
  Object.keys(SHADOWS).forEach((name, k) => { const t = readFileSync(`${cacheDir}shadow-${name}.bin`); for (let j = 0; j < T; j++) sheet.set(t.subarray(j * T, j * T + T), ((k >> 2) * T + j) * W + (k % 4) * T); });
  writeFileSync('shadows.png', png(W, T * 2, sheet));
  const big = Object.keys(BIG_SHADOWS), sheet2 = new Uint8Array(W * T);
  big.forEach((name, k) => { const t = readFileSync(`${cacheDir}shadow-${name}.bin`); for (let j = 0; j < T; j++) sheet2.set(t.subarray(j * T, j * T + T), j * W + k * T); });
  writeFileSync('shadows2.png', png(W, T, sheet2));
  writeFileSync('src/baked.js', `// written by tools/bake.mjs\nexport const LIGHT = ${JSON.stringify(L)};\nexport const WHEELS = ${JSON.stringify(WHEELS)};\nexport const TRAY_SPOT = ${JSON.stringify(TRAY_SPOT)};\nexport const SHADOWS = ${JSON.stringify(SHADOWS)};\nexport const BIG_SHADOWS = ${JSON.stringify(BIG_SHADOWS)};\nexport const DINO_TURN = ${JSON.stringify(DINO_TURN)};\nexport const BACKS = ${JSON.stringify(BACKS)};\nexport const CLAY = ${JSON.stringify(C)};\n`);
}
