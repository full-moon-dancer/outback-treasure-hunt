// The desert: a winding dirt road that loops back on itself without you noticing.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, glue, skyMesh } from './clay.js';
import { SHADOWS, LIGHT } from './baked.js';

export const LOOP = 480, CHUNK = 60, ROAD = 4.7;
// Places along the loop that must stay clear of trees and rocks
export const RIVER = 450, RIVER_HALF = 8, DINO = 205, SHOP = 275, CHEST = 160;
const reserved = (s, o) => { s = ((s % LOOP) + LOOP) % LOOP; return Math.abs(s - RIVER) < 17 || (Math.abs(s - DINO) < 17 && Math.abs(o) < 24) || (Math.abs(s - SHOP) < 14 && o > 2 && o < 15) || (Math.abs(s - CHEST) < 14 && Math.abs(o) < 9); };
const W = Math.PI * 2 / LOOP;
export const roadX = (s) => 15 * Math.sin(W * s) + 6 * Math.sin(3 * W * s + 1);
export const roadSlope = (s) => 15 * W * Math.cos(W * s) + 18 * W * Math.cos(3 * W * s + 1);

const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const wobble = (s, k) => 0.22 * Math.sin(W * 17 * s + k) + 0.14 * Math.sin(W * 41 * s + k * 2.3);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const SAND = hex('#ff9d5c'), DIRT = hex('#c45f40'), RUT = hex('#ad4f36'), LIP = hex('#db7a50');

function groundChunk(k, rows) {
  // columns across the road: [offset, height, slope, colour, wobbles with the edge?]
  const cols = [[-75, 0, 0, SAND], [-32, 0, 0, SAND], [-14, 0, 0, SAND], [-ROAD - 0.45, 0, 0, SAND, 1], [-ROAD - 0.2, 0.03, 0.3, SAND, 1], [-ROAD, 0.05, 0, SAND, 1], [-ROAD + 0.03, 0.05, 0, LIP, 1], [-ROAD + 0.22, 0.02, -0.35, DIRT, 1], [-ROAD + 0.5, 0, 0, DIRT, 1],
    [-1.55, 0, 0, DIRT], [-1.25, 0, -0.1, RUT], [-0.7, 0, 0.1, RUT], [-0.4, 0, 0, DIRT], [0.4, 0, 0, DIRT], [0.7, 0, -0.1, RUT], [1.25, 0, 0.1, RUT], [1.55, 0, 0, DIRT],
    [ROAD - 0.5, 0, 0, DIRT, 2], [ROAD - 0.22, 0.02, 0.35, DIRT, 2], [ROAD - 0.03, 0.05, 0, LIP, 2], [ROAD, 0.05, 0, SAND, 2], [ROAD + 0.2, 0.03, -0.3, SAND, 2], [ROAD + 0.45, 0, 0, SAND, 2], [14, 0, 0, SAND], [32, 0, 0, SAND], [75, 0, 0, SAND]];
  const n = (rows + 1) * cols.length, pos = new Float32Array(n * 3), nrm = new Int8Array(n * 4), col = new Uint8Array(n * 4), idx = [];
  let v = 0;
  for (let r = 0; r <= rows; r++) for (let c = 0; c < cols.length; c++, v++) {
    const s = k * CHUNK + r / rows * CHUNK, [o, y, slope, color, e] = cols[c];
    pos.set([roadX(s) + o + (e ? wobble(s, e) : 0), y, -r / rows * CHUNK], v * 3);
    const l = Math.hypot(slope, 1); nrm.set([-slope / l * 127, 127 / l, 0, 127], v * 4);
    col.set([color[0], color[1], color[2], 255], v * 4);
    if (r < rows && c < cols.length - 1) { const a = v, b = v + cols.length; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  }
  return { n, pos, nrm, col, idx: new Uint16Array(idx) };
}

// The river runs right across the road: two clay banks with water between them
function river(water) {
  const half = [230, 185, 145, 115, 92, 75, 60, 48, 38, 30, 24, 18, 14, 11, 8, 6, ROAD + 0.01, ROAD, 3, 1.5], os = [...half.map((o) => -o), 0, ...half.slice().reverse()];
  const WET = hex('#c98350'), MUD = hex('#9c4a30'), BLUE = hex('#3f9fd8'), DEEP = hex('#2f86c6');
  const mid = (o) => RIVER + 6 * Math.sin(o * 0.03) * Math.min(1, Math.abs(o) / 14), wide = (o) => RIVER_HALF + 1.4 * Math.sin(o * 0.06 + 1) * Math.min(1, Math.abs(o) / 10);
  const pos = [], nrm = [], col = [], idx = [], put = (s, o, y, slope, c) => { const e = Math.abs(o) < ROAD + 0.1 && Math.abs(o) > ROAD - 0.1; pos.push(roadX(s) + o + (e ? wobble(s, o < 0 ? 1 : 2) : 0), y, -(s - 420)); const l = Math.hypot(1, slope); nrm.push(0, 127 / l, slope / l * 127, 127); col.push(...c, 255); };
  const strip = (rows) => { const base = pos.length / 3; rows.forEach((row, r) => os.forEach((o, i) => { row(o); if (r && i) { const b = base + r * os.length + i, a = b - os.length; const up = pos[(b) * 3 + 2] < pos[a * 3 + 2]; idx.push(...(up ? [a - 1, a, b - 1, a, b, b - 1] : [a - 1, b - 1, a, a, b - 1, b])); } })); };
  const onRoad = (o) => Math.abs(o) <= ROAD;
  if (water) strip([-1, -0.6, 0, 0.6, 1].map((k) => (o) => put(mid(o) + k * (wide(o) - 0.1), o, 0.075, 0, Math.abs(k) === 1 ? BLUE : DEEP)));
  else for (const g of [-1, 1]) strip([[3.6, -0.03, 0], [2.2, 0.1, -0.1], [1.1, 0.2, 0], [0.3, 0.13, 0.35], [-0.5, -0.06, 0.3]].map(([d, y, slope], r) => (o) => put(mid(o) + g * (wide(o) + d), o, y < 0 ? y : y * (onRoad(o) ? 0.45 : 1), slope * g * (onRoad(o) ? 0.5 : 1), onRoad(o) ? (r > 2 ? MUD : DIRT) : (r > 2 ? WET : SAND))));
  return { n: pos.length / 3, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) };
}

