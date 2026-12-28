// The jungle: it grows on the back of a giant sleeping crocodile. The road runs along its spine between two rows of ridges, the ground is its scales, and the whole
// place rises and falls as it breathes (that part is BEND in clay.js). It loops back on itself like the other places.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, glue } from './clay.js';
import { JUNGLE_SHADOWS as SHADOWS } from './baked.js';
import { HELLO, LOOP, CHUNK, ROAD, SHOP, CHEST, bends, roadX, roadSlope, rng, hex, bumps, groundChunk, farGround, pad } from './world.js';
import { stretch, handles, dye } from './garden.js';

const { sin, cos, abs, max, floor, PI, hypot } = Math;
const SKIN = hex('#4d8a5c'), PATH = [SKIN, hex('#b0705f'), hex('#965a50'), hex('#c98b74')], SCALES = ['#6cab61', '#7cb863', '#5c9d5d', '#8ac26b', '#66a874'].map(hex), WIDE = [75, 62, 52, 44, 37, 31, 25, 20, 15, 10.5];
export const TREES = [{ at: 120, dir: 1 }, { at: 370, dir: -1 }, { at: 590, dir: 1 }, { at: 880, dir: -1 }]; // where a tree gets up and walks across, and which way
export const SNEEZES = [{ at: 205 }, { at: 685 }];
export const TAILS = [{ at: 450, side: 1 }, { at: 812, side: -1 }, { at: 985, side: 1 }]; // where its tail swishes over the road, and which side it comes from
export const NOSE = 13.8; // from the treasure chest to the middle of its head
export const VINES = [84, 104, 146, 228, 318, 408, 432]; // where vines hang across
const near = (s, at) => { const d = abs(((s - at) % LOOP + LOOP) % LOOP); return Math.min(d, LOOP - d); };
const FACE = CHEST + NOSE + 3, reserved = (s, o) => (near(s, HELLO) < 6 && abs(o) < 14) || (near(s, SHOP) < 14 && o > 2 && o < 15) || (near(s, FACE) < 25 && abs(o) < 14) || TREES.some((t) => near(s, t.at) < 6 && abs(o) < 20) || TAILS.some((t) => near(s, t.at) < 7 && o * t.side > 0 && abs(o) < 26);
const DYES = { hibiscus: ['hib', '#ff7fbe', '#a77bf2', '#62aef8', '#ff7fbe'] };

// one scale of the crocodile's skin: a flat pad of clay with six soft corners
function scale(seed, color, K, tall) {
  const R = rng(seed * 6151 + 7), odd = [2, 3].map((n) => [n, R() * 6.283, 0.05]), rows = K > 9 ? [[1, -0.02, 1.5], [0.93, 0.8, 0.7]] : [[1, 0.1, 0.9]], pos = [], nrm = [], col = [], idx = [], edge = color.map((v) => v * 0.86);
  rows.forEach(([r, y, tilt], j) => { for (let i = 0; i <= K; i++) { const t = i / K * PI * 2, q = r * (1 + 0.05 * cos(6 * t) + odd.reduce((s, [n, p, k]) => s + k * sin(n * t + p), 0)), l = hypot(1, tilt); pos.push(cos(t) * q, y * tall, sin(t) * q * 0.87); nrm.push(cos(t) * tilt / l * 127, 127 / l, sin(t) * tilt / l * 127, 127); col.push(...(j || K < 10 ? color : edge), j || K < 10 ? 255 : 170); if (j && i < K) { const b = j * (K + 1) + i, o = b - K - 1; idx.push(o, b, o + 1, o + 1, b, b + 1); } } });
  const c = pos.length / 3, last = (rows.length - 1) * (K + 1); pos.push(0, tall * 1.25, 0); nrm.push(0, 127, 0, 127); col.push(...color, 255); for (let i = 0; i < K; i++) idx.push(last + i, c, last + i + 1);
  return { n: c + 1, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) };
}

