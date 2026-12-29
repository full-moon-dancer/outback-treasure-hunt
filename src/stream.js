// When they take the speedboat, the whole road is a river. It lies on top of the road, a hand's breadth above it, between two fat banks of clay, and is only made the first time it's wanted in each place.
// Everywhere else in the game water and road are the same thing: run is how far along it you are, and o how far from the middle.
import * as THREE from 'three';
import { clay, geometry, glue } from './clay.js';
import { CHUNK, RIVER, SHOP, LOOP, hex, roadX, roadSlope, rng, roll, riverFoam } from './world.js';
import { COUNTERS } from './farm.js';
import { fork, gap, hill, mid } from './hills.js';

const { sin, cos, abs, min, max, hypot, atan, floor, PI, sign } = Math, clamp = (v, a, b) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const TIDE = 0.22, ISLE = 0.62, SHORE = 8; // how high the water is, how high the treasure island is, and how far the banks are from the middle
const LAND = ['#ff9d5c', '#8cc04c', '#4d8a5c', '#83b84a'].map(hex), MUD = ['#b9683f', '#93643c', '#7a5a4c', '#96693f'].map(hex), BEACH = hex('#f7d28c'), WET = hex('#d9a45e');
const BANK = [[-0.9, -0.12], [-0.35, 0.10], [0.1, 0.30], [0.5, 0.45], [0.95, 0.50], [1.5, 0.40], [2.2, 0.16], [2.9, -0.05]]; // across a bank, from under the water to the land: [how far from the water's edge, how high]
const bank = (d) => { if (d <= BANK[0][0]) return BANK[0][1]; for (let i = 1; i < BANK.length; i++) if (d <= BANK[i][0]) { const [a, p] = BANK[i - 1], [b, q] = BANK[i]; return mix(p, q, smooth((d - a) / (b - a)) * 0.35 + (d - a) / (b - a) * 0.65); } return BANK[BANK.length - 1][1]; };
const crossing = (s) => abs((((s - RIVER) % LOOP) + LOOP * 1.5) % LOOP - LOOP / 2); // in the desert another river comes across: how far off it is

const drift = (s, k) => 0.24 * sin(2 * PI / LOOP * 17 * s + k) + 0.13 * sin(2 * PI / LOOP * 41 * s + k * 2.3); // the bank wanders in and out, in soft curves
// how far the water reaches on one side (-1 left, 1 right). It draws in to leave the hat stall on dry land
export const reach = (place, run, lane, side) => { let w = SHORE + 1.4 * drift(run, side < 0 ? 3 : 4); if (side > 0) { const l = place === 3 ? COUNTERS.filter((q) => !q.lane || q.lane === lane).map((q) => abs(run - q.at)) : [abs((((run - SHOP) % LOOP) + LOOP * 1.5) % LOOP - LOOP / 2)]; for (const d of l) w = min(w, mix(5.7, 9, smooth((d - 3.4) / 9))); } return w; };
export const island = (x, z) => { const r = hypot(x, z * 1.04) + 0.22 * sin(Math.atan2(x, z) * 3 + 1) + 0.12 * sin(Math.atan2(x, z) * 5); return ISLE * (1 - smooth((r - 3.6) / 2.5)) - 0.1 * smooth((r - 5) / 1.4); }; // the little beach that the treasure chest stands on

