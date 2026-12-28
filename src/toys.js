// The presents from the coin jar. They were sculpted to fit the ute, so on anything else each one is set down wherever it will sit.
import * as THREE from 'three';
import { clay, geometry } from './clay.js';
import { TOYS } from './people.js';

const { sin, cos, exp, max, min, abs, hypot, floor, PI } = Math;
// the spot on each present that touches the ute, and which half of the ute that is (0 front, 1 back)
const TOUCH = { surf: [0.62, 2.29, -0.55, 0], duck: [0, 1.52, -1.90, 0], teddy: [0, 1.29, -2.80, 0], horns: [0, 1.62, -2.90, 0], cat: [-0.30, 2.32, -0.55, 0], sunnies: [0, 1.86, -1.40, 0], flowers: [0, 0, 0, 1], dog: [0.5, 1.07, 1.72, 1], flag: [-1.0, 2.44, 0.14, 1], balloons: [-1.08, 1.5, 2.5, 1], pinwheel: [0.96, 2.44, 0.14, 1], rocketL: [-1.36, 1.18, 1.18, 1], rocketR: [1.36, 1.18, 1.18, 1] };
const ITEMS = Object.keys(TOUCH), part = (m, keep) => { // some of a model's triangles
  const seen = new Map(), P = [], N = [], C = [], I = []; for (let t = 0; t < m.idx.length; t += 3) { const v = [m.idx[t], m.idx[t + 1], m.idx[t + 2]]; if (!v.every((i) => keep(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]))) continue; for (const i of v) { let k = seen.get(i); if (k === undefined) { k = P.length / 3; seen.set(i, k); P.push(...m.pos.slice(i * 3, i * 3 + 3)); N.push(...m.nrm.slice(i * 4, i * 4 + 4)); C.push(...m.col.slice(i * 4, i * 4 + 4)); } I.push(k); } }
  return { pos: new Float32Array(P), nrm: new Int8Array(N), col: new Uint8Array(C), idx: new Uint16Array(I) };
};

