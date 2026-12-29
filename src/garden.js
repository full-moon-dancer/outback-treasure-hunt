// The giant garden: a dirt path that winds between flowers as tall as trees. It loops back on itself, just like the desert, and gives game.js the same handles.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, glue, row, rows, sight, trim, window1, MURK } from './clay.js';
import { GARDEN_SHADOWS as SHADOWS, CLAY } from './baked.js';
import { garden as seenGarden } from './seen.js';
import { HELLO, LOOP, CHUNK, ROAD, DINO, SHOP, CHEST, bends, roadX, roadSlope, rng, hex, bumps, groundChunk, farGround, pad, patches } from './world.js';

const { sin, cos, abs, min, max, floor, PI, hypot } = Math, clamp = (v, a, b) => max(a, min(b, v));
const LAWN = hex('#8cc04c'), PATH = [LAWN, hex('#a86d47'), hex('#93593a'), hex('#c18a5c')], TONES = [[120, 178, 66], [160, 207, 92], [110, 168, 62], [172, 214, 104]];
export const BEES = [{ at: 120, side: 1 }, { at: 475, side: -1 }, { at: 860, side: 1 }]; // where they swoop. side: where they wait
export const GRUBS = [{ at: 370, dir: 1 }, { at: 590, dir: -1 }, { at: 950, dir: 1 }]; // where a caterpillar crosses, and which way
const near = (s, at) => { const d = abs(((s - at) % LOOP + LOOP) % LOOP); return Math.min(d, LOOP - d); };
const reserved = (s, o) => (near(s, HELLO) < 5 && abs(o) < 13) || (near(s, DINO) < 17 && abs(o) < 24) || (near(s, SHOP) < 14 && o > 2 && o < 15) || (near(s, CHEST) < 14 && abs(o) < 9) || GRUBS.some((g) => near(s, g.at) < 5 && abs(o) < 19) || BEES.some((b) => near(s, b.at) < 7 && abs(o) < 14);
export const dye = (m, from, to) => { // the same model, with one of its clays swapped for another colour
  const a = hex(CLAY[from]), b = hex(to), col = m.col.slice(); for (let i = 0; i < col.length; i += 4) if (abs(col[i] - a[0]) + abs(col[i + 1] - a[1]) + abs(col[i + 2] - a[2]) < 24) { col[i] = b[0]; col[i + 1] = b[1]; col[i + 2] = b[2]; } return { ...m, col };
};
const PINK = '#f37fb4', PURPLE = '#a67be2', BLUE = '#5ea9ee', CLOSE = 24; // further from the path than this, the lighter copies will do
const DYES = { bloom: ['petal', PINK, PURPLE, BLUE, '#ff9d4d'], tulip: ['tulip', '#ea4a5e', '#ffca3c', '#f58cc2', '#8f6fe0'], toadstool: ['toad', '#e2382d', '#9b62d2', '#f08a3c'], daisy: ['petalWhite', '#fbf3e8', '#ffd9ea'] };

const all = (m, c) => ({ ...m, col: m.col.map((v, j) => ((j & 3) === 3 ? v : c[j & 3])) }); // one colour all over

