// Sculpts every model and writes models.bin + shadows.png. Run: npm run bake
// Name some models to redo only those: npm run bake -- ute gum1
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { execFileSync } from 'child_process';
import { Worker, isMainThread, parentPort } from 'worker_threads';
import { cpus } from 'os';
import { deflateSync } from 'zlib';
import { mesh, shade, thin, scene, sunAt, quick } from './sdf.mjs';
import { MODELS, GARDEN, JUNGLE, FARM, ICONS, CLOSE, RIDES, SHADOWS, BIG_SHADOWS, bigShadowCasters, DINO_TURN, WHEELS, TRAY_SPOT, uteShadowCasters, C, BACKS } from './models.mjs';
import { GARDEN_SHADOWS } from './garden.mjs';
import { JUNGLE_SHADOWS } from './jungle.mjs';
import { FARM_SHADOWS } from './farm.mjs';

const L = (() => { const v = [0.62, 0.72, 0.36], l = Math.hypot(...v); return v.map((x) => x / l); })();

// Light and shade are worked out point by point, which leaves saw-toothed edges where a shadow falls between two points. Real clay glows a little,
// so its shadows are soft: share each point's shade with its neighbours a few times
function even(m, times) {
  const n = m.P.length / 3, sum = [new Float32Array(n), new Float32Array(n)], count = new Float32Array(n), I = m.I;
  for (let k = 0; k < times; k++) {
    sum[0].fill(0); sum[1].fill(0); count.fill(0);
    for (let t = 0; t < I.length; t += 3) for (let e = 0; e < 3; e++) { const a = I[t + e], b = I[t + (e + 1) % 3]; sum[0][a] += m.sun[b]; sum[0][b] += m.sun[a]; sum[1][a] += m.ao[b]; sum[1][b] += m.ao[a]; count[a]++; count[b]++; }
    for (let i = 0; i < n; i++) if (count[i]) { m.sun[i] = m.sun[i] * 0.4 + sum[0][i] / count[i] * 0.6; m.ao[i] = m.ao[i] * 0.6 + sum[1][i] / count[i] * 0.4; }
  }
}
const ROUGH = +(process.env.ROUGH || 1); // more than 1: a quick rough copy, just to have a look
const NEAR = {};
// one job = one coloured part of one model
function makePart({ set, name, index }) {
  const def = ({ icons: ICONS, models: MODELS, garden: GARDEN, jungle: JUNGLE, farm: FARM, close: CLOSE, rides: RIDES.models })[set][name], parts = def.parts(), p = parts[index];
  const f = scene([...parts.map((q) => q.shape), ...(def.near ? def.near() : [])], !!def.floor || def.sink === 0);
  const m = p.made ? p.made() : mesh(p.shape, p.res * ROUGH), n = m.P.length / 3;
  if (!p.made) m.C = new Float32Array(n * 3);
  if (!p.made) for (let i = 0; i < n; i++) m.C.set(typeof p.color === 'function' ? p.color(m.P[i * 3], m.P[i * 3 + 1], m.P[i * 3 + 2]) : p.color, i * 3);
  const near = set === 'rides' ? (NEAR[name] ||= quick(f, def.room || [-2, -0.2, -4, 2, 4.4, 4])) : f, sunny = def.light ? def.light.map((v) => v / Math.hypot(...def.light)) : L; shade(m, f, sunny, { near, reach: p.reach || def.o?.reach || 1.4, start: p.start || 0.03, far: p.far || 9 });
  if (def.evenSun) m.sun.fill(1);
  if (!p.made) even(m, set === 'icons' ? (p.raw ? 9 : 5) : 2);
  if (p.made) return { P: [...m.P], N: [...m.N], C: [...m.C], ao: [...m.ao], sun: [...m.sun], I: [...m.I] };
  if (p.raw) return { P: [...m.P], N: [...m.N], C: [...m.C], ao: [...m.ao], sun: [...m.sun], I: [...m.I] }; // keep every triangle, for shapes that bend
  return thin(m, p.err * ROUGH, 0, p.care);
}
// a wide, soft sun, so the shadow of something tall is crisp at its foot and blurry at its top
const WIDE = Array.from({ length: 10 }, (_, i) => { const a = i * 2.39996, r = 0.085 * Math.sqrt((i + 0.5) / 10), v = [L[0] + r * Math.cos(a), L[1] - r * Math.sin(a) * 0.5, L[2] + r * Math.sin(a)], l = Math.hypot(...v); return v.map((q) => q / l); });
// one job = a quarter of one shadow tile
const T = 256;
function makeShadow({ name, from, to }) {
  const half = SHADOWS[name] || BIG_SHADOWS[name] || GARDEN_SHADOWS[name] || JUNGLE_SHADOWS[name] || FARM_SHADOWS[name] || RIDES.shadows[name], f = scene(name === 'ute' ? uteShadowCasters() : RIDES.casters[name] ? RIDES.casters[name]() : bigShadowCasters[name] ? bigShadowCasters[name]() : (GARDEN[name] || JUNGLE[name] || FARM[name] || MODELS[name]).parts().map((p) => p.shape), false), img = new Uint8Array(T * (to - from));
  for (let j = from; j < to; j++) for (let i = 0; i < T; i++) {
    const u = (i + 0.5) / T * 2 - 1, v = (j + 0.5) / T * 2 - 1, x = u * half, z = v * half;
    let s = GARDEN_SHADOWS[name] || JUNGLE_SHADOWS[name] || (FARM_SHADOWS[name] && !SHADOWS[name]) ? 1 - WIDE.reduce((q, l) => q + sunAt(f, x, 0.02, z, l, 11, half * 2.2, 260), 0) / WIDE.length : 1 - sunAt(f, x, 0.02, z, L, name === 'ute' ? 8 : 5, half * 2.2, 260);
    s = Math.max(s, 0.9 * Math.exp(-Math.max(0, f(x, 0.05, z)) * (name === 'ute' ? 4 : name === 'dune' ? 1.6 : 3.4)));   // dark where it touches the ground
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

// Thinning out triangles leaves a few tiny ones inside-out. The TV skips those, which shows as pinholes, so give each one a front as well.
function patch(m) {
  const out = m.I.slice(), at = (v, k) => m.P[v * 3 + k];
  for (let t = 0; t < m.I.length; t += 3) {
    const [a, b, c] = [m.I[t], m.I[t + 1], m.I[t + 2]], u = [0, 1, 2].map((k) => at(b, k) - at(a, k)), v = [0, 1, 2].map((k) => at(c, k) - at(a, k)), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
    if ([a, b, c].some((q) => (n[0] * m.N[q * 3] + n[1] * m.N[q * 3 + 1] + n[2] * m.N[q * 3 + 2]) / l < 0.05)) out.push(a, c, b);
  }
  return { ...m, I: out };
}
export function pack(list, more) {
  list = list.map(([name, m]) => [name, patch(m)]);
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
  if (more) push(more); let j = JSON.stringify(head); while (j.length % 4) j += ' ';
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
  mkdirSync(cacheDir, { recursive: true }); if (!existsSync(cacheDir + 'glyphs.json')) execFileSync('node', ['tools/glyphs.mjs'], { stdio: 'inherit' });
  const need = (file, name) => !ask.length || ask.includes(name) || !existsSync(cacheDir + file);
  const jobs = [], sets = { models: MODELS, garden: GARDEN, jungle: JUNGLE, farm: FARM, icons: ICONS, close: CLOSE, rides: RIDES.models };
  for (const set in sets) for (const name in sets[set]) if (need(`${set}-${name}.json`, name)) sets[set][name].parts().forEach((p, index) => { const b = p.shape.b; jobs.push({ kind: 'part', set, name, index, cost: (b[3] - b[0]) * (b[4] - b[1]) * (b[5] - b[2]) / p.res ** 3 * (name === 'ute' ? 4 : 1) }); });
  for (const name in { ...SHADOWS, ...BIG_SHADOWS, ...GARDEN_SHADOWS, ...JUNGLE_SHADOWS, ...FARM_SHADOWS, ...RIDES.shadows }) if (need(`shadow-${name}.bin`, name)) for (let q = 0; q < 4; q++) jobs.push({ kind: 'shadow', name, from: q * T / 4, to: (q + 1) * T / 4, index: q, cost: name === 'ute' ? 1e7 : 1e4 });
  jobs.sort((a, b) => b.cost - a.cost);
  const done = {}, left = {}, fileOf = (job) => (job.kind === 'part' ? `${job.set}-${job.name}.json` : `shadow-${job.name}.bin`); for (const j of jobs) left[fileOf(j)] = (left[fileOf(j)] || 0) + 1;
  const store = (k) => { if (k.startsWith('shadow')) writeFileSync(cacheDir + k, Buffer.concat(done[k].map((x) => Buffer.from(x)))); else { const m = assemble(done[k]); writeFileSync(cacheDir + k, JSON.stringify(m)); console.log(k.slice(0, -5).padEnd(18), String(m.I.length / 3).padStart(6), 'triangles'); } delete done[k]; }; // kept as soon as it's finished, so stopping halfway loses nothing
  await Promise.all(Array.from({ length: Math.min(cpus().length, jobs.length) }, () => new Promise((ok, bad) => {
    const w = new Worker(new URL(import.meta.url)); w.on('error', bad);
    const next = () => { const j = jobs.shift(); if (!j) { w.terminate(); ok(); } else w.postMessage(j); };
    w.on('message', ({ job, res }) => { const k = fileOf(job); (done[k] ||= [])[job.index] = res; if (!--left[k]) store(k); next(); });
    next();
  })));
  for (const set in sets) if (set !== 'rides') writeFileSync({ icons: 'tools/icons.bin', models: 'models.bin', garden: 'garden.bin', jungle: 'jungle.bin', farm: 'farm.bin', close: 'people.bin' }[set], pack(Object.keys(sets[set]).map((n) => [n, JSON.parse(readFileSync(`${cacheDir}${set}-${n}.json`))])));
  mkdirSync('rides', { recursive: true }); for (const id in RIDES.files) writeFileSync(`rides/${id}.bin`, pack(RIDES.files[id].map((n) => [n, JSON.parse(readFileSync(`${cacheDir}rides-${n}.json`))]), readFileSync(`${cacheDir}shadow-${id}.bin`))); // one file for each, fetched when it's picked, with its shadow on the end
  const W = T * 4;
  // the ribs on the tray and the tyres give the ute's shadow a saw-toothed edge, so soften it
  const soften = (t, r = 2) => { for (let pass = 0; pass < 4; pass++) { const o = Uint8Array.from(t), step = pass % 2 ? T : 1; for (let y = r; y < T - r; y++) for (let x = r; x < T - r; x++) { let q = 0; for (let j = -r; j <= r; j++) q += o[y * T + x + j * step]; t[y * T + x] = Math.round(q / (2 * r + 1)); } } return t; };
  const TRIM = {}; // the part of each shadow's picture that has anything in it, from -1 to 1 each way: painting the empty rest of it costs just as much
  const trim = (name, t) => { let x0 = T, x1 = 0, y0 = T, y1 = 0; for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) if (t[y * T + x] > 2) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); } TRIM[name] = [x0 - 2, y0 - 2, x1 + 2, y1 + 2].map((v) => +(Math.min(T, Math.max(0, v)) / T * 2 - 1).toFixed(3)); };
  const small = (list, file) => { const rows = Math.max(4, Math.ceil(Object.keys(list).length / 4)), sheet = new Uint8Array(W * T * rows); Object.keys(list).forEach((name, k) => { let t = readFileSync(`${cacheDir}shadow-${name}.bin`); if (name === 'ute') t = soften(new Uint8Array(t)); trim(name, t); for (let j = 0; j < T; j++) sheet.set(t.subarray(j * T, j * T + T), ((k >> 2) * T + j) * W + (k % 4) * T); }); writeFileSync(file, png(W, T * rows, sheet)); };
  small(SHADOWS, 'shadows.png'); small(GARDEN_SHADOWS, 'shadows3.png'); small(JUNGLE_SHADOWS, 'shadows4.png'); small(FARM_SHADOWS, 'shadows5.png');
  const big = Object.keys(BIG_SHADOWS), sheet2 = new Uint8Array(W * T * 2); // four across, two down
  big.forEach((name, k) => { const t = readFileSync(`${cacheDir}shadow-${name}.bin`); for (let j = 0; j < T; j++) sheet2.set(t.subarray(j * T, j * T + T), ((k >> 2) * T + j) * W + (k % 4) * T); });
  writeFileSync('shadows2.png', png(W, T * 2, sheet2));
  writeFileSync('src/baked.js', `// written by tools/bake.mjs\nexport const LIGHT = ${JSON.stringify(L)};\nexport const WHEELS = ${JSON.stringify(WHEELS)};\nexport const TRAY_SPOT = ${JSON.stringify(TRAY_SPOT)};\nexport const SHADOWS = ${JSON.stringify(SHADOWS)};\nexport const BIG_SHADOWS = ${JSON.stringify(BIG_SHADOWS)};\nexport const GARDEN_SHADOWS = ${JSON.stringify(GARDEN_SHADOWS)};\nexport const JUNGLE_SHADOWS = ${JSON.stringify(JUNGLE_SHADOWS)};\nexport const FARM_SHADOWS = ${JSON.stringify(FARM_SHADOWS)};\nexport const TRIM = ${JSON.stringify(TRIM)};\nexport const DINO_TURN = ${JSON.stringify(DINO_TURN)};\nexport const BACKS = ${JSON.stringify(BACKS)};\nexport const CLAY = ${JSON.stringify(C)};\n`);
}