// where a straight line first meets a model: { p, n, d }, or null
export function hit(m, from, dir, far = 1e9) {
  const { pos, idx } = m, [ox, oy, oz] = from, [dx, dy, dz] = dir; let best = far, at = -1;
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3, e1x = pos[b] - pos[a], e1y = pos[b + 1] - pos[a + 1], e1z = pos[b + 2] - pos[a + 2], e2x = pos[c] - pos[a], e2y = pos[c + 1] - pos[a + 1], e2z = pos[c + 2] - pos[a + 2];
    const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz; if (abs(det) < 1e-12) continue; const tx = ox - pos[a], ty = oy - pos[a + 1], tz = oz - pos[a + 2], u = (tx * px + ty * py + tz * pz) / det; if (u < 0 || u > 1) continue;
    const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) / det; if (v < 0 || u + v > 1) continue; const d = (e2x * qx + e2y * qy + e2z * qz) / det; if (d > 1e-4 && d < best) { best = d; at = t; }
  }
  if (at < 0) return null; const [a, b, c] = [idx[at] * 3, idx[at + 1] * 3, idx[at + 2] * 3], u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...n) || 1;
  return { p: [ox + dx * best, oy + dy * best, oz + dz * best], n: n.map((q) => q / l), d: best };
}
const press = (list, geo) => { // lots of copies of a few small models, all pressed together into one. list: { m, at, q, size }
  let nv = 0, ni = 0; for (const { m } of list) { nv += m.pos.length / 3; ni += m.idx.length; } const pos = new Float32Array(nv * 3), nrm = new Int8Array(nv * 4), col = new Uint8Array(nv * 4), idx = new Uint16Array(ni), p = new THREE.Vector3(); let v = 0, i = 0;
  for (const { m, at, q, size } of list) { const n = m.pos.length / 3; for (let k = 0; k < n; k++) { p.fromArray(m.pos, k * 3).multiplyScalar(size).applyQuaternion(q).add(at).toArray(pos, (v + k) * 3); p.set(m.nrm[k * 4], m.nrm[k * 4 + 1], m.nrm[k * 4 + 2]).applyQuaternion(q); nrm[(v + k) * 4] = p.x; nrm[(v + k) * 4 + 1] = p.y; nrm[(v + k) * 4 + 2] = p.z; nrm[(v + k) * 4 + 3] = m.nrm[k * 4 + 3]; } col.set(m.col, v * 4); for (let k = 0; k < m.idx.length; k++) idx[i + k] = m.idx[k] + v; v += n; i += m.idx.length; }
  return geo({ pos, nrm, col, idx });
};
let blooms = null; const Z1 = new THREE.Vector3(0, 0, 1), Y1 = new THREE.Vector3(0, 1, 0);
// flowers pressed on all round something. plan: { y, side: [z, z…], back: [[x, y]…], on: 'top' for lying flat }
export function posy(M, body, plan) {
  blooms ||= [-0.72, -0.24, 0.24].map((x) => { const m = part(M.toyGarland, (a, b, c) => abs(a - x) < 0.235 && c > 2.62), pos = m.pos.slice(); for (let i = 0; i < pos.length; i += 3) { pos[i] -= x; pos[i + 1] -= 1.33 + 0.05 * sin((x + 0.72) / 0.48 * 2); pos[i + 2] -= 2.745; } return { ...m, pos }; });
  const list = [], stick = (from, dir) => { const h = hit(body, from, dir); if (!h) return; const i = list.length, n = new THREE.Vector3(...h.n); if (n.dot(new THREE.Vector3(...dir)) > 0) n.negate(); list.push({ m: blooms[i % 3], at: new THREE.Vector3(...h.p), q: new THREE.Quaternion().setFromUnitVectors(Z1, n).multiply(new THREE.Quaternion().setFromAxisAngle(Z1, i * 1.3)), size: plan.size || 1 }); };
  (plan.side || []).forEach((z, i) => { for (const s of [-1, 1]) stick([s * 4, plan.y + (plan.wave ?? 0.05) * sin(i * 2.2 + s), z], [-s, 0, 0]); }); for (const [x, y] of plan.back || []) stick([x, y, 6], [0, 0, -1]); for (const [x, z] of plan.top || []) stick([x, 6, z], [0, -1, 0]); return press(list, geometry);
}
// tufts of wool all over something, but never inside it, or where somebody is
export function fleece(M, body, { low = 0.9, n = 42, keep = [], size = 1 }) {
  const { pos, idx } = body, areas = []; let total = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, list = [], p = new THREE.Vector3(), q = new THREE.Vector3(), r = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let t = 0; t < idx.length; t += 3) { a.fromArray(pos, idx[t] * 3); b.fromArray(pos, idx[t + 1] * 3); c.fromArray(pos, idx[t + 2] * 3); total += q.subVectors(b, a).cross(r.subVectors(c, a)).length(); areas.push(total); }
  for (let tries = 0; tries < n * 9 && list.length < n; tries++) {
    const w = rnd() * total; let lo = 0, hi = areas.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (areas[m] < w) lo = m + 1; else hi = m; } const t = lo * 3; a.fromArray(pos, idx[t] * 3); b.fromArray(pos, idx[t + 1] * 3); c.fromArray(pos, idx[t + 2] * 3); let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    q.subVectors(b, a); r.subVectors(c, a); const N = q.clone().cross(r).normalize(); p.copy(a).addScaledVector(q, u).addScaledVector(r, v); if (p.y < low || N.y < -0.25 || keep.some(([x, y, z, far = 0.62]) => hypot(p.x - x, (p.y - y) * 0.5, p.z - z) < far) || list.some((o) => o.at.distanceToSquared(p) < 0.20 * size * size)) continue;
    if (hit(body, [p.x + N.x * 0.02, p.y + N.y * 0.02, p.z + N.z * 0.02], [N.x, N.y, N.z], 2.4)) continue; list.push({ m: M.woolTuft, at: p.clone(), q: new THREE.Quaternion().setFromUnitVectors(Y1, N).multiply(new THREE.Quaternion().setFromAxisAngle(Y1, rnd() * 6)), size: size * (0.62 + rnd() * 0.42) });
  }
  return press(list, geometry);
}

