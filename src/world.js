// The desert: a winding dirt road that loops back on itself without you noticing. (The giant garden is in garden.js, and borrows its road from here.)
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, glue, MURK } from './clay.js';
import { SHADOWS, LIGHT, TRIM } from './baked.js';
import { BEND3, fork, gap } from './hills.js';

export const LOOP = 480, CHUNK = 60, ROAD = 4.7;
// Places along the loop that must stay clear of trees and rocks
export const RIVER = 450, RIVER_HALF = 8, DINO = 205, SHOP = 275, CHEST = 160, HELLO = 62; // HELLO: the big welcome sign over the road
const reserved = (s, o) => { s = ((s % LOOP) + LOOP) % LOOP; return Math.abs(s - RIVER) < 17 || (Math.abs(s - HELLO) < 5 && Math.abs(o) < 17) || (Math.abs(s - DINO) < 17 && Math.abs(o) < 24) || (Math.abs(s - SHOP) < 14 && o > 2 && o < 15) || (Math.abs(s - CHEST) < 14 && Math.abs(o) < 9); };
const W = Math.PI * 2 / LOOP;
// each place has its own bends: two waves, [how wide, how many in a loop, where they start]
const BENDS = [[[15, 1, 0], [6, 3, 1]], [[9, 2, 0.6], [4.5, 3, 2.4]], [[12, 2, 0.5236], [4, 5, 0.5236]], BEND3]; let [P, N] = BENDS[0];
export const bends = (place) => { [P, N] = BENDS[place]; };
export const roadX = (s) => P[0] * Math.sin(P[1] * W * s + P[2]) + N[0] * Math.sin(N[1] * W * s + N[2]) + (fork.m ? fork.m * gap(s + fork.shift) : 0); // (on the farm the road splits in two: this is the one they're on)
export const roadSlope = (s) => P[0] * P[1] * W * Math.cos(P[1] * W * s + P[2]) + N[0] * N[1] * W * Math.cos(N[1] * W * s + N[2]) + (fork.m ? fork.m * (gap(s + fork.shift + 0.5) - gap(s + fork.shift - 0.5)) : 0);

export const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const wobble = (s, k) => 0.22 * Math.sin(W * 17 * s + k) + 0.14 * Math.sin(W * 41 * s + k * 2.3) + 0.075 * Math.sin(W * 97 * s + k * 5.1);
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const SAND = hex('#ff9d5c'), DIRT = hex('#c45f40'), RUT = hex('#ad4f36'), LIP = hex('#db7a50'), DESERT = [SAND, DIRT, RUT, LIP];

// The road is a slab of red clay rolled out on the orange, with a fat rounded edge and two ruts pressed into it.
// columns across it: [offset, height, slope, colour, wobbles with the edge?, is it a rut?]
export const roadCols = ([SAND, DIRT, RUT, LIP]) => [[-ROAD - 0.16, 0, 0.15, SAND, 1], [-ROAD - 0.03, 0.02, 1.1, SAND, 1], [-ROAD, 0.05, 1.5, LIP, 1], [-ROAD + 0.14, 0.13, 0.55, LIP, 1], [-ROAD + 0.36, 0.15, -0.1, DIRT, 1], [-ROAD + 0.68, 0.07, -0.32, DIRT, 1], [-ROAD + 1.15, 0, -0.04, DIRT, 1],
  [-1.62, 0.02, 0.1, DIRT], [-1.42, 0.02, -0.55, DIRT, 0, 0.3], [-1.28, 0, -0.2, RUT, 0, 1], [-0.68, 0, 0.2, RUT, 0, 1], [-0.54, 0.02, 0.55, DIRT, 0, 0.3], [-0.34, 0.02, -0.1, DIRT], [0.34, 0.02, 0.1, DIRT], [0.54, 0.02, -0.55, DIRT, 0, 0.3], [0.68, 0, -0.2, RUT, 0, 1], [1.28, 0, 0.2, RUT, 0, 1], [1.42, 0.02, 0.55, DIRT, 0, 0.3], [1.62, 0.02, -0.1, DIRT],
  [ROAD - 1.15, 0, 0.04, DIRT, 2], [ROAD - 0.68, 0.07, 0.32, DIRT, 2], [ROAD - 0.36, 0.15, 0.1, DIRT, 2], [ROAD - 0.14, 0.13, -0.55, LIP, 2], [ROAD, 0.05, -1.5, LIP, 2], [ROAD + 0.03, 0.02, -1.1, SAND, 2], [ROAD + 0.16, 0, -0.15, SAND, 2]];