function stretch(place, c, k, foam) { // one 60 metre stretch of river, twice: for nearby, and for further off
  const base = c.base ?? k * CHUNK, split = c.run !== undefined, farm = place === 3, lanes = split ? [-1, 1] : [0], centre = farm ? mid : roadX, rise = farm ? hill : () => 0, land = LAND[place], mud = MUD[place], was = fork.on; if (farm) fork.on = split;
  const inside = (L, g, u) => (L && L * u < 0 ? 0 : u); // where the two rivers run together, each keeps to its own side of the middle
  const sheet = (rows, os, y, colour) => { // os: where the columns are, for a place along the river and a side
    const P = [], N = [], C = [], I = [], W = os(base, lanes[0], 0).length; let v = 0;
    for (const L of lanes) for (let r = 0; r <= rows; r++) { const run = base + r / rows * CHUNK, g = L ? gap(run) : 0, list = os(run, L, g), X = centre(run);
      list.forEach((o, i) => { const u = inside(L, g, L * g + o), o1 = u - L * g, h = y(o1, run, L), e = 0.12, slope = (y(o1 + e, run, L) - y(o1 - e, run, L)) / (2 * e), l = hypot(1, slope); P.push(X + u, h + rise(run, u), -(run - base)); N.push(-slope / l * 127, 127 / l, 0, 127); C.push(...colour(o1, run, L), 255); if (r && i) { const b = v, a = v - W; I.push(a - 1, a, b - 1, a, b, b - 1); } v++; }); }
    return { n: v, pos: new Float32Array(P), nrm: new Int8Array(N), col: new Uint8Array(C), idx: new Uint16Array(I) };
  };
  const edge = (run, L, o) => abs(o) - reach(place, run, L, o < 0 ? -1 : 1), open = (run) => (place ? 1 : smooth((crossing(run) - 9) / 4.5)); // open: no banks where the other river comes across
  const swell = (run, o) => 1 + 0.16 * sin(run * 0.71 + sign(o)) + 0.10 * sin(run * 1.63 + o); // no bank is the same height all the way along
  const height = (o, run, L) => { const d = edge(run, L, o), h = bank(d), k = open(run); return (h > 0 ? h * swell(run, sign(o) * 2) : h) * k - 0.45 * (1 - k); }, tone = (o, run, L) => { const d = edge(run, L, o), k = smooth((d + 0.1) / 0.75); return land.map((q, i) => mix(mud[i], q, k)); };
  const dry = (rows) => sheet(rows, (run, L) => [...BANK.map(([d]) => -reach(place, run, L, -1) - d).reverse(), ...BANK.map(([d]) => reach(place, run, L, 1) + d)], height, tone), wet = (rows) => sheet(rows, (run, L) => { const a = reach(place, run, L, -1) + 0.45, b = reach(place, run, L, 1) + 0.45; return [-a, -a * 0.5, 0, b * 0.5, b]; }, () => TIDE, () => [80, 160, 220]);
  const hem = (far) => { // a long roll of pale clay along the water's edge
    const out = [], M = far ? 20 : 100; for (const L of lanes) for (const sd of [-1, 1]) {
      const inner = L && sd !== L, at = (q) => { const run = base + q * CHUNK, g = L ? gap(run) : 0; return [centre(run) + L * g + sd * (reach(place, run, L, sd) - 0.05 + 0.05 * sin(run * 1.3 + sd)), -(run - base)]; }, room = (q) => { const run = base + q * CHUNK; return (inner ? smooth((gap(run) - reach(place, run, L, sd) - 0.2) / 1.5) : 1) * max(open(run), 0.62 + 0.34 * sin(run * 0.95 + sd)); }; /* and a few long, soft waves where two rivers meet */
      out.push({ m: roll(at, (q, a) => { const run = base + q * CHUNK; return 0.004 + 0.25 * room(q) * (1 + 0.15 * sin(run * 1.5 + sd) + 0.10 * sin(run * 2.6 + sd * 2 + a) + 0.08 * sin(run * 0.7)); }, M, far ? 4 : 8, '#a9d8f0', '#4a92c4'), y: TIDE - 0.05 });
    } return drape(glue(out)); };
  const drape = (m) => { if (farm) for (let i = 0; i < m.n; i++) { const run = base - m.pos[i * 3 + 2]; m.pos[i * 3 + 1] += rise(run, m.pos[i * 3] - mid(run)); } return m; };
  const laps = (far) => { // short fat waves here and there
    const out = [], R = rng(300 + base * 7 + k);
    for (const L of lanes) for (let i = 0, run = base + 3 + R() * 4; run < base + CHUNK - 2; i++, run += 5.2 + R() * 3.8) {
      const g = L ? gap(run) : 0, o = (((i * 0.618 + R() * 0.25) % 1) - 0.5) * 2 * 6.2, u = L * g + o, len = 1.05 + R() * 1.0, fat = 0.21 + R() * 0.09, odd = R() * 9, turn = (R() - 0.5) * 0.4 + atan(farm ? 0 : roadSlope(run)), q = R(); if ((L && L * u < 0.6) || edge(run, L, o + len * sign(o)) > -0.7 || (!place && crossing(run) < 14)) continue; if (far && q < 0.45) continue;
      for (const back of [0, 1]) { const l = len * (back ? 0.76 : 1), side = back ? -0.28 - fat * 0.5 : 0; out.push({ m: roll((p) => [-cos(p * PI) * l + side * 0.6, 0.34 * sin((0.5 - 0.5 * cos(p * PI)) * 4.8 - 2.4 + odd) + side], (p, a) => fat * (back ? 1.05 : 1) * Math.sqrt(max(0, sin(p * PI))) * (1 + 0.13 * sin(p * 9 + odd) + 0.08 * sin(p * 17 + a * 2 + odd)) + 0.004, far ? 6 : 11, far ? 4 : 6, back ? '#4fa3d8' : '#a3d3ea', '#2f7fbd'), x: centre(run) + u, y: TIDE - 0.02, z: -(run - base), r: turn }); }
    }
    return geometry(drape(glue(out)));
  };
  const g = new THREE.Group(), detail = [[100, 0], [20, 1]].map(([rows, far]) => { const h = new THREE.Group(), l = [new THREE.Mesh(geometry(glue([{ m: dry(rows) }, { m: hem(far) }])), foam.dry), new THREE.Mesh(geometry(wet(rows)), foam.water), new THREE.Mesh(laps(far), foam.lap)]; l[0].renderOrder = -6; l[1].renderOrder = -5; for (const m of l) if (m.geometry.boundingSphere) m.geometry.boundingSphere.radius += 12; h.add(...l); g.add(h); return h; });
  fork.on = was; g.visible = false; c.g.add(g); return { g, detail, base };
}

