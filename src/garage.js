// What makes everything in the garage move. Each ride sits inside the ute's group, so it steers, hops, spins and dives into the treasure chest in just the same way.
import * as THREE from 'three';
import { clay, geometry, unpack, shadowMaterial } from './clay.js';
import { carOf } from './cars.js';
import { hit, fleece } from './toys.js';
import { makeCoat, coated } from './coat.js';

const { sin, cos, max, min, abs, exp, floor, atan2, PI } = Math, ease = (r, dt) => 1 - exp(-r * dt), mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const nameOf = (id) => 'car' + id[0].toUpperCase() + id.slice(1);

function saw(m, at, side) { // the part of a model in front of (-1) or behind (1) a line across it
  const { pos, nrm, col, idx } = m, P = [], N = [], C = [], I = [], seen = new Map(), d = (v) => (pos[v * 3 + 2] - at) * side;
  const keep = (v) => { let i = seen.get(v); if (i === undefined) { i = P.length / 3; seen.set(v, i); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); for (let k = 0; k < 4; k++) { N.push(nrm[v * 4 + k]); C.push(col[v * 4 + k]); } } return i; };
  const between = (a, b) => { const id = a < b ? `${a},${b}` : `${b},${a}`; let i = seen.get(id); if (i === undefined) { const t = d(a) / (d(a) - d(b)); i = P.length / 3; seen.set(id, i); for (let k = 0; k < 3; k++) P.push(mix(pos[a * 3 + k], pos[b * 3 + k], t)); for (let k = 0; k < 4; k++) { N.push(Math.round(mix(nrm[a * 4 + k], nrm[b * 4 + k], t))); C.push(Math.round(mix(col[a * 4 + k], col[b * 4 + k], t))); } } return i; };
  for (let t = 0; t < idx.length; t += 3) {
    const v = [idx[t], idx[t + 1], idx[t + 2]], out = []; for (let e = 0; e < 3; e++) { const a = v[e], b = v[(e + 1) % 3]; if (d(a) >= 0) out.push(keep(a)); if (d(a) >= 0 !== d(b) >= 0) out.push(between(a, b)); }
    for (let k = 2; k < out.length; k++) I.push(out[0], out[k - 1], out[k]);
  }
  return geometry({ pos: new Float32Array(P), nrm: new Int8Array(N), col: new Uint8Array(C), idx: P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I) });
}