export function groundChunk(k, rows, colours = DESERT, wet = true, wide = [75, 52, 32, 14]) { // wet: with a river across it. wide: where the ground is joined up, out to the sides
  const SAND = colours[0], cols = [...wide.map((w) => [-w, 0, 0, SAND]), ...roadCols(colours), ...wide.slice().reverse().map((w) => [w, 0, 0, SAND])];
  const n = (rows + 1) * cols.length, pos = new Float32Array(n * 3), nrm = new Int8Array(n * 4), col = new Uint8Array(n * 4), idx = [];
  let v = 0;
  for (let r = 0; r <= rows; r++) for (let c = 0; c < cols.length; c++, v++) {
    const s = k * CHUNK + r / rows * CHUNK, [o, y0, slope0, color, e, rut = 0] = cols[c], flat = !wet ? 1 : Math.min(1, Math.max(0, (Math.abs(((s % LOOP) + LOOP) % LOOP - RIVER) - 9.6) / 3)), y = y0 * flat, slope = slope0 * flat; // level with the ground beside the river
    pos.set([roadX(s) + o + (e ? wobble(s, e) : 0), y, -r / rows * CHUNK], v * 3);
    const l = Math.hypot(slope, 1); nrm.set([-slope / l * 127, 127 / l, 0, 127 - 32 * rut], v * 4);
    col.set([color[0], color[1], color[2], 255], v * 4);
    if (r < rows && c < cols.length - 1) { const a = v, b = v + cols.length; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  return { n, pos, nrm, col, idx: new Uint16Array(idx) };
}

// How high the clay is under the tyres: the road's fat edge, and the pads and scales beside it. Each stretch of ground is pressed into a grid of heights, so the wheels can ride over it all instead of sinking in
export function bumps() {
  const GRID = 0.25, HALF = 46, WIDE = HALF * 2 + 1, ROWS = LOOP / GRID, h = new Uint8Array(WIDE * ROWS), cell = (j, i) => (i < -HALF || i > HALF ? 0 : h[(((j % ROWS) + ROWS) % ROWS) * WIDE + i + HALF]);
  return {
    press(geo, k) {
      const P = geo.attributes.position.array, I = geo.index.array;
      for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ya = P[a + 1], yb = P[b + 1], yc = P[c + 1]; if (Math.max(ya, yb, yc) < 0.012) continue; // flat
        const ax = P[a], bx = P[b], cx = P[c], az = -P[a + 2], bz = -P[b + 2], cz = -P[c + 2], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
        for (let j = Math.ceil(Math.min(az, bz, cz) / GRID); j <= Math.max(az, bz, cz) / GRID; j++) { const z = j * GRID, mid = roadX(k * CHUNK + z);
          for (let i = Math.max(-HALF, Math.ceil((Math.min(ax, bx, cx) - mid) / GRID)); i <= Math.min(HALF, (Math.max(ax, bx, cx) - mid) / GRID); i++) { const x = mid + i * GRID, u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (u < -0.001 || v < -0.001 || u + v > 1.001) continue;
            const y = Math.round((u * ya + v * yb + (1 - u - v) * yc) * 500), n = (((j + k * CHUNK / GRID) % ROWS) + ROWS) % ROWS * WIDE + i + HALF; if (y > h[n]) h[n] = Math.min(255, y); } } }
    },
    at(s, o) { const y = s / GRID, x = o / GRID, j = Math.floor(y), i = Math.floor(x), v = y - j, u = x - i; return ((cell(j, i) * (1 - u) + cell(j, i + 1) * u) * (1 - v) + (cell(j + 1, i) * (1 - u) + cell(j + 1, i + 1) * u) * v) / 500; },
  };
}

// The river runs right across the road: two clay banks with water between them
const riverMid = (o) => RIVER + 6 * Math.sin(o * 0.03) * Math.min(1, Math.abs(o) / 14), riverWide = (o) => RIVER_HALF + 1.4 * Math.sin(o * 0.06 + 1) * Math.min(1, Math.abs(o) / 10);
function river(water) {
  const half = [230, 185, 145, 115, 92, 75, 60, 52, 45, 39, 34, 29, 25, 21, 18, 15, 12.5, 10, 8, 6, ROAD + 0.01, ROAD, 3, 1.5], os = [...half.map((o) => -o), 0, ...half.slice().reverse()];
  const WET = hex('#c98350'), MUD = hex('#9c4a30'), BLUE = hex('#3f9fd8'), DEEP = hex('#2f86c6');
  const mid = riverMid, wide = riverWide;
  const pos = [], nrm = [], col = [], idx = [], put = (s, o, y, slope, c) => { const e = Math.abs(o) < ROAD + 0.1 && Math.abs(o) > ROAD - 0.1; pos.push(roadX(s) + o + (e ? wobble(s, o < 0 ? 1 : 2) : 0), y, -(s - 420)); const l = Math.hypot(1, slope); nrm.push(0, 127 / l, slope / l * 127, 127); col.push(...c, 255); };
  const strip = (rows) => { const base = pos.length / 3; rows.forEach((row, r) => os.forEach((o, i) => { row(o); if (r && i) { const b = base + r * os.length + i, a = b - os.length; const up = pos[(b) * 3 + 2] < pos[a * 3 + 2]; idx.push(...(up ? [a - 1, a, b - 1, a, b, b - 1] : [a - 1, b - 1, a, a, b - 1, b])); } })); };
  const onRoad = (o) => Math.abs(o) <= ROAD;
  if (water) strip([-1, -0.6, 0, 0.6, 1].map((k) => (o) => put(mid(o) + k * (wide(o) - 0.1), o, 0.075, 0, Math.abs(k) === 1 ? BLUE : DEEP)));
  else for (const g of [-1, 1]) strip([[3.6, -0.03, 0], [2.2, 0.1, -0.1], [1.1, 0.2, 0], [0.3, 0.13, 0.35], [-0.5, -0.06, 0.3]].map(([d, y, slope], r) => (o) => put(mid(o) + g * (wide(o) + d), o, y < 0 ? y : y * (onRoad(o) ? 0.45 : 1), slope * g * (onRoad(o) ? 0.5 : 1), onRoad(o) ? (r > 2 ? MUD : DIRT) : (r > 2 ? WET : SAND))));
  return { n: pos.length / 3, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) };
}