// A wake that lies where the boat has really been, so it bends when the boat turns. It starts off as a straight shape (x: out to the side, z: how far back). What's alongside the hull turns with the hull, and everything behind the stern is laid along the path that the stern took
function trail(shape, material, stern, long, shores) { // shores: where the banks are, so that it never comes up on dry land
  const m = glue(shape), pos0 = m.pos.slice(), nrm0 = m.nrm.slice(), mesh = new THREE.Mesh(geometry(m), material), { position, nrm } = mesh.geometry.attributes, STEP = 0.35, T = 48, D = long / (T - 1), past = [], P = new Float32Array(T * 4), B = new Float32Array(T * 2); mesh.frustumCulled = false; position.usage = nrm.usage = THREE.DynamicDrawUsage;
  mesh.forget = () => { past.length = 0; };
  mesh.lay = (x, run, yaw, wide, size) => { // where the boat is, which way it points, how wide the wake is, and how much of its length there is
    const bx = sin(yaw), bz = cos(yaw), sx = x + bx * stern, sz = -run + bz * stern; if (past.length && hypot(past[0][0] - sx, past[0][1] - sz) > 4) past.length = 0; /* it was picked up and put down somewhere else */
    if (!past.length || hypot(past[0][0] - sx, past[0][1] - sz) > STEP) { const p = past.length > 60 ? past.pop() : [0, 0]; p[0] = sx; p[1] = sz; past.unshift(p); }
    let i = 0, at = 0, ax = sx, az = sz, gone = 0; for (let k = 0; k < T; k++) { // walk back along the path, taking even steps
      const want = k * D; let q = past[i], l = q ? hypot(q[0] - ax, q[1] - az) : 0; while (q && at + l < want) { at += l; ax = q[0]; az = q[1]; q = past[++i]; l = q ? hypot(q[0] - ax, q[1] - az) : 0; }
      if (q) { const u = l ? (want - at) / l : 0; P[k * 4] = ax + (q[0] - ax) * u; P[k * 4 + 1] = az + (q[1] - az) * u; gone = want; } else { P[k * 4] = k ? 2 * P[k * 4 - 4] - (k > 1 ? P[k * 4 - 8] : sx - bx * D) : sx; P[k * 4 + 1] = k ? 2 * P[k * 4 - 3] - (k > 1 ? P[k * 4 - 7] : sz - bz * D) : sz; }
    }
    for (let k = 0; k < T; k++) { const a = max(0, k - 5) * 4, b = min(T - 1, k + 5) * 4, w = smooth(k * D / 3.2); let tx = P[b] - P[a], tz = P[b + 1] - P[a + 1]; const l = hypot(tx, tz) || 1; tx = mix(bx, tx / l, w); tz = mix(bz, tz / l, w); const n = hypot(tx, tz) || 1; P[k * 4 + 2] = tx / n; P[k * 4 + 3] = tz / n; }
    for (let k = 0; k < T; k += 7) shores(-P[k * 4 + 1], B, k * 2); B[T * 2 - 2] = B[(T - 6) * 2]; B[T * 2 - 1] = B[(T - 6) * 2 + 1]; for (let k = 0; k < T; k++) { const a = k - k % 7, b = min(a + 7, 42), u = (k - a) / 7; B[k * 2] = mix(B[a * 2], B[b * 2], u); B[k * 2 + 1] = mix(B[a * 2 + 1], B[b * 2 + 1], u); }
    const reach = min(size, max(0.05, gone / long)) / D, out = position.array, turn = nrm.array;
    for (let v = 0; v < m.n; v++) {
      const X = pos0[v * 3] * wide, Z = pos0[v * 3 + 2], nx = nrm0[v * 4], nz = nrm0[v * 4 + 2]; let px, pz, tx = bx, tz = bz, j = 0;
      if (Z <= stern) { px = bx * Z; pz = bz * Z; } else { const e = min(T - 1.001, (Z - stern) * reach), k = floor(e), u = e - k, a = k * 4; j = k * 2; px = mix(P[a], P[a + 4], u) - x; pz = mix(P[a + 1], P[a + 5], u) + run; tx = mix(P[a + 2], P[a + 6], u); tz = mix(P[a + 3], P[a + 7], u); }
      const wx = px + tz * X, dry = max(0, B[j] - wx - x, wx + x - B[j + 1]); out[v * 3] = wx; out[v * 3 + 1] = pos0[v * 3 + 1] - min(0.9, 0.8 * dry); out[v * 3 + 2] = pz - tx * X; turn[v * 4] = tz * nx + tx * nz; turn[v * 4 + 2] = tz * nz - tx * nx;
    }
    position.needsUpdate = nrm.needsUpdate = true;
  };
  return mesh;
}