export function buildJungle(scene, models, shadowMap) {
  bends(2); const under = bumps(), root = new THREE.Group(); scene.add(root);
  const mats = { ground: clay({ ground: true, lump: 0.5 }), floor: clay({ ground: true, tracks: true, lump: 0.5 }), dunes: clay({ round: true, lump: 0.55, freq: 0.085 }), stuff: clay({ lump: 0.5, freq: 0.24 }), back: clay({ backdrop: true, round: true, lump: 0.6, freq: 0.02, haze: 0.26 }), shade: shadowMaterial(shadowMap, 0.6), melt: [0, 1, 2, 3].map(() => clay({ lump: 0.5, freq: 0.24, melt: true })) };
  mats.shade.depthTest = false; mats.floor.uniforms.uTint = mats.ground.uniforms.uTint;
  const blue = clay({ ground: true, lump: 0.4 }), chunks = [], pools = [], POOL = hex('#3f7fcc'), FOAM = hex('#86a8ea'), kinds = {};
  for (const n of ['fig', 'fanpalm', 'treefern', 'bigleaf', 'fern', 'hibiscus', 'scute', 'thicket', 'garland', 'banana']) for (const far of ['', 'Far', 'Dot']) { const d = DYES[n]; kinds[n + far] = d ? d.slice(1).map((c) => dye(models[n + far], d[0], c)) : [models[n + far]]; }
  for (const far of ['', 'Far', 'Dot']) kinds['garland' + far] = kinds['garland' + far].map((m) => { const nrm = m.nrm.slice(); for (let i = 3; i < nrm.length; i += 4) nrm[i] = -max(1, nrm[i]); return { ...m, nrm }; }); // marked as something that hangs, so the wind swings it like a rope: see BEND in clay.js
  for (let k = 0; k < LOOP / CHUNK; k++) {
    const R = rng(5200 + k * 97), Q = rng(1700 + k * 149), items = [], dark = [], wet = [], side = () => (R() < 0.5 ? -1 : 1);
    const put = (n, sd, from, to, smin, smax, room, look) => {
      for (let tries = 0; tries < 14; tries++) {
        const d = R() * CHUNK, s = k * CHUNK + d, o = sd * (from + (to - from) * Math.pow(R(), 1.3)), size = smin + (smax - smin) * R(), x = roadX(s) + o, z = -d, wide = room * size;
        if (reserved(s, o) || abs(o) - abs(roadSlope(s)) * 2 < from - 0.5 || items.some((i) => hypot(i.x - x, i.z - z) < wide + i.room)) continue;
        items.push({ n, away: abs(o) > 24, v: floor(R() * kinds[n].length), x, z, s: size, r: look === undefined ? R() * 6.28 : (R() - 0.5) * look, tint: 0.95 + R() * 0.08, room: wide * 0.6 }); dark.push({ name: n, x, z, s: size }); return;
      }
    };
    for (const sd of [-1, 1]) for (let i = 0; i < 12; i++) { // the ridges down its back
      const d = (i + 0.5 + (sd > 0 ? 0.25 : -0.1)) * 5, s = k * CHUNK + d, o = sd * (11.6 + 0.25 * sin(i * 2.1 + k)), size = 0.98 + 0.26 * sin(i * 1.9 + k * 2 + sd); if (reserved(s, o)) continue;
      items.push({ n: 'scute', v: 0, x: roadX(s) + o, z: -d, s: size, r: -Math.atan(roadSlope(s)) + 0.10 * sin(i * 3.3), tint: 0.96 + 0.06 * sin(i * 2.7), room: 0.7 }); dark.push({ name: 'scute', x: roadX(s) + o, z: -d, s: size });
    }
    const pads = (far) => { const out = [], N = far === 'Dot' ? 3 : far ? 4 : 5, K = far === 'Dot' ? 5 : far ? 6 : 12; // its scales, laid in rows like bricks, bigger further out
      for (let row = 0; row < 18; row++) for (const sd of [-1, 1]) for (let c = 0; c < N; c++) {
        const T = rng(k * 5000 + row * 40 + c * 2 + (sd > 0 ? 1 : 0) + 3), d = (row + 0.25 + (c % 2) * 0.5) * CHUNK / 18, s = k * CHUNK + d, r = 1.72 + 0.20 * T(), o = sd * (7.5 + c * 3.15 + 0.2 * T()); out.push({ m: scale(row * 31 + c * 7 + k, SCALES[floor(T() * 5)], K, 0.17 / r), x: roadX(s) + o, z: -d, s: r, r: (T() - 0.5) * 0.3 }); } return out; };
    for (let i = 0; i < 5; i++) { // puddles, only there when it rains
      const d = (i + 0.2 + Q() * 0.6) * CHUNK / 5, s = k * CHUNK + d, r = 0.7 + Q() * 0.9, o = (Q() - 0.5) * 2 * 3.6; if (reserved(s, o)) continue;
      wet.push({ m: pad(k * 9 + i + 1100, POOL, 0.06 / r, FOAM), x: roadX(s) + o, z: -d, s: r, r: Q() * 6, y: 0.012 }); pools.push({ s, o, r });
    }
    const add = (n, s, o, size, r, room = 0, shade = true) => { const x = roadX(s) + o, z = -(s - k * CHUNK); items.push({ n, away: false, v: 0, x, z, s: size, r: r - Math.atan(roadSlope(s)), tint: 0.95 + R() * 0.08, room }); if (shade) dark.push({ name: n, x, z, s: size }); };
    const strung = VINES.filter((s) => floor(s / CHUNK) === k); for (const s of strung) { add('garland', s, 0, 1, 0, 0, false); for (const sd of [-1, 1]) add('fig', s, sd * (15.4 + 0.4 * sin(s)), 1.12 + 0.08 * sin(s * sd), sd + s, 2.6); } // vines right over the road, tied to a tree on each side
    for (const sd of [-1, 1]) for (let i = 0; i < 7; i++) { const s = k * CHUNK + (i + 0.5) * CHUNK / 7; add('thicket', s, sd * (21.8 + 0.9 * sin(i * 2.4 + k + sd)), 1.04 + 0.16 * sin(i * 1.7 + k * 3 + sd), -sd * PI / 2 + 0.12 * sin(i * 3.1), 0); } // solid leaves all the way along, so there's nowhere to look but down the road
    const tall = ['fig', 'fanpalm', 'treefern', 'banana', 'fanpalm', 'treefern', 'banana']; for (let i = 0; i < 12 - strung.length * 2; i++) put(tall[(i * 2 + k) % 7], i % 2 ? 1 : -1, 13.9, 18.2, 0.95, 1.25, 2.3, 1.2);
    for (let i = 0; i < 4; i++) put(['fig', 'fanpalm', 'fig'][i % 3], i % 2 ? 1 : -1, 25, 33, 1.1, 1.4, 2.6, 1.2); // treetops looking over the wall
    for (let i = 0; i < 6; i++) put('bigleaf', i % 2 ? 1 : -1, 13.2, 18.6, 0.9, 1.35, 1.5, 1.0);
    for (let i = 0; i < 4; i++) put('hibiscus', i % 2 ? 1 : -1, 13.2, 17, 0.8, 1.15, 1.5, 0.9);
    for (let i = 0; i < 8; i++) put('fern', side(), 13.0, 18.5, 0.8, 1.35, 1.1);
    for (let i = 0; i < 14; i++) { // pebbles beside the road
      const d = R() * CHUNK, s = k * CHUNK + d, o = side() * (ROAD + 0.4 + R() * R() * 4.5), q = 0.14 + R() * 0.22; items.push({ n: 'crumb', c: [[214, 176, 200], [170, 140, 180], [232, 205, 214]][floor(R() * 3)], x: roadX(s) + o, y: q * 0.25, z: -d, s: q, r: R() * 6, room: 0 });
    }
    chunks.push(stretch(root, { k, under, mats, models, kinds, shadows: SHADOWS, blue, items, dark, pads, wet, cut: 4, ground: (rows) => groundChunk(k, rows, PATH, false, WIDE) }));
  }
  bends(0);

  // far away: the rest of the crocodile, humps and ridges all the way round, with pink clouds and clay stars above
  const R = rng(15), back = new THREE.Group();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + R() * 0.2 - 0.3, s = 0.85 + R() * 0.4, m = new THREE.Mesh(geometry(models['ridge' + (1 + i % 2)]), mats.back); m.position.set(sin(a) * 262, -3, -cos(a) * 262); m.rotation.y = -a; m.scale.setScalar(s); m.renderOrder = -9; back.add(m); }
  const puffs = [], stars = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + R() * 0.3, h = (i % 3 ? 34 : 56) + R() * 18; puffs.push({ m: models[i % 2 ? 'cloud1' : 'cloud2'], x: sin(a) * 285, y: h, z: -cos(a) * 285, s: 1.2 + R() * 0.8, r: -a, tint: 1 }); }
  for (const p of puffs) p.m = { ...p.m, col: p.m.col.map((v, i) => v * [0.93, 0.70, 0.90, 1][i & 3]) };
  for (let i = 0; i < 64; i++) { const a = i * 2.39996, e = 0.055 + 0.62 * Math.pow(R(), 1.5), r = 330; stars.push({ m: models.star, x: sin(a) * cos(e) * r, y: sin(e) * r, z: -cos(a) * cos(e) * r, s: 1.5 + R() * 1.7, r: -a }); }
  const clouds = new THREE.Mesh(geometry(glue(puffs)), clay({ backdrop: true, up: true, round: true, lump: 0.7, freq: 0.05, haze: 0.05, glow: 0.10 })); clouds.frustumCulled = false; clouds.renderOrder = -8.9;
  const sky = new THREE.Mesh(geometry(glue(stars)), clay({ backdrop: true, up: true, round: true, lump: 0.4, freq: 0.3, haze: 0, glow: 0.42 })); sky.frustumCulled = false; sky.renderOrder = -9.6;
  const plain = farGround(hex('#3f7d63'), mats.ground); plain.position.y = -2.4; root.add(back, clouds, sky, plain); return handles({ root, under, mats, chunks, pools, back, clouds, plain, sky, lod: [32, 98, 262, -70, -262] }); // the leaves hide whatever is far off
}