// A sausage of clay rolled under the hand and laid in the water, half sunk. at(k) says where its middle is and fat(k) how thick it is, for k from 0 to 1
export function roll(at, fat, M, N, color, dark) {
  const n = (M + 1) * N, m = { n, pos: new Float32Array(n * 3), nrm: new Int8Array(n * 4), col: new Uint8Array(n * 4), idx: new Uint16Array(M * (N - 1) * 6) }, c0 = hex(color), c1 = hex(dark);
  const point = (i, j) => { const k = Math.min(1, Math.max(0, i / M)), p = at(k), q = at(Math.min(1, k + 0.01)), o = at(Math.max(0, k - 0.01)), tx = q[0] - o[0], tz = q[1] - o[1], l = Math.hypot(tx, tz) || 1, a = -0.25 + j / (N - 1) * (Math.PI + 0.5), r = fat(k, a); return [p[0] - tz / l * Math.cos(a) * r, Math.sin(a) * r * 0.82, p[1] + tx / l * Math.cos(a) * r]; };
  for (let i = 0, v = 0, t = 0; i <= M; i++) for (let j = 0; j < N; j++, v++) {
    const p = point(i, j), a = point(Math.max(0, i - 0.3), j), b = point(Math.min(M, i + 0.3), j), c = point(i, j - 0.3), d = point(i, j + 0.3), u = b.map((w, k) => w - a[k]), w = d.map((e, k) => e - c[k]);
    let g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...g) || 1; g = g.map((e) => e / l); if (g[1] < 0 && j > 0 && j < N - 1) g = g.map((e) => -e);
    const low = Math.min(1, Math.max(0, 1.15 - p[1] / (fat(0.5, 1.5) * 0.6))); m.pos.set(p, v * 3); m.nrm.set([g[0] * 127, g[1] * 127, g[2] * 127, 127 - low * 45], v * 4); m.col.set([...c0.map((e, k) => e + (c1[k] - e) * low), 255 - low * 105], v * 4);
    if (i && j) { m.idx.set([v - N - 1, v - 1, v - N, v - N, v - 1, v], t); t += 6; }
  }
  return m;
}
// Waves: fat rolls of pale blue clay in rows across the river, each with a darker one tucked in behind it, and one long lumpy roll along each bank
export function riverFoam(open = 0) { // open: how wide a gap to leave in the middle, for when the road is a river too
  const R = rng(77), items = [];
  for (let row = 0; row < 4; row++) for (let o = -64 + R() * 5; o < 64; o += 6.4 + R() * 3.6) {
    const mid = riverMid(o) + ((row - 1.5) / 1.9 + (R() - 0.5) * 0.12) * (riverWide(o) - 0.6), L = 1.5 + R() * 1.5, odd = R() * 9, turn = (R() - 0.5) * 0.22, r = 0.2 + R() * 0.1, near = Math.abs(o) < 36, bend = (k) => 0.30 * Math.sin((k * 2 - 1) * 2.4 + odd);
    for (const back of [0, 1]) { const l = L * (back ? 0.78 : 1), side = back ? -0.30 - r * 0.5 : 0; items.push({ m: roll((k) => [-Math.cos(k * Math.PI) * l + side * 0.7, bend(0.5 - 0.5 * Math.cos(k * Math.PI)) + side], (k, a) => r * (back ? 1.05 : 1) * Math.sqrt(Math.sin(k * Math.PI)) * (1 - 0.25 * Math.cos(k * Math.PI) ** 2) * (1 + 0.13 * Math.sin(k * 9 + odd) + 0.08 * Math.sin(k * 17 + a * 2 + odd)) + 0.004, near ? 11 : 7, near ? 6 : 5, back ? '#4fa3d8' : '#a3d3ea', '#2f7fbd'), x: roadX(mid) + o, y: 0.075, z: -(mid - 420), r: turn }); }
  }
  if (open) { for (let i = items.length; i--;) if (Math.abs(items[i].x - roadX(420 - items[i].z)) < open + 2.2) items.splice(i, 1); for (const g of [-1, 1]) for (const sd of [-1, 1]) items.push({ m: roll((k) => { const o = sd * (open + k * (66 - open)), s = riverMid(o) + g * (riverWide(o) + 0.04 + 0.07 * Math.sin(o * 1.7 + g)); return [roadX(s) + o, -(s - 420)]; }, (k, a) => { const o = sd * (open + k * (66 - open)); return 0.27 * (1 + 0.16 * Math.sin(o * 2.1 + g) + 0.12 * Math.sin(o * 3.3 + g * 2 + a)) * Math.min(1, (66.3 - Math.abs(o)) / 6, k * 14 + 0.05); }, 80, 5, '#9fd0e8', '#4a92c4'), y: 0.045 }); }
  else for (const g of [-1, 1]) items.push({ m: roll((k) => { const o = -66 + k * 132, s = riverMid(o) + g * (riverWide(o) + 0.04 + 0.07 * Math.sin(o * 1.7 + g)); return [roadX(s) + o, -(s - 420)]; }, (k, a) => { const o = -66 + k * 132; return 0.25 * (1 + 0.16 * Math.sin(o * 2.1 + g) + 0.12 * Math.sin(o * 3.3 + g * 2 + a) + 0.06 * Math.sin(o * 0.7)) * Math.min(1, (66.3 - Math.abs(o)) / 6); }, 180, 5, '#9fd0e8', '#4a92c4'), y: 0.045 });
  return glue(items);
}