export function makeGarage({ kit, M, ute, scene, fetchFile }) {
  const SKIN = { lump: 0.45, freq: 0.36 }, FINE = { lump: 0.4, freq: 0.7 }, fine = clay({ lump: 0.4, freq: 0.7, round: true, rider: true }), made = {}, coming = {};
  const add = (name, to, mat = fine, swap) => { const m = new THREE.Mesh(kit.get(name, swap), mat); m.frustumCulled = false; to.add(m); return m; }, group = (to, at) => { const g = new THREE.Group(); if (at) g.position.set(...at); to.add(g); return g; };
  const flat = new THREE.PlaneGeometry(2, 2, 12, 12); flat.rotateX(-PI / 2); { const u = flat.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); }
  const shade = new THREE.Mesh(flat, shadowMaterial(null, 0.66)); shade.renderOrder = -3; shade.material.depthTest = false; shade.frustumCulled = false; shade.visible = false; shade.position.y = 0.055; scene.add(shade);

  function build(id, dark) {
    const c = carOf(id), own = nameOf(id), root = group(ute); root.visible = false; const halves = (c.cut === undefined ? [0] : [0, 1]).map(() => { const g = group(root); return { g, shell: group(g) }; }), last = halves[halves.length - 1], at = (z) => (c.cut === undefined || z < c.cut ? halves[0] : last);
    const body = c.walks || c.float !== undefined ? group(halves[0].shell) : halves[0].shell, front = M[own].pos.reduce((m, v, i) => (i % 3 === 2 ? max(m, -v) : m), 0), back = M[own].pos.reduce((m, v, i) => (i % 3 === 2 ? max(m, v) : m), 0), coat = makeCoat({ front, back, low: c.walks ? 1.1 : 0.55, high: c.walks ? 1 : 1.3, rows: c.rows, trim: c.trim }), skin = coat.mat(SKIN, undefined, 1, c.climb && c.climb['']), 
      dab = (name, to, at, swap, names = c.coat) => { const g = kit.get(name, swap), m = new THREE.Mesh(coated(g, names), coat.mat(FINE, at, 1, c.climb && c.climb[name.slice(own.length)])); m.frustumCulled = false; to.add(m); return m; }, /* a piece that can be painted. at: where its own middle is */
      whole = new THREE.Mesh(coated(kit.get(own), c.coat, c.trim), skin), wheels = (c.wheels || []).map(([x, z, r, fat, model, steers, rim]) => { const h = at(z), hub = group(h.g, [x, r, z]), w = c.rims ? dab(model, hub, [x, r, z], { hub: c.rims }, [c.rims]) : add(model, hub, fine), k = r / (model === 'wheel' ? 0.52 : 0.5); w.scale.set(k * fat, k, k); return { hub, w, x, y: r, z, r, up: 0, steers }; });
    whole.frustumCulled = false; body.add(whole); let split = null; const car = {
      id, c, coat, root, halves, wheels, body, mate: c.mate, driver: c.driver, mateIn: c.walks || c.float !== undefined ? body : at(c.mate[2]).shell, driverIn: c.walks || c.float !== undefined ? body : at(c.driver[2]).shell, shadow: dark, move: () => false, fleece: null, head: null, perch: null, front: 0, back: 0,
      seatFor: (on, z) => (on === 'head' ? car.head : c.walks || c.float !== undefined ? body : at(z).shell), surface: (on) => M[on === 'head' ? own + 'Head' : own],
      part(on) { // sawn in two, or whole again
        if (c.cut === undefined || on === !whole.visible) return; whole.visible = !on; if (on && !split) split = [-1, 1].map((s, i) => { const h = halves[i].shell, m = new THREE.Mesh(coated(saw(M[own], c.cut, s), c.coat, c.trim), skin), end = dab(own + 'Cut', h); m.frustumCulled = false; h.add(m); end.position.z = c.cut + s * 0.059; return [m, end]; });
        if (split) for (const l of split) for (const m of l) m.visible = on;
      },
    };
    if (MOVES[id]) car.move = MOVES[id]({ car, c, own, add, dab, group, fine, kit, body, root });
    const [px, py, pz] = c.perch; car.front = front; car.back = back; car.wide = min(1.5, max(0.75, M[own].pos.reduce((m, v, i) => (i % 3 ? m : max(m, abs(v))), 0), ...(c.wheels || []).map((w) => abs(w[0]) + max(0.28, 0.48 * w[2])))); car.perch = [px, py ?? (hit(M[own], [px, 9, pz], [0, -1, 0]) || { p: [0, 1.4] }).p[1], pz];
    car.fleece = new THREE.Mesh(fleece(M, M[own], { low: 0.95, keep: [c.mate, [c.driver[0], c.driver[1] + 0.6, c.driver[2]]] }), fine); car.fleece.frustumCulled = false; car.fleece.visible = false; body.add(car.fleece); return car;
  }
  function load(id) { // resolves once it's ready to drive
    if (made[id]) return Promise.resolve(made[id]); return (coming[id] ||= fetchFile(`rides/${id}.bin`).then((buf) => {
      for (const [k, m] of Object.entries(unpack(buf))) if (!M[k]) M[k] = m; const t = new THREE.DataTexture(new Uint8Array(buf, buf.byteLength - 65536, 65536), 256, 256, THREE.RedFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
      return (made[id] = build(id, t));
    }).catch((e) => { delete coming[id]; throw e; }));
  }
  return { load, made, shade, dress(car) { shade.material.uniforms.map.value = car.shadow; shade.scale.set(car.c.shade, 1, car.c.shade); } };
}