// One 60 metre stretch of a green place. Its ground, and what grows there, are made three times: for nearby, for further away, and for the far distance
export function stretch(root, { k, under, mats, models, kinds, shadows, blue, items, dark, pads, humps = [], wet, ground, cut }) {
  const g = new THREE.Group(), detail = ['', 'Far', 'Dot'].map((far) => {
    const less = far && 'Far';
    const h = new THREE.Group(), floor = new THREE.Mesh(rows(glue([{ m: ground(far ? 24 : 60) }, ...(typeof pads === 'function' ? pads(far) : pads)])), mats.floor); floor.renderOrder = -7; if (!far) under.press(floor.geometry, k);
    h.add(floor);
    if (humps.length) { const m = new THREE.Mesh(geometry(glue(humps.map((i) => ({ ...i, m: all(models['dune' + less], TONES[1]) })))), mats.dunes); m.renderOrder = -1; h.add(m); } g.add(h); return h;
  });
  const halves = [0, 1].map((half) => ['', 'Far', 'Dot'].map((far) => { // what grows here, in two halves, so less of it has to be drawn in full
    const m = new THREE.Mesh(row(items.filter((i) => i.n && (-i.z >= CHUNK / 2) === !!half).map(({ n, c, v, away, ...i }) => ({ ...i, m: c ? all(models[n + (far && 'Far')], c) : kinds[n + (far || (away ? 'Far' : ''))][v] }))), mats.stuff); g.add(m); return m;
  }));
  const sh = new THREE.Mesh(patches(dark, Object.keys(shadows), shadows, cut), mats.shade); sh.renderOrder = -4; g.add(sh);
  const pool = new THREE.Mesh(geometry(glue(wet)), blue); pool.renderOrder = -5; pool.visible = false; g.add(pool); root.add(g); return { g, detail, halves, pool };
}