// the road's fat edge carries on over the river banks as a roll of its own
function roadEnds() {
  const out = []; for (const side of [-1, 1]) for (const bank of [-1, 1]) { const from = RIVER_HALF + 0.35, to = 15, m = roll((k) => { const s = RIVER + bank * mixOf(from, to, k); return [roadX(s) + side * (ROAD - 0.3) + wobble(s, side < 0 ? 1 : 2), -(s - 420)]; }, (k) => 0.36 * Math.min(1, k * 7 + 0.35, (1 - k) * 2.2 + 0.1) * (1 + 0.07 * Math.sin(k * 11 + side + bank)), 18, 7, '#cd6847', '#c86244'); for (let i = 3; i < m.nrm.length; i += 4) { m.nrm[i] = 127; m.col[i] = 255; } out.push({ m, y: -0.13 }); }
  return out;
}
const mixOf = (a, b, k) => a + (b - a) * k;

// a flat pad of clay pressed onto the ground, with a soft rolled edge
export function pad(seed, color, tall, edge = color, plain = false) { // plain: the same outline in far fewer triangles, for further off
  const R = rng(seed * 7919 + 13), a = [2, 3, 5].map((n) => [n, R() * 6.283, 0.13 / Math.sqrt(n) * (0.6 + 0.8 * R())]), K = plain ? 9 : 18, rows = plain ? [[1, 0.2, 0.5]] : [[1, -0.02, 1.4], [0.975, 0.7, 0.8], [0.90, 1, 0.08]], pos = [], nrm = [], col = [], idx = [];
  rows.forEach(([r, y, tilt], j) => { for (let i = 0; i <= K; i++) { const t = i / K * Math.PI * 2, q = r * a.reduce((s, [n, p, k]) => s + k * Math.sin(n * t + p), 1), l = Math.hypot(1, tilt); pos.push(Math.cos(t) * q, y * tall, Math.sin(t) * q * 0.8); nrm.push(Math.cos(t) * tilt / l * 127, 127 / l, Math.sin(t) * tilt / l * 127, 127); col.push(...(j < 2 ? edge : color), j ? 255 : 190); if (j && i < K) { const b = j * (K + 1) + i, o = b - K - 1; idx.push(o, b, o + 1, o + 1, b, b + 1); } } });
  const c = pos.length / 3, last = (rows.length - 1) * (K + 1); pos.push(0, tall * 0.92, 0); nrm.push(0, 127, 0, 127); col.push(...color, 255); for (let i = 0; i < K; i++) idx.push(last + i, c, last + i + 1);
  return { n: c + 1, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) };
}