// ---------- the ones with moving parts ---------- s: { speed, steer, lean, up, brace, shock, party, look, dive, low, fun }. They return true when a foot lands
// four legs, a head on its neck, and a tail. beat: when each foot comes down (front left, front right, back left, back right)
const walker = ({ hip, front, wide, back, neck, tail, beat, stride = 0.5, brisk = 1, wild = 0 }) => ({ own, dab, group, body, car }) => {
  const legs = [[-wide, front], [wide, front], [-wide, back], [wide, back]].map(([x, z]) => { const g = group(car.halves[0].shell, [x, hip, z]); dab(own + 'Leg', g, [x, hip, z]); return g; }), head = group(body, neck), swish = group(body, tail); dab(own + 'Head', head, neck); dab(own + 'Tail', swish, tail); head.rotation.order = 'YXZ'; car.head = head; let phase = 0, yaw = 0, nod = 0, rear = 0, buck = -1, big = 1, calm = 2.2, was2 = 0;
  return (dt, t, s) => {
    const run = s.brace ? 0 : min(1, s.speed / 9), rate = s.speed > 0.4 && !s.brace ? (1.1 + run * 1.9) * brisk : 0, was = floor(phase * 2), air = s.up > 0.4 && !s.brace, show = s.fun > 0 && !wild ? sin((1.6 - s.fun) / 1.6 * PI) : 0; phase += rate * dt;
    /* wild: every few seconds it bucks, front feet up and then a big kick with the back ones. A bigger one when you press the button */
    let up = 0, kick = 0, lift = 0; if (wild) { const quiet = s.brace || air || s.dive > 0.05 || s.shock; if (s.fun > was2 + 0.5 && !quiet) { buck = 0; big = 1.45; } was2 = s.fun; if (buck >= 0) { buck += dt / (0.95 * big); if (buck > 1 || quiet) { buck = -1; calm = 2.4 + 2.2 * Math.random(); } } else if (rate && run > 0.4 && !quiet && (calm -= dt) < 0) { buck = 0; big = 0.85 + 0.25 * Math.random(); } if (buck >= 0) { up = sin(PI * clamp(buck / 0.40, 0, 1)); kick = sin(PI * clamp((buck - 0.30) / 0.62, 0, 1)); lift = sin(PI * buck) * big; } }
    const tilt = (0.24 * up - 0.42 * kick) * big, co = cos(tilt), si = sin(tilt);
    legs.forEach((g, i) => { const a = (phase + beat[i]) * 2 * PI, to = s.brace ? (i < 2 ? 0.13 : -0.13) + 0.035 * sin(t * 2.3 + (i % 2) * PI) /* standing still, feet a little apart */ : air ? (i < 2 ? mix(0.8, 1.4, s.dive) : -0.8) : kick > 0.02 && i > 1 ? mix(sin(a) * 0.4, -1.45, kick) : up > 0.02 && i < 2 ? 1.15 * up : show && i < 2 && rear ? 1.1 * show + 0.25 * sin(t * 14 + i * 3) : rate ? sin(a) * (0.14 + stride * run) : 0; g.rotation.x += (to - g.rotation.x) * ease(air ? 9 : 30, dt); g.position.y = hip + (air || !rate ? 0 : max(0, cos(a)) * 0.16 * run) ; if (wild) { const z = i < 2 ? front : back, d = hip * co - z * si + 0.32 * lift - hip; g.position.z = hip * si + z * co; g.position.y += max(i < 2 ? -0.16 : 0, d); } }); /* the hips go where the body goes */
    const bob = rate ? abs(sin(phase * 2 * PI + 0.6)) : 0; rear = brisk > 1 ? 1 : 0; body.position.y = bob * 0.12 * run + 0.02 * sin(t * 2.1) + 0.30 * show * rear + 0.32 * lift; body.rotation.set((rate ? 0.030 * run * sin(phase * 4 * PI) : 0) + 0.20 * show * rear + tilt, 0, s.brace ? 0.035 * sin(t * 2.3) : 0.022 * run * sin(phase * 2 * PI));
    const idle = 0.5 * sin(t * 0.7) * max(0, sin(t * 0.23)); yaw += ((s.look !== null ? clamp(s.look, -0.8, 0.8) : -s.steer * 1.1 + idle) * (1 - s.dive) - yaw) * ease(4, dt); nod += ((s.shock ? 0.35 : 0.05 * sin(t * 1.5) + 0.07 * sin(phase * 4 * PI + 1) * run + 0.42 * show * (1 - rear)) - 0.5 * s.dive + 0.30 * up - 0.45 * kick - nod) * ease(9, dt); head.rotation.set(nod, yaw, 0.04 * sin(t * 1.9));
    swish.rotation.set(-0.35 * run - 0.10 * sin(t * 2.3) - 1.3 * kick, 0, 0.42 * sin(t * 3.1) * (0.5 + 0.5 * sin(t * 0.9))); return !!rate && !air && floor(phase * 2) !== was;
  };
};
// a blue lamp and a red one. With the siren on they take turns to flash
const lamps = ({ own, add, car, group }, [x, y, z]) => { const two = [-0.44, 0.44].map((q, i) => { const g = group(car.halves[z < car.c.cut ? 0 : 1].shell, [x + q, y, z]), lit = clay({ lump: 0.4, freq: 0.7, round: true }); add(own + 'Lamp', g, lit, i ? undefined : { lampBlue: [236, 52, 40] }); return { g, lit }; }); let beat = 0, on = 0; return (dt, t, s) => { on += ((s.siren || s.party ? 1 : 0) - on) * ease(6, dt); beat += dt * (1.1 + 0.7 * on); two.forEach(({ g, lit }, i) => { const a = sin((beat + i * 0.5) * 2 * PI), k = max(0, a) * (0.45 + 0.55 * on); g.scale.set(1 + 0.26 * k, 0.86 + 0.50 * k, 1 + 0.26 * k); lit.uniforms.uGlow.value = on * smooth(a * 2.4 + 0.2) * 0.85; }); return false; }; };
const LIFT = [-0.42, 2.02, 1.72], RAM = [-0.42, 1.28, 1.02], REACH = [[0.13, 2.05, 0.62], [0.36, 1.50, 2.35], [0.72, 1.25, 4.30]]; // the crane: how far its arm tips up, how far it slides out, and how high the hook is
const DIG = [0.46, 1.46, -0.72], ELBOW = [0, 1.78, -1.62], WRIST = [0, -1.42, 0], POSES = [[0.62, 0.02, 0.02], [-0.10, 0.36, 0.30], [-0.34, 1.72, 1.70]], POSE = (v) => { const l = clamp(v, -1, 1), i = l < 0 ? 0 : 1, k = l < 0 ? l + 1 : l; return POSES[i].map((x, n) => mix(x, POSES[i + 1][n], k)); }; // how the arm bends when the bucket is on the ground, halfway, and up in the air
const MOVES = {
  cow: walker({ hip: 1.16, front: -0.66, wide: 0.38, back: 0.98, neck: [0, 1.66, -0.86], tail: [0, 1.80, 1.36], beat: [0, 0.5, 0.55, 0.05] }),
  unicorn: walker({ hip: 1.28, front: -0.62, wide: 0.29, back: 0.84, neck: [0, 1.72, -0.72], tail: [0, 1.82, 1.22], beat: [0, 0.5, 0.55, 0.05], stride: 0.62, brisk: 1.12 }),
  camel: walker({ hip: 1.36, front: -0.66, wide: 0.30, back: 0.88, neck: [0, 1.74, -0.92], tail: [0, 1.80, 1.18], beat: [0, 0.5, 0.08, 0.58], stride: 0.46, brisk: 0.86 }), // both legs on one side swing together, which is why camels roll about so much
  bull: walker({ hip: 1.16, front: -0.68, wide: 0.40, back: 0.98, neck: [0, 1.62, -0.92], tail: [0, 1.80, 1.36], beat: [0, 0.5, 0.55, 0.05], stride: 0.56, brisk: 1, wild: 1 }),
  dodgem({ own, add, car, group }) { // sparks crackle where the pole touches
    const at = group(car.halves[1].shell, [0, 3.66, 1.0]), star = add(own + 'Spark', at); return (dt, t, s) => { const n = floor(t * 11), k = sin(n * 12.9898) * 43758.5453, r = k - floor(k), on = s.fun > 0 || (s.speed > 1 && r < 0.42 + 0.5 * min(1, s.slide || 0)); at.visible = on; if (on) { at.rotation.set(r * 7, r * 40, 0); at.scale.setScalar(0.55 + 0.75 * r + (s.fun > 0 ? 0.5 : 0)); star.position.y = 0.03; } return false; };
  },
  fire(o) { const flash = lamps(o, [0, 2.50, -1.94]), up = o.group(o.car.halves[1].shell, [0.52, 2.44, 2.62]); o.add(o.own + 'Ladder', up); let k = 0; return (dt, t, s) => { flash(dt, t, s); k += ((s.fun > 0 ? 1 : s.party ? 0.55 + 0.35 * sin(t * 2.4) : 0) - k) * ease(4.5, dt); up.rotation.x = (0.95 * k + 0.004 * sin(t * 17) * min(1, s.speed / 9)) * (1 - s.dive); return false; }; }, // the ladder goes up when it shows off
  ambo: (o) => lamps(o, [0, 2.59, -0.62]), police: (o) => lamps(o, [0, 2.06, -0.06]),
  crane({ own, add, group, car }) { // lift says how high the hook goes. The arm tips up and slides out, and the hook swings on its rope. When it shows off, it lets the hook right down and winds it up again
    const shell = car.halves[1].shell, arm = group(shell, LIFT), tip = group(arm), end = group(shell), hang = group(end), hook = group(hang), rope = group(hang), tube = group(shell, RAM), ram = group(shell, RAM); arm.rotation.order = 'YXZ'; hang.rotation.order = 'ZXY'; add(own + 'Boom', arm); add(own + 'Tip', tip); add(own + 'Hook', hook); add(own + 'Rope', rope); add(own + 'Tube', tube); add(own + 'Ram', ram); car.arm = arm; car.bucket = hook;
    let lift = 0, yaw = 0, a = 0.3, out = 1, low = 2.2, sx = 0, sz = 0, vx = 0, vz = 0, was = 0, went = 0; const to = new THREE.Vector3(), v = new THREE.Vector3();
    return (dt, t, s) => {
      const p = s.fun > 0 ? 1 - s.fun / 1.6 : 0, down = p ? smooth(p / 0.28) * (1 - smooth((p - 0.52) / 0.46)) : 0, want = s.party && !p ? 0.45 + 0.45 * sin(t * 5) : s.lift || 0; lift += (want - lift) * ease(4.5, dt); const l = clamp(lift, -1, 1), i = l < 0 ? 0 : 1, k = l < 0 ? l + 1 : l, [A, E, H] = REACH[i].map((q, n) => mix(q, REACH[i + 1][n], k)), tuck = s.dive;
      a += (mix(mix(A, 0.16, down), 0.05, tuck) + 0.008 * sin(t * 1.4) - a) * ease(7, dt); out += (mix(low < 1.85 || down > 0 ? 2.05 : E, 0.35, tuck) - out) * ease(8, dt); low += (max(mix(mix(H, 0.80, down), 2.1, tuck), 2.05 * (1 - smooth((out - 1.55) / 0.35))) - low) * ease(9, dt); /* it reaches out past the bumper before the hook comes down */ const side = clamp(-0.40 * (s.swing || 0) - 0.10 * s.steer, clamp(-(a - 0.16) * 1.8, -0.4, 0), 0.4); yaw += (side * (1 - tuck) - yaw) * ease(4, dt); /* it can only swing over the cab once it's up high */
      arm.rotation.set(a, yaw, 0); tip.position.z = -2.4 - out; to.set(0, -0.02, -2.56 - out).applyEuler(arm.rotation).add(arm.position); end.position.copy(to); const long = max(0.30, to.y - 0.16 - low);
      const push = clamp((s.steer - was) / max(dt, 0.004), -6, 6), slow = clamp((s.speed - went) / max(dt, 0.004), -14, 14); was = s.steer; went = s.speed; vz += (-(9 / (0.7 + long)) * sz - 1.1 * vz + 0.30 * push + 0.5 * sin(t * 1.9)) * dt; vx += (-(9 / (0.7 + long)) * sx - 1.1 * vx + 0.10 * slow + 0.3 * sin(t * 1.3)) * dt; sz = clamp(sz + vz * dt, -0.45, 0.45) * (1 - 0.8 * tuck); sx = clamp(sx + vx * dt, low < 2 ? -0.03 : -0.35, 0.30) * (1 - 0.8 * tuck);
      hang.rotation.set(sx, 0, sz); rope.scale.y = long; hook.position.y = -long; v.set(0, -0.16, -1.15).applyEuler(arm.rotation).add(arm.position).sub(tube.position); const n = v.length(); for (const g of [tube, ram]) g.rotation.set(Math.asin(clamp(v.y / n, -1, 1)), atan2(-v.x, -v.z), 0, 'YXZ'); ram.scale.z = n; return false;
    };
  },
  hover({ own, add, group, body }) { // two big fans blow it along
    const fans = [-0.60, 0.60].map((x) => { const g = group(body, [x, 1.52, 2.0]); add(own + 'Fan', g); return g; }); let a = 0; return (dt, t, s) => { a += dt * (9 + s.speed * 1.6 + (s.fun > 0 ? 14 : 0)); fans.forEach((f, i) => { f.rotation.z = i ? a : -a; }); return false; };
  },
  ship({ add, group, body }) {
    const flames = [-0.92, 0.92].map((x) => { const g = group(body, [x, 0.70, 1.90]); add('flame', g).scale.setScalar(1.35); return g; }); return (dt, t, s) => { const go = min(1, s.speed / 9) + (s.fun > 0 ? 0.8 : 0); flames.forEach((f, i) => { f.scale.set(1, 1, 0.45 + 0.75 * go + 0.18 * sin(t * 31 + i * 2)); f.rotation.z = floor(t * 12 + i) * 1.3 % (PI * 2); }); return false; };
  },
  boat({ own, add, group, body, car, c }) { // the outboard swings round to steer, and tips right up out of the way when the boat dives into something
    const m = group(body, [0, 0.78, 2.58]); m.rotation.order = 'YXZ'; add(own + 'Motor', m); car.tow = group(body, c.river.pole); let turn = 0, tip = 0, up = 0, was = 0, push = 0; return (dt, t, s) => {
      push += ((dt > 0.002 ? clamp((s.speed - was) / dt, -12, 12) : 0) - push) * ease(4, dt); was = s.speed; const go = min(1, s.speed / 11), wet = s.brace ? 0 : 1 - s.dive; up += ((0.045 * go + 0.010 * push) - up) * ease(5, dt); /* the faster it goes, the higher its nose. It bobs about on the water */
      body.rotation.set(wet * (up + (0.016 + 0.012 * go) * sin(t * (1.9 + 1.6 * go)) + (s.fun > 0 ? 0.16 * abs(sin((1.6 - s.fun) / 1.6 * PI * 3)) * min(1, s.fun) : 0)), 0, wet * 0.026 * sin(t * 1.35 + 1)); body.position.y = wet * (0.030 * sin(t * 2.3) * (1 - 0.4 * go) + 0.04 * go + (s.fun > 0 ? 0.30 * abs(sin((1.6 - s.fun) / 1.6 * PI * 3)) * min(1, s.fun) : 0)); turn += (clamp(s.steer * 0.62, -0.62, 0.62) - turn) * ease(9, dt); tip += (s.dive - tip) * ease(8, dt); m.rotation.set(0.9 * tip + 0.012 * sin(t * 43) * min(1, 0.4 + s.speed / 9), turn, 0.010 * sin(t * 37)); return false; };
  },
  plane({ own, add, dab, group, body, car }) { // its wings lean on the air, and fold right back when it has to squeeze into something. Its wheels come down when it's standing still
    const PODS = [[1.95, -0.50, -1.70, 0.53], [4.15, -0.24, -0.22, 0.46]], fans = [], tuck = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, -1, 0))), lean = new THREE.Quaternion(), wings = [1, -1].map((side) => { const g = group(body, [side * 0.92, 1.16, 0]), w = group(g); w.scale.x = side; dab(own + 'Wing', w, [0.92, 1.16, 0]); for (const [x, y, z, r] of PODS) { const f = group(w, [x, y, z + 0.10]); f.scale.setScalar(r / 0.53); add(own + 'Fan', f); fans.push(f); } return g; }), gear = add(own + 'Gear', body); let a = 0, fold = 0, flap = 0, roll = 0, down = 1, spin = 0;
    return (dt, t, s) => {
      const p = s.fun > 0 ? 1 - s.fun / 1.6 : 0; spin += dt * (s.sky ? 15 : 5 + (s.fun > 0 ? 12 : 0)); fans.forEach((f, i) => { f.rotation.z = spin + i; });
      fold += (s.dive - fold) * ease(12, dt); flap += ((s.party ? 0.34 * sin(t * 7) : s.sky ? 0.045 + 0.022 * sin(t * 2.1) + 0.05 * abs(s.steer) : 0.012 * sin(t * 1.7)) - flap) * ease(9, dt); a = flap * (1 - fold); wings.forEach((g, i) => { g.rotation.set(0, 0, a); lean.copy(g.quaternion).slerp(tuck, smooth(fold)); if (i) lean.set(lean.x, -lean.y, -lean.z, lean.w); g.quaternion.copy(lean); g.position.y = 1.16 + 1.4 * smooth(fold); }); /* folded: swept right back, flat against its sides, like a bird's */
      roll = s.sky && p ? smooth(p / 0.86) * 2 * PI * (s.spin || 1) : 0; body.rotation.z = roll; body.position.set(1.75 * sin(roll), 1.75 * (1 - cos(roll)) + (roll ? 4.6 * sin(min(1, p / 0.9) * PI) : 0), 0); /* over it rolls, a bit higher up, so its wing doesn't brush the trees */ down += ((s.sky ? 0 : 1) - down) * ease(3, dt); gear.visible = down > 0.03; gear.position.y = 0.55 * (1 - down); gear.scale.y = max(0.05, down); return false;
    };
  },
  digger({ c, own, add, dab, group, fine, root, car }) { // the player moves the arm: lift says how high. When it shows off it reaches down and scoops. The tracks are lots of little shoes going round and round
    const arm = group(car.halves[0].shell, DIG), elbow = group(arm, ELBOW), wrist = group(elbow, WRIST); dab(own + 'Boom', arm, DIG); dab(own + 'Dipper', elbow, DIG.map((v, i) => v + ELBOW[i])); add(own + 'Bucket', wrist); let lift = 0, swing = 0, a = 0, b = 0, w = 0, run = 0; car.arm = arm; car.bucket = wrist;
    const N = 26, L = 1.32, R = 0.345, round = 2 * PI * R + 4 * L, shoe = add(own + 'Pad', root).geometry; root.children.pop(); const pads = [0, 1].map((h) => { const m = new THREE.InstancedMesh(shoe, fine, N * 2); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); car.halves[h].g.add(m); return m; }), o = new THREE.Object3D();
    return (dt, t, s) => {
      run += s.speed * dt; const k = min(1, s.speed / 9), tuck = s.dive, p = s.fun > 0 ? 1 - s.fun / 1.6 : 0, down = p ? smooth(p / 0.26) * (1 - smooth((p - 0.56) / 0.40)) : 0, curl = p ? smooth((p - 0.28) / 0.30) * (1 - smooth((p - 0.86) / 0.14)) : 0, e = ease(9, dt);
      const want = s.party && !p ? 0.5 + 0.5 * sin(t * 6) : s.lift || 0; lift += (want - lift) * ease(5.5, dt); swing += ((s.swing || 0) - swing) * ease(5, dt); const [A, B, W] = POSE(mix(lift, -1, down) * (1 - tuck));
      a += (A + 0.03 * sin(t * 1.3) + 0.02 * k * sin(t * 9) + 0.30 * tuck - a) * ease(14, dt); b += (B + 0.04 * sin(t * 1.3 + 1) + 0.5 * tuck - b) * ease(14, dt); w += (W + 0.04 * sin(t * 1.7) + 0.95 * curl - w) * e; arm.rotation.set(-a, -s.steer * 0.35 - 0.42 * swing, 0); elbow.rotation.x = b; wrist.rotation.x = -w; const n = [0, 0];
      for (let i = 0; i < N * 2; i++) { let d = ((i % N) / N * round - run) % round; if (d < 0) d += round; let y, z, r; if (d < 2 * L) { y = 2 * R; z = L - d; r = 0; } else if (d < 2 * L + PI * R) { const q = (d - 2 * L) / R; y = R + R * cos(q); z = -L - R * sin(q); r = q; } else if (d < 4 * L + PI * R) { y = 0; z = -L + d - 2 * L - PI * R; r = PI; } else { const q = (d - 4 * L - PI * R) / R; y = R - R * cos(q); z = L + R * sin(q); r = PI + q; }
        const h = z < c.cut ? 0 : 1; o.position.set(i < N ? -0.82 : 0.82, y + 0.075, z); o.rotation.set(r, 0, 0); o.updateMatrix(); pads[h].setMatrixAt(n[h]++, o.matrix); }
      pads.forEach((m, h) => { m.count = n[h]; m.instanceMatrix.needsUpdate = true; }); return false;
    };
  },
};