// a flat pad of clay pressed onto the ground, with a soft rolled edge
function pad(seed, color, tall, edge = color) {
  const R = rng(seed * 7919 + 13), a = [2, 3, 5].map((n) => [n, R() * 6.283, 0.13 / Math.sqrt(n) * (0.6 + 0.8 * R())]), K = 18, rows = [[1, -0.02, 1.4], [0.975, 0.7, 0.8], [0.90, 1, 0.08]], pos = [], nrm = [], col = [], idx = [];
  rows.forEach(([r, y, tilt], j) => { for (let i = 0; i <= K; i++) { const t = i / K * Math.PI * 2, q = r * a.reduce((s, [n, p, k]) => s + k * Math.sin(n * t + p), 1), l = Math.hypot(1, tilt); pos.push(Math.cos(t) * q, y * tall, Math.sin(t) * q * 0.8); nrm.push(Math.cos(t) * tilt / l * 127, 127 / l, Math.sin(t) * tilt / l * 127, 127); col.push(...(j < 2 ? edge : color), j ? 255 : 190); if (j && i < K) { const b = j * (K + 1) + i, o = b - K - 1; idx.push(o, b, o + 1, o + 1, b, b + 1); } } });
  const c = pos.length / 3, last = (rows.length - 1) * (K + 1); pos.push(0, tall * 0.92, 0); nrm.push(0, 127, 0, 127); col.push(...color, 255); for (let i = 0; i < K; i++) idx.push(last + i, c, last + i + 1);
  return { n: c + 1, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) };
}

function patches(list, tiles) { // soft shadows for everything standing in one stretch of desert
  const n = list.length, p = new Float32Array(n * 12), u = new Float32Array(n * 8), ix = new Uint16Array(n * 6);
  list.forEach(({ name, x, z, s }, i) => {
    const h = SHADOWS[name] * s, k = tiles.indexOf(name), u0 = (k % 4) / 4, v0 = 1 - (k >> 2) / 4;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], j) => { p.set([x + a * h, 0.02, z + b * h], (i * 4 + j) * 3); u.set([u0 + (a + 1) / 8, v0 - (b + 1) / 8], (i * 4 + j) * 2); });
    ix.set([0, 2, 1, 0, 3, 2].map((q) => q + i * 4), i * 6);
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere(); return g;
}

