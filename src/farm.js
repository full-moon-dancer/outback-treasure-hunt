// The sheep farm: green hills, wind turbines, wildflowers, and an awful lot of sheep. The road splits in two and joins up again (that part is hills.js). The land before
// the split and after it goes round and round, like the other places. The land in between only comes round once, and it's all sculpted with its hills already in it.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, glue, row, rows } from './clay.js';
import { FARM_SHADOWS as SHADOWS, TRIM } from './baked.js';
import { farm as seenFarm } from './seen.js';
import { LOOP, CHUNK, ROAD, CHEST, bends, rng, hex, wobble, roadCols, farGround, pad } from './world.js';
import { fork, gap, mid, hill, hillAt } from './hills.js';
import { handles, dye } from './garden.js';

const { sin, cos, abs, min, max, floor, ceil, PI, hypot } = Math, TAU = 2 * PI, mix = (a, b, t) => a + (b - a) * t;
// where things happen. lane: which road it's on, -1 left (the windy hills) or 1 right (the sheep). None: before the split
export const GATE = 44, SHED = 122, POST = 232, BIG = { at: 570, lane: 1 }, MOBS = [{ at: 412, lane: 1 }, { at: 846, lane: 1 }], RIDES = [{ at: 465, lane: -1 }, { at: 825, lane: -1 }], GUSTS = [{ at: 555, lane: -1 }, { at: 655, lane: 1 }];
export const COUNTERS = [{ at: 76 }, { at: 735, lane: -1 }, { at: 748, lane: 1 }]; // the hat stalls
export const ROOS = [{ at: 172 }, { at: 512, lane: -1 }, { at: 690, lane: -1 }, { at: 482, lane: 1 }, { at: 800, lane: 1 }, { at: 1042 }]; // where a kangaroo might come bounding across
export const WOMBATS = [{ at: 205 }, { at: 345, lane: -1 }, { at: 600, lane: -1 }, { at: 775, lane: -1 }, { at: 345, lane: 1 }, { at: 610, lane: 1 }, { at: 1076 }]; // and a wombat might come trundling
export const LAMBS = []; // places in the paddocks with room for two lambs to play. at: how far along. u: how far across. Filled in once everything else has been put somewhere
export const BOUNCE = 300, COW = 698, TRACTOR = { from: 886, to: 1030, off: 7.6 }; // sheep on hay bales, a cow in the sky, and somebody on a tractor
export const HOPS = [375, 645]; // hilltops where the wheels leave the ground
const TURF = hex('#83b84a'), ROADS = [TURF, hex('#b3835a'), hex('#9a6c48'), hex('#c99c6e')], TONES = ['#83b84a', '#9cc957', '#74a944', '#adcf62', '#8fbf4e'].map(hex), OUT = [112, 96, 80, 66, 54, 44, 35, 27, 20, 14, 8.5], EDGE = ROAD + 0.16, INNER = 7;
const PROFILE = roadCols(ROADS), across = (o) => { // how high the road's clay is, how it slopes, and its colour, this far from the middle of it
  if (o <= PROFILE[0][0] || o >= PROFILE[PROFILE.length - 1][0]) return [0, 0, TURF, 0]; let i = 1; while (PROFILE[i][0] < o) i++; const a = PROFILE[i - 1], b = PROFILE[i], t = (o - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], t), mix(a[2], b[2], t), a[3].map((v, j) => mix(v, b[3][j], t)), mix(a[5] || 0, b[5] || 0, t)]; };
const tone = (run, u) => { const v = 0.5 + 0.30 * sin(run * TAU / 480 * 9 + u * 0.055) + 0.26 * sin(run * TAU / 480 * 23 - u * 0.09 + 1) + 0.14 * sin(u * 0.21 + run * TAU / 480 * 5), k = max(0, min(3.999, v * 4)), i = floor(k); return TONES[i].map((c, j) => mix(c, TONES[i + 1][j], k - i)); };