export function buildGarden(scene, models, shadowMap) {
  bends(1); const under = bumps();
  const root = new THREE.Group(); scene.add(root);
  const mats = { ground: clay({ ground: true, lump: 0.5 }), floor: clay({ ground: true, tracks: true, lump: 0.5 }), dunes: clay({ round: true, lump: 0.55, freq: 0.085 }), stuff: clay({ lump: 0.5, freq: 0.24 }), back: clay({ backdrop: true, lump: 0.6, freq: 0.02, haze: 0.10 }), shade: shadowMaterial(shadowMap, 0.6), melt: [0, 1, 2, 3].map(() => clay({ lump: 0.5, freq: 0.24, melt: [0, 1, 1] })) };
  mats.shade.depthTest = false; mats.dunes.uniforms.uTint = mats.floor.uniforms.uTint = mats.ground.uniforms.uTint;
  const blue = clay({ ground: true, lump: 0.4 }), chunks = [], pools = [], POOL = hex('#3f97cc'), FOAM = hex('#7cc3e6'), kinds = {};
  for (const n of ['daisy', 'bloom', 'tulip', 'wattle', 'brush', 'toadstool', 'tuft', 'clover', 'ladybird', 'can']) for (const far of ['', 'Far', 'Dot']) { const d = DYES[n]; kinds[n + far] = d ? d.slice(1).map((c) => dye(models[n + far], d[0], c)) : [models[n + far]]; }
  for (let k = 0; k < LOOP / CHUNK; k++) {
    const R = rng(3100 + k * 91), Q = rng(900 + k * 137), items = [], dark = [], pads = [], humps = [], wet = [], side = () => (R() < 0.5 ? -1 : 1);
    const put = (n, sd, from, to, smin, smax, room, look) => {
      for (let tries = 0; tries < 14; tries++) {
        const d = R() * CHUNK, s = k * CHUNK + d, o = sd * (from + (to - from) * Math.pow(R(), 1.35)), size = smin + (smax - smin) * R(), x = roadX(s) + o, z = -d, wide = room * size;
        if (reserved(s, o) || abs(o) - abs(roadSlope(s)) * 2 < from - 0.5 || items.some((i) => hypot(i.x - x, i.z - z) < wide + i.room)) continue;
        items.push({ n, away: abs(o) > CLOSE, v: floor(R() * kinds[n].length), x, z, s: size, r: look === undefined ? R() * 6.28 : (R() - 0.5) * look + (R() < 0.3 ? PI : 0), tint: 0.95 + R() * 0.08, room: wide * 0.6 }); dark.push({ name: n, x, z, s: size }); return; // most flowers face you, and some look the other way
      }
    };
    if (k === 5) { const s = k * CHUNK + 26, o = -23, x = roadX(s) + o; items.push({ n: 'can', v: 0, x, z: -26, s: 1.5, r: 0.5, tint: 1, room: 8 }); dark.push({ name: 'can', x, z: -26, s: 1.5 }); } // somebody left it out
    for (const sd of [-1, 1]) if (Q() < 0.8) { // soft green hillocks, well back from the path
      const d = Q() * CHUNK, s = k * CHUNK + d, o = sd * (36 + Q() * 22), size = 0.8 + Q() * 0.6, x = roadX(s) + o; if (items.some((i) => hypot(i.x - x, i.z + d) < 18)) continue; humps.push({ x, z: -d, s: size, r: (Q() - 0.5) * 0.9, tint: 0.97 + Q() * 0.06 }); items.push({ x, z: -d, room: 10 * size });
    }
    for (let i = 0; i < 13; i++) { // flat pads of clay in slightly different greens
      const d = Q() * CHUNK, s = k * CHUNK + d, r = 1.6 + Q() * Q() * 5, o = (Q() < 0.5 ? -1 : 1) * (ROAD + 3.6 + r * 1.3 + Q() * 34); if (abs(o) - abs(roadSlope(s)) * r < ROAD + r * 1.3) continue;
      pads.push({ m: pad(k * 20 + i + 400, TONES[floor(Q() * 4)], 0.15 / r), x: roadX(s) + o, z: -d, s: r, r: Q() * 6 });
    }
    for (let i = 0; i < 5; i++) { // puddles, only there when it rains
      const d = (i + 0.2 + Q() * 0.6) * CHUNK / 5, s = k * CHUNK + d, r = 0.7 + Q() * 0.9, o = (Q() - 0.5) * 2 * (i % 2 ? 9 : 3.6); if (reserved(s, o)) continue;
      wet.push({ m: pad(k * 9 + i + 900, POOL, 0.06 / r, FOAM), x: roadX(s) + o, z: -d, s: r, r: Q() * 6, y: 0.012 }); pools.push({ s, o, r });
    }
    const tall = ['daisy', 'bloom', 'tulip', 'bloom', 'wattle', 'daisy', 'brush', 'tulip']; for (let i = 0; i < 14; i++) put(tall[(i * 3 + k) % 8], i % 2 ? 1 : -1, i < 9 ? 12 : 24, i < 9 ? 24 : 56, 0.88, 1.2, i < 9 ? 2.9 : 3.6, 1.0);
    for (let i = 0; i < 2; i++) put('toadstool', i % 2 ? 1 : -1, 13.5, 30, 0.6, 1.25, 3.0);
    for (let i = 0; i < 8; i++) put('tuft', side(), 12.2, 38, 0.8, 1.4, 1.5);
    for (let i = 0; i < 5; i++) put('clover', side(), 11.5, 24, 0.75, 1.25, 1.4, 1.4);
    if (k % 2) put('ladybird', side(), 12, 15.5, 1.1, 1.5, 1.4);
    for (let i = 0; i < 16; i++) { // pebbles beside the path
      const d = R() * CHUNK, s = k * CHUNK + d, o = side() * (ROAD + 0.5 + R() * R() * 5.5), q = 0.14 + R() * 0.26; items.push({ n: 'crumb', c: [[214, 200, 184], [186, 170, 160], [236, 222, 200]][floor(R() * 3)], x: roadX(s) + o, y: q * 0.25, z: -d, s: q, r: R() * 6, room: 0 });
    }
    chunks.push(stretch(root, { k, under, mats, models, kinds, shadows: SHADOWS, blue, items, dark, pads, humps, wet, ground: (rows) => groundChunk(k, rows, PATH, false) }));
  }
  bends(0);

  // far away: a giant white picket fence all round the garden, with fat round hedges in front of it, and clay clouds. In slices, so the ones behind you cost nothing
  const R = rng(8), back = new THREE.Group(), SLICES = 18, TURN = 2 * PI;
  const rail = (a0, a1, y) => { const pos = [], nrm = [], col = [], idx = [], r = 268, K = 4; for (let i = 0; i <= K; i++) { const a = a0 + (a1 - a0) * i / K; [[y - 2, 0.2], [y - 1.4, 0], [y + 1.4, 0], [y + 2, -0.6]].forEach(([h, t], j) => { pos.push(sin(a) * r, h, -cos(a) * r); nrm.push(-sin(a) * 120, -t * 127, cos(a) * 120, 90); col.push(248, 239, 225, j ? 235 : 190); if (i && j) { const p = i * 4 + j, q = p - 4; idx.push(q - 1, p - 1, q, q, p - 1, p); } }); } return { n: pos.length / 3, pos: new Float32Array(pos), nrm: new Int8Array(nrm), col: new Uint8Array(col), idx: new Uint16Array(idx) }; };
  for (let j = 0; j < SLICES; j++) {
    const wide = TURN / SLICES, a0 = -wide / 2, a1 = wide / 2, list = [{ m: rail(a0, a1, 13) }, { m: rail(a0, a1, 27) }]; for (let i = 0; i < 6; i++) { const a = a0 + (i + 0.5) / 6 * (a1 - a0); list.push({ m: models.picket, x: sin(a) * 266, z: -cos(a) * 266, y: -4 + R() * 1.2, s: 1.95 + R() * 0.1, r: -a + (R() - 0.5) * 0.06 }); }
    for (let i = 0; i < 2; i++) { const a = a0 + (i + 0.5) / 2 * (a1 - a0), d = 238 + (i % 2) * 11, s = 1.85 + R() * 0.45; list.push({ m: models.hedge, x: sin(a) * d, z: -cos(a) * d, y: 1 + R() * 2, s, r: -a + (R() < 0.5 ? PI : 0) + (R() - 0.5) * 0.12, tint: 0.92 + R() * 0.1 }); }
    const m = new THREE.Mesh(geometry(glue(list)), mats.back); /* the fence before the hedges, see the painting order in world.js */ m.renderOrder = -9; m.rotation.y = -(j + 0.5) * wide; back.add(m); // each slice is made straight ahead and then turned into place, so its dents can simply be pressed in from the front
  }
  const puffs = []; for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + R() * 0.3, h = (i % 3 ? 36 : 54) + R() * 20; puffs.push({ m: models[i % 2 ? 'cloud1' : 'cloud2'], x: sin(a) * 275, y: h, z: -cos(a) * 275, s: 1.5 + R() * 1.0, r: -a }); }
  const clouds = new THREE.Mesh(geometry(glue(puffs)), clay({ backdrop: true, up: true, round: true, lump: 0.7, freq: 0.05, haze: 0.05, glow: 0.12 })); clouds.frustumCulled = false; clouds.renderOrder = -8.9;
  const plain = farGround(LAWN, mats.ground); root.add(back, clouds, plain); return handles({ root, under, mats, chunks, pools, back, clouds, plain, seen: seenGarden });
}