export function buildWorld(scene, models, shadowMap) {
  const mats = { ground: clay({ ground: true, lump: 0.42 }), stuff: clay({ lump: 0.5, freq: 0.24 }), back: clay({ backdrop: true, lump: 0.5, freq: 0.011, haze: 0.3 }), shade: shadowMaterial(shadowMap, 0.6) };
  mats.shade.depthTest = false; // shadows lie on top of the clay pads too
  const water = clay({ water: true, lump: 0.5 }), blue = clay({ ground: true, lump: 0.4 }), tiles = Object.keys(SHADOWS), chunks = [], pools = [], POOL = hex('#3f97cc'), FOAM = hex('#7cc3e6');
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
      const h = new THREE.Group(), floor = new THREE.Mesh(geometry(glue([{ m: groundChunk(k, far ? 24 : 60) }, ...pads])), mats.ground); floor.renderOrder = -7;
      h.add(floor, new THREE.Mesh(geometry(glue(items.filter((i) => i.n).map(({ n, c, ...i }) => { const m = models[n + far]; return { ...i, m: c ? { ...m, col: m.col.map((v, j) => ((j & 3) === 3 ? v : c[j & 3])) } : m }; }))), mats.stuff)); if (humps.length) { const m = new THREE.Mesh(geometry(glue(humps.map((i) => ({ ...i, m: models['dune' + far] })))), mats.ground); m.renderOrder = -1; h.add(m); } g.add(h); return h;
    });
    const sh = new THREE.Mesh(patches(dark, tiles), mats.shade); sh.renderOrder = -4; g.add(sh);
    if (k === Math.floor(RIVER / CHUNK)) for (const wet of [false, true]) { const r = new THREE.Mesh(geometry(river(wet)), wet ? water : mats.ground); r.renderOrder = wet ? -5 : -6; g.add(r); }
    const pool = new THREE.Mesh(geometry(glue(wet)), blue); pool.renderOrder = -5; pool.visible = false; g.add(pool);
    scene.add(g); chunks.push({ g, detail, pool });
  }

  // far away: sand to the horizon, round red hills, clay clouds
  const R = rng(5), far = [];
  [[-0.75, 1, 1.0], [-0.2, 2, 0.9], [0.3, 1, 1.25], [0.62, 2, 1.25], [1.25, 1, 0.9], [1.9, 2, 1.1], [2.5, 1, 1.05], [3.1, 2, 1], [3.7, 1, 1.1], [4.35, 2, 1.2], [4.95, 1, 0.8]]
    .forEach(([a, t, s]) => far.push({ m: models['hill' + t], x: Math.sin(a) * 265, z: -Math.cos(a) * 265, y: -1, s, r: -a }));
  const back = new THREE.Mesh(geometry(glue(far)), mats.back); back.frustumCulled = false;
  const puffs = [];
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + R() * 0.3 - 0.2, h = 42 + R() * 34; puffs.push({ m: models[i % 2 ? 'cloud1' : 'cloud2'], x: Math.sin(a) * 270, y: h, z: -Math.cos(a) * 270, s: 1.5 + R() * 1.0, r: -a }); }
  const clouds = new THREE.Mesh(geometry(glue(puffs)), clay({ backdrop: true, lump: 0.6, freq: 0.09, haze: 0.12, glow: 0.1 })); clouds.frustumCulled = false;
  const N = 40, pos = [], nr = [], cl = [], ix = [], rings = [30, 70, 130, 200, 320];
  rings.forEach((r, j) => { for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; pos.push(Math.sin(a) * r, -0.14, -Math.cos(a) * r); nr.push(0, 127, 0, 127); cl.push(...SAND, 255); if (j < rings.length - 1 && i < N) { const p = j * (N + 1) + i, q = p + N + 1; ix.push(p, p + 1, q, q, p + 1, q + 1); } } });
  const plain = new THREE.Mesh(geometry({ pos: new Float32Array(pos), nrm: new Int8Array(nr), col: new Uint8Array(cl), idx: new Uint16Array(ix) }), mats.ground); plain.frustumCulled = false; plain.renderOrder = -8;
  const sky = skyMesh(); let all = false;
  // Paint from the back to the front: sky, hills, far sand, near sand, then everything else.
  // The TV's chip can smooth edges before a frame is finished, and anything not yet painted
  // behind an edge then shows through as a flickering dashed line.
  back.renderOrder = clouds.renderOrder = -9;
  scene.add(back, clouds, plain, sky);

  return {
    ground: mats.ground, clouds: clouds.material, pools,
    rainy(on) { for (const c of chunks) c.pool.visible = all || on; },
    update(s, cam, time) {
      for (let k = 0; k < chunks.length; k++) { let d = k * CHUNK - s; d -= Math.floor((d + 200) / LOOP) * LOOP; const c = chunks[k], far = d > 62 || d < -CHUNK - 40; c.g.position.z = -(s + d); c.detail[0].visible = all || !far; c.detail[1].visible = all || far; }
      back.position.set(cam.x * 0.85, 0, cam.z); plain.position.set(cam.x, 0, cam.z);
      clouds.position.copy(back.position); clouds.rotation.y = time * 0.002;
    },
    showAll(on) { all = on; for (const c of chunks) { c.pool.visible = on; } for (const c of chunks) c.g.traverse((m) => { m.frustumCulled = !on; }); },
  };
}