export function patches(list, tiles, SIZE = SHADOWS, cut = 1) { // soft shadows for everything standing in one stretch of land. cut: in how many pieces each way, where the land isn't flat
  if (cut > 1) return quilt(list, tiles, SIZE, cut); const n = list.length, p = new Float32Array(n * 12), u = new Float32Array(n * 8), ix = new Uint16Array(n * 6);
  list.forEach(({ name, x, z, s }, i) => {
    const h = SIZE[name] * s, k = tiles.indexOf(name), u0 = (k % 4) / 4, v0 = 1 - (k >> 2) / 4;
    const [a0, b0, a1, b1] = TRIM[name]; [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].forEach(([a, b], j) => { p.set([x + a * h, 0.02, z + b * h], (i * 4 + j) * 3); u.set([u0 + (a + 1) / 8, v0 - (b + 1) / 8], (i * 4 + j) * 2); });
    ix.set([0, 2, 1, 0, 3, 2].map((q) => q + i * 4), i * 6);
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere(); return g;
}

function quilt(list, tiles, SIZE, cut) {
  const p = [], u = [], ix = []; for (const { name, x, z, s } of list) { const h = SIZE[name] * s, k = tiles.indexOf(name), o = p.length / 3, [a0, b0, a1, b1] = TRIM[name], c = h * (a1 - a0) > 7 ? cut : h > 4 ? 2 : 1; for (let j = 0; j <= c; j++) for (let i = 0; i <= c; i++) { const a = a0 + i / c * (a1 - a0), b = b0 + j / c * (b1 - b0); p.push(x + a * h, 0.02, z + b * h); u.push((k % 4) / 4 + (a + 1) / 8, 1 - (k >> 2) / 4 - (b + 1) / 8); if (i < c && j < c) { const q = o + j * (c + 1) + i, r = q + c + 1; ix.push(q, r, q + 1, q + 1, r, r + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(u), 2)); g.setIndex(p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(ix), 1) : new THREE.BufferAttribute(new Uint16Array(ix), 1)); g.computeBoundingSphere(); return g;
}

export function farGround(color, mat) { // flat ground all the way to the horizon
  const N = 40, pos = [], nr = [], cl = [], ix = [], rings = [30, 50, 70, 90, 110, 130, 155, 190, 240, 320];
  rings.forEach((r, j) => { for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; pos.push(Math.sin(a) * r, -0.3, -Math.cos(a) * r); nr.push(0, 127, 0, 127); cl.push(...color, 255); if (j < rings.length - 1 && i < N) { const p = j * (N + 1) + i, q = p + N + 1; ix.push(p, p + 1, q, q, p + 1, q + 1); } } });
  const m = new THREE.Mesh(geometry({ pos: new Float32Array(pos), nrm: new Int8Array(nr), col: new Uint8Array(cl), idx: new Uint16Array(ix) }), mat); m.frustumCulled = false; m.renderOrder = -8; return m;
}

export function buildWorld(scene, models, shadowMap) {
  const under = bumps(), mats = { ground: clay({ ground: true, lump: 0.5 }), floor: clay({ ground: true, tracks: true, lump: 0.5 }), dunes: clay({ round: true, lump: 0.55, freq: 0.085 }), stuff: clay({ lump: 0.5, freq: 0.24 }), back: clay({ backdrop: true, round: true, lump: 0.6, freq: 0.014, haze: 0.06 }), foam: clay({ foam: true, round: true, lump: 0.6, freq: 0.3 }), shade: shadowMaterial(shadowMap, 0.6) };
  mats.shade.depthTest = false; // shadows lie on top of the clay pads too
  mats.dunes.uniforms.uTint = mats.floor.uniforms.uTint = mats.ground.uniforms.uTint; // they get wet together
  const root = new THREE.Group(); scene.add(root);
  const water = clay({ water: true, lump: 0.5 }), blue = clay({ ground: true, lump: 0.4 }), tiles = Object.keys(SHADOWS), chunks = [], pools = []; let foam = null, flood = null; const POOL = hex('#3f97cc'), FOAM = hex('#7cc3e6');
  for (let k = 0; k < LOOP / CHUNK; k++) {
    const R = rng(1000 + k * 77), items = [], dark = [], pads = [], humps = [], wet = [], Q = rng(500 + k * 131);
    const put = (name, side, near, far, smin, smax, spin = 0.25) => {
      for (let tries = 0; tries < 12; tries++) {
        const d = R() * CHUNK, s = k * CHUNK + d, o = side * (near + (far - near) * Math.pow(R(), 1.4)), size = smin + (smax - smin) * R();
        const x = roadX(s) + o, z = -d, room = (name.startsWith('gum') ? 5.5 : 1.6) * size;
        if (reserved(s, o) || Math.abs(o) - Math.abs(roadSlope(s)) * 2 < near - 0.5 || items.some((i) => Math.hypot(i.x - x, i.z - z) < room + i.room)) continue;
        items.push({ n: name, x, z, s: size, r: (R() - 0.5) * spin * 2, tint: 0.94 + R() * 0.1, room: room * 0.6 });
        if (SHADOWS[name]) dark.push({ name, x, z, s: size });
        return;
      }
    };
    const side = () => (R() < 0.5 ? -1 : 1), pick = (a) => a[Math.floor(R() * a.length)];
    for (const sd of [-1, 1]) if (Q() < 0.75) { // low dunes, well back from the road
      const d = Q() * CHUNK, s = k * CHUNK + d, o = sd * (34 + Q() * 22), size = 0.8 + Q() * 0.6; if (Math.abs(((s % LOOP) + LOOP) % LOOP - RIVER) < 32) continue;
      const x = roadX(s) + o; items.push({ x, z: -d, room: 11 * size }); humps.push({ x, z: -d, s: size, r: (Q() - 0.5) * 0.9 }); dark.push({ name: 'dune', x, z: -d, s: size });
    }
    for (let i = 0; i < 13; i++) { // flat pads of clay in slightly different oranges
      const d = Q() * CHUNK, s = k * CHUNK + d, r = 1.6 + Q() * Q() * 5, sd = Q() < 0.5 ? -1 : 1, o = sd * (ROAD + 3.6 + r * 1.3 + Q() * 34); if (Math.abs(((s % LOOP) + LOOP) % LOOP - RIVER) < 14 + r * 1.3 || Math.abs(o) - Math.abs(roadSlope(s)) * r < ROAD + r * 1.3) continue;
      const tone = [[238, 124, 68], [255, 184, 122], [226, 112, 62], [255, 172, 104]][Math.floor(Q() * 4)]; pads.push({ m: pad(k * 20 + i, tone, 0.15 / r), x: roadX(s) + o, z: -d, s: r, r: Q() * 6 });
    }
    for (let i = 0; i < 5; i++) { // puddles, only there when it rains
      const d = (i + 0.2 + Q() * 0.6) * CHUNK / 5, s = k * CHUNK + d, r = 0.7 + Q() * 0.9, o = (Q() - 0.5) * 2 * (i % 2 ? 9 : 3.6); if (reserved(s, o)) continue;
      wet.push({ m: pad(k * 9 + i + 700, POOL, 0.06 / r, FOAM), x: roadX(s) + o, z: -d, s: r, r: Q() * 6, y: 0.012 }); pools.push({ s, o, r });
    }
    for (let i = 0; i < 6; i++) put(pick(['gum1', 'gum2', 'gum3']), i % 2 ? 1 : -1, 12, 52, 0.85, 1.2);
    for (let i = 0; i < 13; i++) put('spinifex', side(), 11, 34, 0.8, 1.45, 3);
    for (let i = 0; i < 4; i++) put(pick(['rock1', 'rock2']), i % 2 ? 1 : -1, 12.8, 28, 0.7, 1.7);
    put('mound', side(), 13, 26, 0.9, 1.3);
    for (let i = 0; i < 26; i++) { // little stones along the edge make it feel fast
      const d = R() * CHUNK, s = k * CHUNK + d, sd = side(), o = sd * (ROAD + 0.5 + R() * R() * 6.5), q = 0.12 + R() * 0.24, c = R() < 0.5 ? [205, 98, 62] : [240, 188, 138]; if (Math.abs(s - RIVER) < 13) continue;
      items.push({ n: 'crumb', c, x: roadX(s) + o, y: q * 0.25, z: -d, s: q, r: R() * 6, room: 0 });
    }
    const g = new THREE.Group();
    const detail = ['', 'Far'].map((far) => { // everything twice: in full for nearby, and with fewer triangles for further away
      const h = new THREE.Group(), floor = new THREE.Mesh(geometry(glue([{ m: groundChunk(k, far ? 24 : 60) }, ...pads, ...(k === Math.floor(RIVER / CHUNK) ? roadEnds() : [])])), mats.floor); floor.renderOrder = -7; if (!far) under.press(floor.geometry, k);
      h.add(floor, new THREE.Mesh(geometry(glue(items.filter((i) => i.n).map(({ n, c, ...i }) => { const m = models[n + far]; return { ...i, m: c ? { ...m, col: m.col.map((v, j) => ((j & 3) === 3 ? v : c[j & 3])) } : m }; }))), mats.stuff)); if (humps.length) { const m = new THREE.Mesh(geometry(glue(humps.map((i) => ({ ...i, m: models['dune' + far] })))), mats.dunes); m.renderOrder = -1; h.add(m); } g.add(h); return h;
    });
    const sh = new THREE.Mesh(patches(dark, tiles), mats.shade); sh.renderOrder = -4; g.add(sh);
    if (k === Math.floor(RIVER / CHUNK)) { foam = new THREE.Mesh(geometry(riverFoam()), mats.foam); foam.frustumCulled = false; g.add(foam); }
    if (k === Math.floor(RIVER / CHUNK)) for (const wet of [false, true]) { const r = new THREE.Mesh(geometry(river(wet)), wet ? water : mats.ground); r.renderOrder = wet ? -5 : -6; g.add(r); if (wet) flood = r; }
    const pool = new THREE.Mesh(geometry(glue(wet)), blue); pool.renderOrder = -5; pool.visible = false; g.add(pool);
    root.add(g); chunks.push({ g, detail, pool });
  }

  // far away: sand to the horizon, round red hills, clay clouds
  const R = rng(5), far = [];
  [[-0.75, 1, 1.0], [-0.2, 2, 0.9], [0.3, 1, 1.25], [0.62, 2, 1.25], [1.25, 1, 0.9], [1.9, 2, 1.1], [2.5, 1, 1.05], [3.1, 2, 1], [3.7, 1, 1.1], [4.35, 2, 1.2], [4.95, 1, 0.8]]
    .forEach(([a, t, s]) => far.push({ m: models['hill' + t], x: Math.sin(a) * 265, z: -Math.cos(a) * 265, y: 5, s, r: -a }));
  const back = new THREE.Group(); for (const h of far) { const m = new THREE.Mesh(geometry(glue([h])), mats.back); m.renderOrder = -9; back.add(m); } // one by one, so the ones behind you cost nothing
  const puffs = [];
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + R() * 0.3 - 0.2, h = (i % 3 ? 30 : 48) + R() * 20; puffs.push({ m: models[i % 2 ? 'cloud1' : 'cloud2'], x: Math.sin(a) * 270, y: h, z: -Math.cos(a) * 270, s: 1.5 + R() * 1.0, r: -a }); }
  const clouds = new THREE.Mesh(geometry(glue(puffs)), clay({ backdrop: true, up: true, round: true, lump: 0.7, freq: 0.05, haze: 0.05, glow: 0.1 })); clouds.frustumCulled = false;
  const plain = farGround(SAND, mats.ground);
  let all = false, murky = false;
  // Paint from the back to the front: sky, hills, far sand, near sand, then everything else.
  // The TV's chip can smooth edges before a frame is finished, and anything not yet painted
  // behind an edge then shows through as a flickering dashed line. (Painting the back last would be faster,
  // and looks the same on a computer, but it brings that line back on the TV.)
  clouds.renderOrder = -9;
  root.add(back, clouds, plain);

  return {
    root, ground: mats.ground, clouds: clouds.material, pools, under, chunks, cross: { water: flood, foam },
    foggy(on) { murky = on; back.visible = clouds.visible = !on; }, // nothing that far away can be seen
    rainy(on) { for (const c of chunks) c.pool.visible = all || on; },
    update(s, cam, time, looksBack = false, turned = false) { // looksBack: the start screen looks back down the road, so that's where the land has to reach. turned: driving back the other way
      const behind = looksBack ? 380 : 130, near = looksBack ? -240 : -CHUNK - 40, gone = looksBack ? -360 : -CHUNK - 18; // gone: right behind the camera
      // (more than 300 m ahead is out of sight behind the curve of the land)
      for (let k = 0; k < chunks.length; k++) { let d = turned ? s - (k + 1) * CHUNK : k * CHUNK - s; d -= Math.floor((d + behind) / LOOP) * LOOP; const c = chunks[k], far = d > 62 || d < near; c.g.position.z = turned ? d + CHUNK - s : -(s + d); c.g.visible = all || (murky ? d < MURK + 8 && d > gone : d < (cam.y > 14 ? 345 : 300) /* you can see further from up in a plane */ && d > gone); c.detail[0].visible = all || !far; c.detail[1].visible = all || far; }
      const fz = foam.parent.position.z - cam.z; foam.visible = all || (looksBack || turned ? fz > -62 && fz < 220 : fz > -220 && fz < 62); // too far away to see, or behind us
      back.position.set(cam.x * 0.85, 0, cam.z); plain.position.set(cam.x, 0, cam.z);
      clouds.position.copy(back.position); clouds.rotation.y = time * 0.002;
    },
    showAll(on) { all = on; if (on) back.visible = clouds.visible = true; for (const c of chunks) { c.pool.visible = on; } for (const c of chunks) c.g.traverse((m) => { m.frustumCulled = !on; }); },
  };
}