// what game.js needs from a green place
// sky: stars, if it's evening there. bands: where each lighter copy takes over from the one before, measured from the camera: it begins, it's finished, and the same for the furthest ones. lod: how far off nothing more can be seen, and the same looking back from the start screen
export function handles({ root, under, mats, chunks, pools, back, clouds, plain, at = null, aside = null, sky = null, snug = false, height = (cam) => cam.y, bands: [N1, N2, F1, F2] = [30, 32, 78, 81], lod: [END, BACK, GONE] = [330, -240, -370], seen = [], low = 6 }) {
  let every = false, murky = false, wide = false, free = false; const see = { lo: 0, hi: 0, z: 0, sides: [[0, 0, 0], [0, 0, 0]] }, NEARER = [N1, N2], FURTHER = [F1, F2], M = mats.melt; M[0].uniforms.uMelt.value.set(N1, N2, 1); M[1].uniforms.uMelt.value.set(N1, N2, 0); M[2].uniforms.uMelt.value.set(F1, F2, 1); M[3].uniforms.uMelt.value.set(F1, F2, 0);
  for (const c of chunks) { c.halves.forEach((q) => { q[0].material = [mats.stuff, M[0]]; q[1].material = [mats.stuff, M[1], M[2]]; q[2].material = [mats.dots || mats.stuff, M[3]]; }); c.strips = c.detail.map((h) => h.children.filter((m) => m.geometry.marks)); }
  return { chunks,
    root, ground: mats.ground, clouds: clouds.material, pools, under,
    foggy(on) { murky = on; back.visible = clouds.visible = !on; if (sky && on) sky.visible = false; }, rainy(on) { for (const c of chunks) c.pool.visible = every || on; if (sky) sky.visible = every || !on; },
    update(s, cam, time, looksBack = false, turned = false) { // the same as in the desert, but flowers are taller than gum trees, so they show from a little further off
      wide = looksBack || turned || height(cam) > low; const behind = looksBack ? 380 : 130, back0 = looksBack ? BACK : -CHUNK - 40, gone = looksBack ? GONE : -CHUNK - 18;
      for (let k = 0; k < chunks.length; k++) { const c = chunks[k]; let d = turned ? s - (k + 1) * CHUNK : k * CHUNK - s; d -= floor((d + behind) / LOOP) * LOOP; if (at) d = at(c, s, turned, d); /* the farm has a road that splits: some of its land only comes round once */ const far = d > 140 || d < back0 - 60 ? 2 : d > 50 || d < back0 ? 1 : 0; c.g.position.z = turned ? d + CHUNK - s : -(s + d); c.g.visible = every || (murky ? d < MURK + 8 && d > gone : d < (height(cam) > 14 ? 345 : END) /* you can see further from up in a plane */ && d > gone); c.detail.forEach((q, i) => { q.visible = every || i === far; }); }
      back.position.set(cam.x * 0.85, 0, cam.z); plain.visible = every || !snug || cam.y > 12; /* snug: from down on the road, the land hides it completely */ plain.position.x = cam.x; plain.position.z = cam.z; clouds.position.copy(back.position); clouds.rotation.y = time * 0.002; if (sky) sky.position.copy(back.position);
    },
    focus(cam, all) { // just before drawing: from everything along the road, pick out what's in the picture. One shape melts into the next over a few metres, wherever it is, so nothing jumps
      if (every || !root.visible) return; sight(cam, (height(cam) > 14 ? 345 : END) + 40, see); if (all) { see.lo = -1e6; see.hi = 1e6; for (const q of see.sides) q.fill(0); } /* all: leave nothing out, to check that nobody can tell */ const most = murky ? MURK + 20 : 1e9;
      for (let k = 0; k < chunks.length; k++) { const c = chunks[k]; if (!c.g.visible) continue; const at = c.g.position.z; c.strips.forEach((l, i) => { if (c.detail[i].visible) for (const m of l) trim(m, at, see); });
        c.halves.forEach((q, j) => { const ahead = at - CHUNK * ((j & 1) + 0.5) / 2 < see.z, beyond = !!aside && aside(c, j); /* beside the other road, so never close */
          if (beyond) q[0].visible = false; else window1(q[0], at, see, ahead, 0, N2, null, NEARER); window1(q[1], at, see, ahead, beyond ? 0 : N1, F2, beyond ? null : NEARER, FURTHER); if (ahead && !wide && !free && !all && see.z - (at - (j & 1) * CHUNK / 2) > (seen[k * 2 + (j & 1)] ?? 1e9)) q[2].visible = false; /* still behind the horizon: see seen.js */ else window1(q[2], at, see, ahead, F1, most, FURTHER, null); }); }
    },
    beyond(on) { free = on; }, // true: draw what's behind the horizon as well, to check that it never shows
    showAll(on) { every = on; if (on) for (const c of chunks) { for (const q of c.halves) for (const m of q) { const g = m.geometry; g.groups.length = 0; (c === chunks[0] ? m.material : [0]).forEach((_, i) => g.addGroup(0, 1e9, i)); m.visible = true; } for (const l of c.strips) for (const m of l) m.geometry.setDrawRange(0, Infinity); } if (on) back.visible = clouds.visible = true; if (sky && on) sky.visible = true; for (const c of chunks) c.pool.visible = on; for (const c of [...chunks.map((q) => q.g), back]) c.traverse((m) => { m.frustumCulled = !on; }); },
  };
}