export function makeStream(scene, lands, { X, Z }) {
  const made = [], isle = new THREE.Group(), wake = new THREE.Group(); let on = false, place = 0, foam2 = null; scene.add(isle, wake); isle.visible = wake.visible = false;
  const paint = lands.map((l, i) => { const still = i === 3 ? { baked: true, stiff: true } : {}, water = clay({ water: true, along: true, lump: 0.55, ...still }); Object.assign(water, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); return { dry: l.ground, water, lap: clay({ foam: true, round: true, lump: 0.6, freq: 0.3, ...(i === 3 ? { baked: true } : {}) }) }; });
  const shores = (run, out, i) => { const L = fork.lane && place === 3 ? fork.lane : 0, x = X(run); for (const sd of [-1, 1]) { const r = reach(place, run, L, sd), wide = L && sd !== L && gap(run) < r + 0.4; /* still one river there */ out[i + (sd > 0 ? 1 : 0)] = wide ? x + sd * 99 : x + sd * (r - 0.1); } };
  function build(i) { // about a tenth of a second, behind the curtain
    if (made[i]) return false; made[i] = lands[i].chunks.map((c, k) => stretch(i, c, k, paint[i]));
    if (!i) { foam2 = new THREE.Mesh(geometry(riverFoam(SHORE + 0.8)), lands[0].cross.foam.material); foam2.frustumCulled = false; foam2.position.y = TIDE - 0.075; lands[0].cross.foam.parent.add(foam2); }
    if (!isle.children.length) {
      const N = 40, rings = [0, 1.4, 2.6, 3.5, 4.0, 4.4, 4.8, 5.2, 5.7, 6.4], P = [], C = [], NN = [], I = []; rings.forEach((r, j) => { for (let a = 0; a <= N; a++) { const t = a / N * 2 * PI, x = r * sin(t), z = r * cos(t), y = island(x, z), e = 0.08, sx = (island(x + e, z) - island(x - e, z)) / (2 * e), sz = (island(x, z + e) - island(x, z - e)) / (2 * e), l = hypot(sx, 1, sz), k = smooth((y - TIDE + 0.05) / 0.22); P.push(x, y, z); NN.push(-sx / l * 127, 127 / l, -sz / l * 127, 127); C.push(...BEACH.map((q, i) => mix(WET[i], q, k)), 255); if (j && a) { const b = j * (N + 1) + a, c = b - N - 1; I.push(c - 1, b - 1, c, c, b - 1, b); } } });
      const m = new THREE.Mesh(geometry({ pos: new Float32Array(P), nrm: new Int8Array(NN), col: new Uint8Array(C), idx: new Uint16Array(I) }), clay({ ground: true, lump: 0.5 })); m.renderOrder = -4.5; m.frustumCulled = false;
      const edge = (q) => { const t = q * 2 * PI; let r = 4.4; for (; r < 6.4 && island(r * sin(t), r * cos(t)) > TIDE - 0.02; r += 0.03); return [(r + 0.03) * sin(t), (r + 0.03) * cos(t)]; }, ring = new THREE.Mesh(geometry(glue([{ m: roll((q) => edge(q % 1), (q, a) => 0.15 * (1 + 0.16 * sin(q * 25) + 0.12 * sin(q * 57 + a)), 56, 5, '#b4def2', '#4a92c4'), y: TIDE - 0.05 }])), clay({ round: true, lump: 0.6, freq: 0.3 })); ring.frustumCulled = false; isle.add(m, ring);
      // the wake: two long rolls that spread out behind the boat, and a churned-up heap at the stern
      const lump = clay({ round: true, lump: 0.7, freq: 0.4 }), arm = (sd, a, b, out, f, l) => ({ m: roll((q) => [sd * (a + out * q ** 0.85) + 0.10 * sin(q * 22 + sd), -b + q * l], (q, w) => f * Math.sqrt(max(0, sin(min(1, q * 11) * PI / 2))) * (1 - q) ** 0.6 * (1 + 0.22 * sin(q * 46 + sd) + 0.15 * sin(q * 79 + w * 2)) + 0.004, 60, 6, '#cbe8f7', '#5fabd9'), y: 0 });
      wake.tail = trail([arm(-1, 0.98, 1.9, 2.9, 0.36, 13), arm(1, 0.98, 1.9, 2.9, 0.36, 13), arm(-1, 0.24, -2.5, 1.0, 0.30, 10.5), arm(1, 0.24, -2.5, 1.0, 0.30, 10.5)], lump, 2.45, 11, shores); wake.add(wake.tail);
      const small = trail([-1, 1].map((sd) => ({ m: roll((q) => [sd * (1.20 * sin(min(1, q * 3.2) * PI / 2) + 1.0 * q), -1.36 * cos(min(1, q * 3.2) * PI / 2) + 7.4 * max(0, q - 0.22)], (q, w) => 0.28 * (1 - q) ** 0.6 * (1 + 0.20 * sin(q * 34 + sd) + 0.14 * sin(q * 60 + w * 2)) + 0.004, 40, 6, '#cbe8f7', '#5fabd9') })), lump, 0.2, 5.8, shores); small.visible = false; scene.add(small); wake.ring = small;
    }
    return true;
  }
  return {
    TIDE, isle, wake, get ring() { return wake.ring; },
    show(i, want) { // which place they're in, and whether they have a boat. True if there's something new to get ready
      const now = want && build(i); on = want; place = i; made.forEach((l, j) => l && l.forEach((c) => { c.g.visible = want && j === i; })); if (lands[0].cross) { const { water } = lands[0].cross; water.position.y = want ? TIDE - 0.075 : 0; if (foam2) foam2.visible = want; } if (!want) { isle.visible = wake.visible = false; if (wake.ring) wake.ring.visible = false; } return now;
    },
    step(end, playing, visible) { // after the land has moved
      if (!on) return; made[place].forEach((c, k) => { const q = lands[place].chunks[k], near = q.detail[0].visible; c.detail[0].visible = near; c.detail[1].visible = !near; if (place === 3 && q.g.visible) for (const h of c.detail) { const o = q.detail[0].children[0].renderOrder; h.children[0].renderOrder = o + 0.004; h.children[1].renderOrder = o + 0.008; } }); // (the furthest hill is painted first)
      if (!place) lands[0].cross.foam.visible = false; isle.visible = playing && visible && place !== 2; if (isle.visible) isle.position.set(X(end), 0, Z(end));
    },
    // how high things stand: on the water, or up on the treasure island
    floor: (x, z) => max(TIDE, place === 2 ? 0 : island(x, z)),
    all(show) { for (const l of made) if (l) for (const c of l) c.g.visible = show; },
  };
}