// One 60 metre stretch of ground, with its hills. Before the split it's one road. After it, a left and a right half, which meet in the middle
function ground(base, split) {
  const ROWS = 40, pos = [], nrm = [], col = [], [near, far, dots] = [1, 2, 4].map((by) => Array.from({ length: ROWS / by }, () => []));
  for (const L of split ? [-1, 1] : [0]) {
    const cols = [...(L <= 0 ? OUT.map((o) => ({ out: -o })) : []), ...(L > 0 ? Array.from({ length: INNER }, (_, i) => ({ f: 1 - i / INNER })) : []), ...PROFILE.map((p) => ({ p })), ...(L < 0 ? Array.from({ length: INNER }, (_, i) => ({ f: (i + 1) / INNER })) : []), ...(L >= 0 ? OUT.slice().reverse().map((o) => ({ out: o })) : [])], C = cols.length, first = pos.length / 3;
    for (let r = 0; r <= ROWS; r++) { const run = base + r / ROWS * CHUNK, g = split ? gap(run) : 0, x0 = mid(run), x1 = mid(run + 0.5);
      for (const c of cols) { let u, y = 0, slope = 0, color = null, rut = 0;
        if (c.out) u = L * g + c.out; else if (c.p) { const [o0, , , , e] = c.p, o = o0 + (e ? wobble(run, e) : 0); u = L * g + o; [, y, slope, color, , rut = 0] = c.p; if (L && u * L < 0) { u = 0; [y, slope, color, rut] = across(-L * g); } } // the two roads run into each other in the middle
        else { const o = min(EDGE + c.f * max(0, g - EDGE), g); u = L * (g - o); if (g <= EDGE) [y, slope, color, rut] = across(-L * g); }
        const h = hill(run, u), x = x0 + u, du = (hill(run, u + 0.5) - h) * 2, dr = (hill(run + 0.5, x - x1) - h) * 2, sx = slope + du, l = hypot(sx, 1, dr); if (!color || color === TURF) color = tone(run, u);
        pos.push(x, h + y, -(run - base)); nrm.push(-sx / l * 127, 127 / l, dr / l * 127, 127 - 32 * rut); col.push(color[0], color[1], color[2], 255); } }
    const quads = (list, by) => { for (let r = ROWS - by; r >= 0; r -= by) for (let c = 0; c < C - 1; c++) { const a = first + r * C + c, b = a + by * C; list[ROWS / by - 1 - r / by].push(a, a + 1, b, b, a + 1, b + 1); } }; // the furthest first: see the painting order in world.js
    quads(near, 1); quads(far, 2); quads(dots, 4);
  }
  const g = geometry({ pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(near.flat()) }), rough = (list) => { const h = new THREE.BufferGeometry(); for (const k of ['position', 'nrm', 'col']) h.setAttribute(k, g.attributes[k]); h.setIndex(new THREE.BufferAttribute(new Uint16Array(list.flat()), 1)); h.boundingSphere = g.boundingSphere; return h; };
  return [g, rough(far), rough(dots)].map((q, i) => { const list = [near, far, dots][i], n = list.length, w = CHUNK / n, at = new Uint32Array(n + 1); list.forEach((l, j) => { at[j + 1] = at[j] + l.length; }); q.marks = { z0: Float32Array.from({ length: n }, (_, j) => -(n - j) * w), z1: Float32Array.from({ length: n }, (_, j) => -(n - j - 1) * w), at }; return q; }); // see row() in clay.js
}
const drape = ({ m, x, z, s = 1, r = 0, tint }, base) => { // something long or flat, laid along the ground so that every bit of it follows the hill
  const c = cos(r) * s, d = sin(r) * s, pos = new Float32Array(m.n * 3), nrm = m.nrm.slice(), c1 = cos(r), d1 = sin(r); for (let i = 0; i < m.n; i++) { const a = m.pos[i * 3], b = m.pos[i * 3 + 2], X = a * c + b * d + x, Z = b * c - a * d + z, run = base - Z; pos[i * 3] = X; pos[i * 3 + 1] = m.pos[i * 3 + 1] * s + hill(run, X - mid(run)); pos[i * 3 + 2] = Z; const nx = m.nrm[i * 4], nz = m.nrm[i * 4 + 2]; nrm[i * 4] = nx * c1 + nz * d1; nrm[i * 4 + 2] = nz * c1 - nx * d1; } return { m: { ...m, pos, nrm }, tint };
};
const TILES = Object.keys(SHADOWS), DOWN = ceil(TILES.length / 4); // the picture of all the shadows is four across
function shadows(list, base) { // soft shadows that lie over the hills
  const p = [], u = [], ix = []; for (const { name, x, z, s } of list) { const h = SHADOWS[name] * s, k = TILES.indexOf(name), [a0, b0, a1, b1] = TRIM[name], c = max(1, ceil(h * (a1 - a0) / 3.6)), e = max(1, ceil(h * (b1 - b0) / 3.6)), o = p.length / 3; for (let j = 0; j <= e; j++) for (let i = 0; i <= c; i++) { const a = a0 + i / c * (a1 - a0), b = b0 + j / e * (b1 - b0), X = x + a * h, Z = z + b * h, run = base - Z; p.push(X, 0.04 + hill(run, X - mid(run)), Z); u.push((k % 4 + (a + 1) / 2) / 4, 1 - (floor(k / 4) + (b + 1) / 2) / DOWN); if (i < c && j < e) { const q = o + j * (c + 1) + i, r = q + c + 1; ix.push(q, r, q + 1, q + 1, r, r + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(u), 2)); g.setIndex(new THREE.BufferAttribute(p.length / 3 > 65535 ? new Uint32Array(ix) : new Uint16Array(ix), 1)); g.computeBoundingSphere(); return g;
}

const off = (q, run, u) => u - (q.lane || 0) * gap(run); // how far from the middle of that road
export const taken = (run, u) => (abs(run - GATE) < 5 && abs(u) < 10.5) || COUNTERS.some((q) => { const o = off(q, run, u); return abs(run - q.at) < 14 && o > 2 && o < 15.5; }) || (abs(run - SHED) < 13 && abs(u) < 13) || (abs(run - POST) < 7 && abs(u) < 9) || MOBS.some((q) => abs(run - q.at) < 21 && abs(off(q, run, u)) < 15) || (abs(run - BIG.at) < 15 && abs(off(BIG, run, u)) < 18) || RIDES.some((q) => { const o = off(q, run, u); return abs(run - q.at) < 20 && o > -14 && o < 7.5; }) || (abs(run - (LOOP * 2 + CHEST)) < 15 && abs(u) < 11);
const DYED = { posy: ['posy', '#ff7fb8', '#ffd23f', '#fff4ea', '#a987ee', '#ff8f5a', '#6fb2f5'], spike: ['posy', '#8a6fe8', '#e85fa6', '#5a9df0', '#f7f0ff'] };

export function buildFarm(scene, models, shadowMap) {
  bends(3); const root = new THREE.Group(); scene.add(root); const land = { baked: true, snowy: true }, still = { ...land, stiff: true }, things = { lump: 0.5, freq: 0.24, ...land };
  const mats = { ground: clay({ ground: true, lump: 0.5, ...still }), floor: clay({ ground: true, tracks: true, lump: 0.5, ...still }), stuff: clay({ ...things, high: true }), stiff: clay({ ...things, stiff: true }), back: clay({ backdrop: true, round: true, lump: 0.6, freq: 0.03, haze: 0.14, ...still }), shade: shadowMaterial(shadowMap, 0.6, true), melt: [0, 1, 2, 3].map((i) => clay({ ...things, high: i < 3, stiff: i > 2, melt: [0, 1, 1] })) }; mats.dots = mats.stiff; /* nobody can see the furthest ones sway */
  mats.floor.uniforms.uTint = mats.ground.uniforms.uTint; const blue = clay({ ground: true, lump: 0.4, ...still }), chunks = [], pools = [], POOL = hex('#3f97cc'), FOAM = hex('#7cc3e6'), kinds = {}, rotors = [];
  const pick = (n, far) => models[n + far] || models[n + 'Far'] || models[n]; for (const n of ['posy', 'spike', 'sheep', 'graze', 'doze', 'cow', 'cowGraze', 'fence', 'bale', 'pine', 'homestead', 'turbine', 'gum1', 'gum2', 'gum3', 'rock1', 'snowman']) for (const far of ['', 'Far', 'Dot', ...(DYED[n] ? ['Low'] : [])]) { const d = DYED[n], m = pick(n, far); kinds[n + far] = d ? d.slice(1).map((c) => dye(m, d[0], c)) : [m]; }
  const RIGID = ['turbine', 'homestead', 'rock1', 'bale', 'fence'], CHUNKS = [...Array.from({ length: LOOP / CHUNK }, (_, k) => ({ k, base: k * CHUNK, split: false })), ...Array.from({ length: 14 }, (_, i) => ({ k: i % 8, base: 180 + i * CHUNK, split: true }))];
  for (const { k, base, split } of CHUNKS) {
    fork.on = split; const seed = base + (split ? 7000 : 0), R = rng(5100 + seed * 13), Q = rng(2300 + seed * 7), items = [], dark = [], wet = [], pads = [], plains = [], cold = [], roads = split ? [-1, 1] : [0], clear = (run, u) => { const g = split ? gap(run) : 0; return min(abs(u + g), abs(u - g)); };
    const busy = (run, u) => taken(run, u) || (!split && taken(run + LOOP * 2, u)), add = (n, run, u, s, r, room = 0, v = 0, more = {}) => { const x = mid(run) + u, z = -(run - base); items.push({ n, v, x, z, s, r, tint: 0.95 + R() * 0.08, room, away: clear(run, u) > 21, ...more }); if (SHADOWS[n]) dark.push({ name: n, x, z, s }); return items[items.length - 1]; };
    const spot = (from, to, room) => { // somewhere free, this far from either road
      for (let tries = 0; tries < 12; tries++) { const run = base + R() * CHUNK, L = roads[floor(R() * roads.length)], g = split ? gap(run) : 0, e = from + (to - from) * Math.pow(R(), 1.25), side = L ? (R() < 0.42 ? -L : L) : R() < 0.5 ? -1 : 1, u = L * g + side * e; if (clear(run, u) < from - 0.1 || busy(run, u)) continue; const x = mid(run) + u, z = -(run - base); if (items.some((i) => hypot(i.x - x, i.z - z) < room + i.room)) continue; return { run, u, e: clear(run, u) }; } return null; };
    // fences down both sides of every road, apart from where the roads run together
    for (const L of roads) for (const sd of [-1, 1]) for (let i = 0; i < 10; i++) { const run = base + (i + 0.5) * 6, at = (r) => mid(r) + L * (split ? gap(r) : 0) + sd * 12.3, u = at(run) - mid(run); if (clear(run, u) < 12 || busy(run, u)) continue; items.push({ n: 'fence', v: 0, x: at(run), z: -(run - base), s: 1, r: Math.atan2(1, (at(run + 3) - at(run - 3)) / 6), tint: 0.94 + R() * 0.10, room: 1.4, away: false, drape: true }); }
    // wind turbines, along the ridges and right beside the windy road
    const mills = split ? [...(base >= 300 && base < 840 ? [[-1, 27 + 6 * R(), 1.15]] : []), [k % 2 ? 1 : -1, 56 + 6 * R(), 1.5]] : [[k % 2 ? 1 : -1, 55 + 7 * R(), 1.5], ...(k % 3 === 1 ? [[k % 2 ? -1 : 1, 60, 1.35]] : [])];
    for (const [sd, e, s] of mills) { let run = base + 12 + R() * 36, u = sd * ((split ? gap(run) : 0) + e); if (busy(run, u)) continue; const yaw = -sd * 0.25 + (R() - 0.5) * 0.5, it = add('turbine', run, u, s, yaw, 5 * s); it.away = e > 40; rotors.push({ c: chunks.length, x: it.x, y: hill(run, u) + 15 * s, z: it.z, s, yaw, turn: R() * TAU, pace: 0.8 + R() * 0.4 }); }
    if (base === 600 && split) { add('homestead', 622, 2, 1.5, 0.4, 13); for (const [r, u] of [[606, -6], [602, 4], [640, 9], [643, -2]]) add('pine', r, u, 1.0 + 0.2 * R(), R() * 6, 2.4); } if (!split && k === 5) { add('homestead', base + 30, -33, 1.4, 0.5, 13); }
    // trees, in twos and threes, and rows of pines
    for (let i = 0; i < 5; i++) { const p = spot(16, 52, 3.4); if (p) add('gum' + (1 + floor(R() * 3)), p.run, p.u, 0.95 + R() * 0.45, (R() - 0.5) * 1.2, 2.4); }
    if (Q() < 0.7) { const p = spot(24, 46, 5); if (p) for (let i = -2; i <= 2; i++) { const run = p.run + i * 4.4, u = p.u + i * 1.1; if (run > base && run < base + CHUNK && clear(run, u) > 17 && !busy(run, u)) add('pine', run, u, 0.85 + R() * 0.3, R() * 6, 1.8); } }
    // the sheep: little mobs of them, all busy eating
    for (let i = 0; i < 4; i++) { const p = spot(15.5, 40, 3.2); if (!p) continue; const n = 3 + floor(R() * 4); for (let j = 0; j < n; j++) { const a = j * 2.4 + i, d = 1.5 + 0.9 * j ** 0.7, run = p.run + d * cos(a), u = p.u + d * sin(a); if (run < base + 0.5 || run > base + CHUNK - 0.5 || clear(run, u) < 14 || busy(run, u)) continue; add(['graze', 'sheep', 'graze', 'doze'][floor(R() * 4)], run, u, 0.95 + R() * 0.25, R() * TAU, 0.6); } }
    // and a few cows, who like a bit more room
    if (split ? k % 2 === 0 || k === 5 : k % 3 !== 2) { const p = spot(18, 34, 5); if (p) for (let j = 0, n = 2 + floor(Q() * 3); j < n; j++) { const a = j * 2.1 + Q(), d = j ? 3.4 + Q() : 0, run = p.run + d * cos(a), u = p.u + d * sin(a); if (run < base + 2 || run > base + CHUNK - 2 || clear(run, u) < 15.5 || busy(run, u)) continue; add(j % 2 ? 'cowGraze' : 'cow', run, u, 1.0 + Q() * 0.15, Q() * TAU, 1.8, 0, { away: true }); } }
    if (Q() < 0.6) { const p = spot(15.5, 30, 3); if (p) for (let j = 0; j < 3; j++) add('bale', p.run + j * 2.3, p.u + 0.5 * sin(j * 2), 1.0, 0.3 + j * 0.2, 1.1); }
    // wildflowers: drifts of one colour at a time, thick along both sides of the road, and out across the paddocks
    const drift = (n, v, run, u, count, wide, long, room) => { for (let j = 0; j < count; j++) { const r = run + (R() + R() - 1) * long, w = u + (R() + R() - 1) * wide, c = clear(r, w); if (r < base + 0.3 || r > base + CHUNK - 0.3 || c < 9.7 || abs(c - 12.3) < 0.75 || busy(r, w)) continue; add(n, r, w, 0.62 + R() * 0.5, R() * TAU, room, v, { away: c > 21 ? 2 : c > 14 ? 1 : 0 }); } };
    for (const L of roads) for (const sd of [-1, 1]) for (let i = 0; i < (split ? 3 : 4); i++) { const run = base + (i + 0.2 + 0.6 * R()) * CHUNK / (split ? 3 : 4), n = R() < 0.62 ? 'posy' : 'spike'; drift(n, floor(R() * kinds[n].length), run, L * (split ? gap(run) : 0) + sd * 10.6, 5, 1.0, 5.5, 0); }
    for (let i = 0; i < (split ? 9 : 7); i++) { const p = spot(16, 46, 1.4), n = R() < 0.7 ? 'posy' : 'spike'; if (p) drift(n, floor(R() * kinds[n].length), p.run, p.u, 8, 3.6, 3.6, 0); }
    for (let i = 0; i < 2; i++) { const p = spot(14.5, 34, 2); if (p) add('rock1', p.run, p.u, 1 + R(), R() * 6, 1); }
    for (const L of roads) for (let i = 0; i < 12; i++) { const run = base + R() * CHUNK, u = L * (split ? gap(run) : 0) + (R() < 0.5 ? -1 : 1) * (ROAD + 0.5 + R() * R() * 4), q = 0.13 + R() * 0.2; if (clear(run, u) < ROAD + 0.4) continue; items.push({ n: 'crumb', c: [[222, 204, 176], [178, 158, 134], [240, 228, 206]][floor(R() * 3)], x: mid(run) + u, y: q * 0.25, z: -(run - base), s: q, r: R() * 6, room: 0 }); }
    if (split ? k % 3 === 1 : k % 4 === 1) { const p = spot(10.2, 11.0, 1.2) || spot(14, 17, 1.2); if (p) { const x = mid(p.run) + p.u, L = split ? Math.sign(p.u) || 1 : 0, o = p.u - L * (split ? gap(p.run) : 0); cold.push({ m: models.snowman, x, y: hill(p.run, p.u), z: -(p.run - base), s: 1.05, r: -Math.sign(o) * 0.5 }); items.push({ x, z: -(p.run - base), room: 2 }); } } // only there when it snows
    for (let i = 0; i < 16; i++) { const run = base + Q() * CHUNK, r = 1.8 + Q() * Q() * 5, L = roads[floor(Q() * roads.length)], u = L * (split ? gap(run) : 0) + (Q() < 0.5 ? -1 : 1) * (11 + r + Q() * 38); if (clear(run, u) < 10 + r || run - base < r || base + CHUNK - run < r) continue; const tint = TONES[floor(Q() * 5)], lay = { x: mid(run) + u, z: -(run - base), s: r, r: Q() * 6 }; [pads, plains].forEach((l, j) => l.push(drape({ ...lay, m: pad(seed + i + 40, tint, 0.14 / r, tint, !!j) }, base))); } // flat pads of clay in slightly different greens
    for (const L of roads) for (let i = 0; i < 4; i++) { const run = base + (i + 0.2 + Q() * 0.6) * CHUNK / 4, r = 0.7 + Q() * 0.8, o = (Q() - 0.5) * 6.8, u = L * (split ? gap(run) : 0) + o; if (busy(run, u) || (split && gap(run) < 9)) continue; wet.push(drape({ m: pad(seed + i + 900 + L * 9, POOL, 0.06 / r, FOAM), x: mid(run) + u, z: -(run - base), s: r, r: Q() * 6 }, base)); } // puddles, only there when it rains

    { const T = rng(900 + seed * 3); for (let tries = 0, found = 0; tries < 90 && found < 2; tries++) { const run = base + 5 + T() * (CHUNK - 10), L = roads[floor(T() * roads.length)], u = L * (split ? gap(run) : 0) + (L ? (T() < 0.25 ? -L : L) : T() < 0.5 ? -1 : 1) * (15.6 + T() * 3.4), x = mid(run) + u, z = -(run - base), out = Math.sign(u - L * (split ? gap(run) : 0)); // the lambs' playground: nothing in the way of the twins, or of their mum
      if (clear(run, u) < 15.4 || busy(run, u) || items.some((i) => i.n !== 'crumb' && i.n !== 'fence' && (hypot(i.x - x, i.z - z) < 2.9 + i.room || hypot(i.x - x - out * 3.3, i.z - z + 0.4) < 1.6 + i.room))) continue; found++; for (const at of split ? [run] : [run, run + LOOP * 2]) if (split || (at > 25 && at < 205) || (at > 1045 && at < 1100)) LAMBS.push({ at, u, split }); } }

    const g = new THREE.Group(), floors = ground(base, split).map((q) => { const m = new THREE.Mesh(q, mats.floor); m.renderOrder = -7; return m; }), beds = pads.length ? [pads, plains].map((l) => rows(glue(l))) : null, up = ({ x, z, y = 0 }) => y + hill(base - z, x - mid(base - z)) - 0.03;
    const made = ({ n, c, v, away, room, drape: laid, ...i }, far) => { const m = c ? { ...pick(n, far && 'Far'), col: pick(n, far && 'Far').col.map((w, j) => ((j & 3) === 3 ? w : c[j & 3])) } : kinds[n + (far || (!away ? '' : DYED[n] && away < 2 ? 'Low' : 'Far'))][v]; return laid ? { ...drape({ ...i, m }, base), key: i.z, foot: 1e6 } : { ...i, m, y: up(i), foot: RIGID.includes(n) ? 1e6 : up(i) - (i.y || 0) + 0.03 }; }; /* a foot far up in the sky: the wind can't move it */
    const detail = ['', 'Far', 'Dot'].map((far, i) => { const h = new THREE.Group(); h.add(floors[i]); h.children[0].renderOrder = -7; if (beds) { const m = new THREE.Mesh(beds[i ? 1 : 0], mats.floor); m.renderOrder = -6.8; h.add(m); } g.add(h); return h; });
    const left = (q) => q.x < mid(base - q.z), halves = (split ? [0, 1, 2, 3] : [0, 1]).map((j) => { const list = items.filter((q) => q.n && (-q.z >= CHUNK / 2) === !!(j & 1) && (!split || left(q) === j < 2)); return ['', 'Far', 'Dot'].map((far) => { const m = new THREE.Mesh(row(list.filter((q, i) => far !== 'Dot' || (q.n !== 'crumb' && !(DYED[q.n] && i % 2))).map((q) => made(far === 'Dot' && DYED[q.n] ? { ...q, s: q.s * 1.3 } : q, far))), mats.stuff); g.add(m); return m; }); }); // where there are two roads, each has its own
    const sh = new THREE.Mesh(shadows(dark, base), mats.shade); sh.renderOrder = -4; g.add(sh); const pool = new THREE.Mesh(geometry(glue(wet)), blue); pool.renderOrder = -5; pool.visible = false; g.add(pool);
    const snow = cold.length ? new THREE.Mesh(geometry(glue(cold)), mats.stiff) : null; if (snow) { snow.visible = false; g.add(snow); } root.add(g); chunks.push({ g, detail, halves, pool, snow, run: split ? base : undefined, base });
  }
  bends(0); fork.on = false;

  // the turbines' blades, which really go round
  const spin = [['rotor', 6], ['rotorFar', 14], ['rotorDot', 26]].map(([n, count]) => { const m = new THREE.InstancedMesh(geometry(models[n]), clay({ lump: 0.5, freq: 0.24, baked: true, stiff: true }), count); m.frustumCulled = false; root.add(m); return m; }), m4 = new THREE.Matrix4(), turnY = new THREE.Matrix4(), turnZ = new THREE.Matrix4(), size = new THREE.Vector3();

  // far away: more hills, in a patchwork of paddocks, and white clouds
  const R = rng(27), back = new THREE.Group(); for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + R() * 0.2 - 0.2, s = 1.55 + R() * 0.5, m = new THREE.Mesh(geometry(models[i % 2 ? 'down1' : 'down2']), mats.back); m.position.set(sin(a) * 268, -6, -cos(a) * 268); m.rotation.y = -a; m.scale.setScalar(s); m.renderOrder = -9; back.add(m); }
  const puffs = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + R() * 0.3, h = (i % 3 ? 40 : 62) + R() * 22; puffs.push({ m: models[i % 2 ? 'cloud1' : 'cloud2'], x: sin(a) * 285, y: h, z: -cos(a) * 285, s: 1.4 + R() * 1.1, r: -a }); }
  const clouds = new THREE.Mesh(geometry(glue(puffs)), clay({ backdrop: true, up: true, round: true, lump: 0.7, freq: 0.05, haze: 0.05, glow: 0.16, stiff: true })); clouds.frustumCulled = false; clouds.renderOrder = -8.9;
  const plain = farGround(TURF, mats.ground); root.add(back, clouds, plain);

  const under = { at(s, o) { // how high the road's clay is under a tyre
    let L = 0, g = 0, run = s; if (fork.on) { run = s + fork.shift; g = gap(run); const u = fork.m * g + o; L = u < 0 ? -1 : 1; o = u - L * g; if (g < EDGE && o * L < -g) o = -L * g; } const a = abs(o); if (a > EDGE + 0.5) return 0; return across(a > 3.4 ? o - wobble(run, o < 0 ? 1 : 2) : o)[0]; } };
  const where = (c, s, turned, d) => { // how far ahead this stretch starts
    if (!fork.on) return c.run === undefined ? d : 999; const run = s + fork.shift, to = (b) => (turned ? run - b - CHUNK : b - run); if (c.run !== undefined) return to(c.run); for (const j of [-1, 0, 2, 3]) { const b = c.base + j * LOOP; if (b >= 180 && b < 1020) continue; const e = to(b); if (e > -150 && e < 345) return e; } return 999; };
  const base = handles({ root, under, mats, chunks, pools, back, clouds, plain, at: where, snug: true, aside: (c, j) => c.run !== undefined && j < 2 !== fork.m < 0 && gap(c.run + (j & 1 ? 45 : 15)) > 9, bands: [21, 23, 54, 57], height: (cam) => cam.y - hillAt(cam.x, cam.z), seen: seenFarm, lod: [318, -70, -330] }); let last = 0, rate = 0.7, snowing = false, every = false;
  return { ...base, ground: mats.ground, windy(v) { rate = 0.7 + 2.1 * v; }, snowy(on) { snowing = on; for (const c of chunks) if (c.snow) c.snow.visible = every || on; },
    update(s, cam, time, looksBack, turned) {
      base.update(s, cam, time, looksBack, turned); const n = [0, 0, 0], dt = min(0.1, max(0, time - last)); last = time;
      for (const c of chunks) if (c.g.visible) { const d = abs(c.g.position.z - CHUNK / 2 + s); for (const h of c.detail) { h.children[0].renderOrder = -7 - d * 0.0004; if (h.children[1] && h.children[1].renderOrder < -6) h.children[1].renderOrder = -6.8 - d * 0.0004; } } // the furthest hill is painted first
      for (const r of rotors) { r.turn -= dt * rate * r.pace; const c = chunks[r.c]; if (!c.g.visible) continue; const z = r.z + c.g.position.z, e = hypot(r.x - cam.x, z - cam.z), far = e > 130 ? 2 : e > 50 ? 1 : 0, m = spin[far]; if (n[far] >= [6, 14, 26][far]) continue; m4.makeTranslation(r.x, r.y, z).multiply(turnY.makeRotationY(r.yaw)).multiply(turnZ.makeRotationZ(r.turn)).scale(size.setScalar(r.s)); m4.multiply(turnZ.makeTranslation(0, 0, 2.6)); m.setMatrixAt(n[far]++, m4); }
      spin.forEach((m, i) => { m.count = every ? 1 : n[i]; m.instanceMatrix.needsUpdate = true; });
    },
    showAll(on) { every = on; base.showAll(on); for (const m of spin) { m.count = 1; m.visible = true; } for (const c of chunks) if (c.snow) c.snow.visible = on || snowing; } };
}