export function makeToys(kit, M, ute) { // ute: its two halves, because of the shark
  const mat = clay({ lump: 0.4, freq: 0.7, round: true }), all = {}, put = (g, to, at) => { const m = new THREE.Mesh(g, mat); if (at) m.position.set(...at); m.frustumCulled = false; to.add(m); return m; }, mesh = (name, to, at) => put(kit.get(name), to, at);
  for (const id of ITEMS) { const seat = new THREE.Group(), g = new THREE.Group(); seat.rotation.order = 'YXZ'; seat.add(g); g.visible = false; all[id] = { seat, g, t: 9 }; }
  const own = (name, id, geo) => put(geo || kit.get(name), all[id].g, TOUCH[id].slice(0, 3).map((v) => -v));
  own('toySurf', 'surf'); own('toyDuck', 'duck'); own('toyTeddy', 'teddy'); own('toyHorns', 'horns'); own('toyPuss', 'cat'); own('toySunnies', 'sunnies'); const flowers = own('toyGarland', 'flowers'), theirs = flowers.geometry;
  const dog = all.dog.g, dogBody = mesh('pup', dog), dogHead = mesh('pupHead', dog, [0, 0.78, -0.06]), dogTail = mesh('pupTail', dog, [0, 0.2, 0.33]);
  const flag = all.flag.g, bunch = all.balloons.g; mesh('toyFlag', flag); mesh('balloons', bunch); const pin = all.pinwheel.g; mesh('pinStick', pin); const wheel = mesh('pinWheel', pin, [0, 0.9, 0.07]);
  const flames = ['rocketL', 'rocketR'].map((id, i) => { own('', id, geometry(part(M.toyRockets, (x) => (i ? x > 0 : x < 0)))); return mesh('flame', all[id].g, [0, 0, 0.92]); }), group = (id) => (id === 'rockets' ? [all.rocketL, all.rocketR] : [all[id]]);
  const fits = new Map(); // where everything goes on each ride
  const settle = (car) => { // plan: { id: [x, y or null, z, { turn, tip, roll, size, on }] }. Null finds the top of whatever is there
    const plan = car.c.toys, out = {}; for (const id of ITEMS) {
      if (id === 'flowers') { out[id] = car.id === 'ute' ? { to: ute[1], at: [0, 0, 0], geo: theirs } : plan.flowers ? { to: car.seatFor(plan.flowers.on, 1), at: [0, 0, 0], geo: posy(M, car.surface(plan.flowers.on), plan.flowers) } : null; continue; }
      const q = car.id === 'ute' ? TOUCH[id] : id === 'rocketL' && plan.rockets ? [-plan.rockets[0], ...plan.rockets.slice(1)] : id === 'rocketR' ? plan.rockets : plan[id]; if (!q) { out[id] = null; continue; } let [x, y, z, o = {}] = q; if (car.id === 'ute') { out[id] = { to: ute[o], at: [x, y, z], turn: id === 'dog' ? -0.25 : 0 }; continue; }
      if (y === null) { const L = o.long || 0; y = max(...(L ? [-L, 0, L] : [0]).map((d) => { const h = hit(car.surface(o.on), [x + sin(o.turn || 0) * d, 9, z + cos(o.turn || 0) * d], [0, -1, 0]); return h ? h.p[1] : -9; })); if (y < -5) y = 1; } out[id] = { to: car.seatFor(o.on, z), at: [x, y, z], ...o };
    } fits.set(car, out); return out;
  };
  let here = null;
  return {
    all, fit(car) { if (here === car) return; here = car; const f = fits.get(car) || settle(car); for (const id of ITEMS) { const { seat } = all[id], q = f[id]; if (!q) { seat.removeFromParent(); continue; } q.to.add(seat); seat.position.set(...q.at); seat.rotation.set(q.tip || 0, q.turn || 0, q.roll || 0); seat.scale.setScalar(q.size || 1); if (q.geo) flowers.geometry = q.geo; } },
    show(list) { for (const { id } of TOYS) for (const a of group(id)) a.g.visible = list.includes(id); },
    pop(id) { for (const a of group(id)) { a.g.visible = true; a.t = 0; } }, // springs into place
    step(dt, t, speed, turn, look) { // look: which way the coin is
      const go = min(1, speed / 9), k = 0.2 + 0.8 * go; for (const id of ITEMS) { const a = all[id]; if (a.t > 1.2) continue; a.t += dt; a.g.scale.setScalar(a.t > 1.2 ? 1 : max(0.01, 1 - exp(-a.t * 6) * cos(a.t * 15))); }
      if (dog.visible) { dogHead.rotation.set(0.10 * sin(t * 2.3), look * 0.8, 0.10 * sin(t * 1.3)); dogTail.rotation.z = 0.7 * sin(t * 13); dogBody.rotation.z = -turn * 0.25; dog.position.y = 0.03 * abs(sin(t * 9)) * go; }
      if (flag.visible) flag.rotation.set(0.10 * k + 0.05 * sin(t * 7), 0.35 * sin(t * 6) * k, 0.07 * sin(t * 5) - turn * 0.4);
      if (bunch.visible) bunch.rotation.set(0.32 * k + 0.08 * sin(t * 2.7), 0, 0.12 * sin(t * 2.1) - turn * 0.6 + 0.12);
      if (pin.visible) wheel.rotation.z -= dt * (1.2 + speed * 1.1);
      if (all.rocketL.g.visible) flames.forEach((f, i) => { f.scale.set(1, 1, 0.45 + 0.75 * go + 0.18 * sin(t * 31 + i * 2)); f.rotation.z = floor(t * 12 + i) * 1.3 % (PI * 2); });
    },
  };
}
