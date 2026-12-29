// What happens in the jungle. The ground breathes, because it's a giant crocodile, fast asleep. Its tail swishes across the road, it sneezes hats off, trees get up and
// walk across, and at the end there's its face, with the treasure on its nose. The moon is a cat, asleep as well. Nobody loses here either.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, shared, SUN_DIR } from './clay.js';
import { LIGHT, JUNGLE_SHADOWS } from './baked.js';
import { roadX, LOOP, CHEST } from './world.js';
import { TREES, SNEEZES, TAILS, NOSE } from './jungle.js';
import { dye } from './garden.js';
import * as sound from './sound.js';

const { min, max, abs, sin, cos, exp, floor, atan2, PI, random, hypot } = Math, END = LOOP * 2 + CHEST;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - exp(-r * dt), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const RISE = 2.1; // how high the treasure stands, on its nose

export function buildWild({ scene, M, blob, sheet, geo, G, act, X, Z, seen, camera, next, onward, met }) {
  const root = new THREE.Group(); scene.add(root);
  const soft = clay({ lump: 0.42, freq: 0.55, round: true }), hide = clay({ lump: 0.5, freq: 0.13, round: true });
  const mesh = (g, mat, parent) => { const m = new THREE.Mesh(typeof g === 'string' ? geometry(M[g]) : g, mat); if (typeof g === 'string') m.name = g; m.frustumCulled = false; parent.add(m); return m; };
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2); const many = (g, mat, n, parent = root) => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; parent.add(m); return m; };
  const shade = (name) => { const h = JUNGLE_SHADOWS[name], N = 12, g = new THREE.PlaneGeometry(h * 2, h * 2, N, N), i = Object.keys(JUNGLE_SHADOWS).indexOf(name), u = g.attributes.uv; g.rotateX(-PI / 2); for (let j = 0; j < u.count; j++) u.setXY(j, (i % 4 + u.getX(j)) / 4, (3 - floor(i / 4) + u.getY(j)) / 4); const m = mesh(g, shadowMaterial(sheet, 0.6), root); m.position.y = 0.06; m.renderOrder = -4; return m; };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), s4 = V(), tmp = V(), aim = V(), job = () => G.mode === 'collect', odd = (n, k) => { const v = sin(n * 91.7 + k * 47.3) * 9301.7; return v - floor(v); };
  const place = (m, i, x, y, z, k, rx = 0, ry = 0, rz = 0) => m.setMatrixAt(i, m4.compose(tmp.set(x, y, z), q4.setFromEuler(e3.set(rx, ry, rz)), s4.set(k, k, k)));

  // ---------- loose leaves, for when things get shaken or blown about ----------
  const LEAVES = 44, leafMesh = ['#46a04a', '#7dc84c'].map((c) => many(geometry(dye(M.jungleLeafFar, 'jungle', c)), soft, LEAVES / 2)), leaves = Array.from({ length: LEAVES }, () => ({ t: 9, life: 1 }));
  function shed(n, x, y, z, wide, v, vz = 0) { for (const l of leaves) { if (!n) break; if (l.t < l.life) continue; n--; const a = random() * 6.283; Object.assign(l, { t: 0, life: 1.1 + random() * 0.8, x: x + (random() - 0.5) * wide, y: y + (random() - 0.5) * wide * 0.6, z: z + (random() - 0.5) * 2, vx: cos(a) * v, vy: v * (0.3 + random() * 0.7), vz: sin(a) * v + vz, r: random() * 6, w: (random() - 0.5) * 12, k: 0.32 + random() * 0.3, fall: vz ? 1.5 : 7 }); } }
  function stepLeaves(dt) { const c = [0, 0]; leaves.forEach((l, i) => { l.t += dt; if (l.t >= l.life) return; l.vy -= l.fall * dt; l.vx *= exp(-0.8 * dt); l.x += l.vx * dt; l.y = max(0.1, l.y + l.vy * dt); l.z += l.vz * dt; l.r += l.w * dt; const j = i % 2; place(leafMesh[j], c[j]++, l.x, l.y, l.z, l.k * min(1, l.t * 8, (l.life - l.t) * 4), l.r, l.r * 0.7, l.r * 0.4); }); leafMesh.forEach((m, j) => { m.count = c[j]; m.visible = c[j] > 0; m.instanceMatrix.needsUpdate = true; }); }

  // ---------- breathing ----------
  const lungs = { p: 0, swell: 0, wind: 0 }; let blow = null;
  function breathe(dt) {
    const was = lungs.p % 1; lungs.p += dt / 6.8; const k = lungs.p % 1, v = k < 0.42 ? smooth(k / 0.42) : 1 - smooth((k - 0.50) / 0.42), left = END - G.run, still = G.mode === 'title' ? 0.35 : smooth((170 - left) / 95), loud = G.mode === 'title' ? 0.35 : 0.35 + 0.65 * smooth((190 - left) / 150);
    if (!(blow && blow.big > 0) && face.wake < 0.2) { if (k < was) sound.snore(true, loud); if (was < 0.5 && k >= 0.5) sound.snore(false, loud); }
    const to = blow ? blow.big : 0; lungs.swell += (to - lungs.swell) * ease(to > lungs.swell ? 3 : 9, dt); lungs.wind += ((blow ? blow.wind : 0) - lungs.wind) * ease(blow && blow.wind > 0 ? 14 : 3, dt);
    shared.uHeave.value.set((0.75 + 1.75 * v) * (1 - 0.80 * still) + 1.5 * lungs.swell, 0, 0.0028, lungs.wind * (1 + 0.13 * sin(shared.uTime.value * 11)));
  }

  // ---------- trees that get up and walk ----------
  const TALL = 1.12, REACH = -1.7, makeTree = (size, coat) => { // coat: another colour of leaves
    const g = new THREE.Group(), body = new THREE.Group(); root.add(g); g.scale.setScalar(size); g.add(body); const skin = (n, parent) => mesh(geometry(coat ? coat(M[n]) : M[n]), soft, parent), whole = [skin('walker', body)], rough = [skin('walkerFar', body)]; /* rough: a lighter copy, for while it's still far away */ const face = new THREE.Group(); face.position.set(0, 2.9, 0.93); body.add(face); const eyes = mesh('walkerEyes', soft, face), lids = mesh('walkerLids', soft, face), lids2 = mesh('walkerLidsFar', soft, face), legs = [-0.5, 0.5].map((x) => { const l = mesh('walkerLeg', soft, g); l.position.x = x; return l; });
    const arms = [-1, 1].map((s) => { const a = new THREE.Group(); body.add(a); whole.push(skin('walkerArm', a)); rough.push(skin('walkerArmFar', a)); a.position.set(s * 0.82, 2.95, 0.15); a.rotation.y = s < 0 ? PI : 0; return a; }); return { g, body, eyes, lids, lids2, legs, arms, whole, rough, size, shade: shade('walker'), up: 0, vu: 0, eye: 0, raise: [0, 0] };
  };
  const rosy = (m) => { const col = m.col.slice(); for (let i = 0; i < col.length; i += 4) { const [r, g, b] = [col[i], col[i + 1], col[i + 2]]; if (g > r * 1.15 && g > 110) { const t = clamp((r - 40) / 75, 0, 1); col[i] = mix(214, 255, t); col[i + 1] = mix(96, 146, t); col[i + 2] = mix(190, 214, t); } } return { ...m, col }; }; // the little one is pink
  const mum = makeTree(TALL, null), kid = makeTree(0.52, rosy); let walk = null;
  // the big one holds out three gold coins as it comes, so it's plain what it wants
  const gift = new THREE.Group(), gold = clay({ lump: 0.5, freq: 0.62, glow: 0.10 }); root.add(gift); [[0, 0.52, 0], [-0.52, 0.12, 0.16], [0.52, 0.12, 0.10]].forEach(([x, y, z], i) => { const m = mesh(geo.coin, gold, gift); m.position.set(x, y, z); m.rotation.z = [0, 0.35, -0.35][i]; }); let given = 0;
  function pose(T, x, z, y, yaw, moving, stride, awake, dt, t, lift) { // lift: which arm goes up, and how far
    T.vu += (((awake ? 1 : 0) - T.up) * 150 - T.vu * 11) * dt; T.up += T.vu * dt; T.eye += ((awake ? 1 : 0) - T.eye) * ease(11, dt); const sq = clamp(T.vu * 0.035, -0.12, 0.12), blink = sin(t * 0.9 + T.size * 9) > 0.988;
    T.g.position.set(x, y, z); T.g.rotation.y = yaw; T.body.position.y = T.up + 0.10 * abs(sin(stride)) * moving; T.body.rotation.z = 0.09 * sin(stride) * moving + 0.02 * sin(t * 1.1); T.body.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    T.eyes.visible = T.eye > 0.15 && !blink; T.eyes.scale.set(1, max(0.12, T.eye), 1); T.lids2.visible = !T.eyes.visible && T.far; T.lids.visible = !T.eyes.visible && !T.far; for (const m of T.whole) m.visible = !T.far; for (const m of T.rough) m.visible = T.far; T.legs.forEach((l, i) => { const a = stride + i * PI; l.position.y = T.up + max(0, cos(a)) * 0.22 * moving; l.rotation.x = sin(a) * 0.55 * moving; l.visible = T.up > 0.05; });
    T.arms.forEach((a, i) => { const to = lift && lift[0] === (i ? 1 : -1) ? lift[1] : 0; T.raise[i] += (to - T.raise[i]) * ease(12, dt); a.rotation.z = -1.25 + 0.25 * sin(stride + i * PI) * moving + T.raise[i]; }); T.shade.position.set(x, 0.06, z); T.shade.scale.setScalar(T.size * (1 - min(0.5, y * 0.08)));
  }
  function stepTree(dt, t) {
    const g = G.mode === 'title' ? null : next(TREES, 26), on = !!g && abs(g.at - G.run) < seen(); for (const T of [mum, kid]) T.g.visible = T.shade.visible = on; if (!on) { walk = null; given = 0; gift.visible = false; return; }
    if (!walk || walk.g !== g) { walk = { g, o: -11, y: 0, vy: 0, how: null, five: false, said: false, stride: 0, f: G.f, calm: 0, aside: 0 }; for (const T of [mum, kid]) { T.up = T.vu = T.eye = 0; } }
    const D = g.dir, u = (G.run - g.at) * G.f, tb = -u / max(G.speed, 4), awake = u > -54 || walk.said; if (awake && !walk.said) { walk.said = true; sound.stretch(); }
    if (walk.f !== G.f && !(G.turn > 0)) { walk.f = G.f; if (abs(u) > 7) { walk.how = null; walk.five = false; } }
    let v = 0; if (walk.how === 'bump') v = clamp((walk.aside - walk.o) * 9, -15, 15); else if (mum.up > 0.8) v = G.f < 0 || u > 6 ? (walk.o < 12.5 ? 2.4 : 0) : u < -6.5 ? clamp((REACH - walk.o) / max(tb - 0.6, 0.15), 0, 3.6) : 0; walk.o += v * dt; walk.stride += (2 + min(9, abs(v)) * 2.2) * dt * (abs(v) > 0.05 ? 1 : 0);
    const me = D * G.o, free = me > walk.o + 2.3 || me < walk.o - 5.6, open = onward() && !G.tall && (!met.has(g) || walk.five); walk.calm = max(0, (walk.calm || 0) - dt);
    if (!walk.how && u > -5) { walk.how = 'pass'; if (free && open && !walk.five) act.count('dodge'); }
    if (!job() && walk.how === 'pass' && free && open && !walk.five && u < -1) { walk.five = true; met.add(g); } // when they're only driving, the one in the tray reaches out all by itself
    // Trees are solid: drive into one and you bounce back off it. Then it hops out of the way, so nobody is ever stuck
    if (awake && !G.sky) [[0, 0, G.tall ? 2.7 : 2.15], [-3.5, 1.1, G.tall ? 2.3 : 1.7]].forEach(([dx, near, wide]) => { const gap = me - (walk.o + dx), front = -3.6 - near * G.f - (G.tall ? 0.6 : 0), side = gap < 0 ? -1 : 1; if (abs(gap) >= wide || walk.y > 2 || u < front || u > 2.4) return;
      if (u > -1.6) { G.o += D * side * (wide - abs(gap)) * ease(16, dt); if (G.vo * D * side < 0) G.vo = 0; return; } // alongside already: only nudged over
      if (walk.calm > 0) return; walk.calm = 0.7; walk.how = 'bump'; walk.five = false; walk.aside = G.f < 0 ? max(walk.o, me + 8) : min(walk.o - 2, me - 4.6); walk.vy = 7.5; mum.vu -= 7; kid.vu -= 7; act.bump(); shed(16, X(g.at) + D * walk.o, 4.6, Z(g.at) + 1.5 * G.f, 4, 4); if (!met.has(g)) act.spill(); met.add(g); sound.giggle(); act.count('bump'); });
    if (walk.vy || walk.y > 0) { walk.vy -= 25 * dt; walk.y += walk.vy * dt; if (walk.y <= 0) { walk.y = walk.vy = 0; mum.vu -= 5; kid.vu -= 5; sound.thud(); } }
    if (walk.five && !walk.done && u > -0.8) { walk.done = true; act.hand(aim); shed(9, aim.x, aim.y, aim.z, 0.8, 3.4); sound.clap(); act.treat(gift.position, 3); act.party(1.1); act.count('five'); mum.vu += 6; kid.vu += 7; }
    mum.far = kid.far = abs(u) > 58; const moving = clamp(abs(v), 0, 1), near = smooth((u + 26) / 16) * (u < 5 ? 1 : 0), yaw = D * mix(0.95, 0.12, near) * (moving || near ? 1 : 0.3), offer = awake && mum.up > 0.6 && u < 1.6 && !G.tall && onward() && walk.how !== 'bump', wave = offer ? [D, walk.five && u > -3.4 ? 0.36 : 1.15 + 0.12 * sin(t * 8)] : u > 0 && u < 14 ? [D, 1.7 + 0.35 * sin(t * 9)] : null, x = X(g.at) + D * walk.o, z = Z(g.at);
    pose(mum, x, z, walk.y, yaw, moving, walk.stride, awake, dt, t, wave); const held = offer && !walk.done && (walk.five || !met.has(g)); given += ((held ? 1 : 0) - given) * ease(held ? 9 : 30, dt); gift.visible = given > 0.03; if (gift.visible) { const h = mum.arms[D > 0 ? 1 : 0]; h.updateWorldMatrix(true, false); h.localToWorld(gift.position.set(2.0, 1.25, 0)); gift.position.y += 0.35; gift.position.z += 0.65; gift.rotation.set(0, 0.5 * sin(t * 2.2), 0.05 * sin(t * 3)); gift.scale.setScalar(1.5 * given); } const o2 = walk.o - 3.5, busy = walk.o > -10.9 ? moving : 0; pose(kid, X(g.at) + D * o2, z + 1.1, walk.y * 0.8 + 0.22 * abs(sin(walk.stride * 1.9)) * busy, yaw, busy, walk.stride * 1.9, awake && u > -48, dt, t + 1, u > -20 && u < 14 ? [D, 1.6 + 0.4 * sin(t * 11)] : null);
  }

  const lean = (T) => { T.vu -= 7; shed(5, T.g.position.x, 4.6 * T.size, T.g.position.z + 1, 3 * T.size, 3); }; // the baby dinosaur ran into it

  const spine = Array.from({ length: 9 }, () => ({ x: 0, y: 0, z: 0 })); // where the tail is, from its root to its tip

  // ---------- the tail ----------
  const bend = [V(), V(), V(), V()], tail = new THREE.Group(); root.add(tail); mesh('crocTail', clay({ lump: 0.5, freq: 0.3, round: true, neck: bend }), tail); const SPOTS = 9, under = many(flat, shadowMaterial(blob, 0.62), SPOTS); under.renderOrder = -3; const ROOT = 17.5; let lash = null; const at = V();
  function stepTail(dt, t) {
    const q = G.mode === 'title' ? null : next(TAILS, 26), on = !!q && abs(q.at - G.run) < seen(); tail.visible = under.visible = on; if (!on) { lash = null; return; }
    if (!lash || lash.q !== q) lash = { q, how: null, phi: 1.1, h: 1.2, jump: false, n: 0 }; const S = q.side, u = (G.run - q.at) * G.f, tb = -u / max(G.speed, 4), live = onward() && !lash.how && !met.has(q), T0 = 0.55, reach = 17.8; if (lash.jump && live) act.hang(tb);
    let phi = (lash.how ? -1 : 1) * (1.10 + 0.10 * sin(t * 1.3)), h = 1.1 + 0.45 * sin(t * 1.9), rate = 4, arch = 3.2; const over = S * G.o > -1.7;
    if (live && tb < 3.6 && tb > T0) { const a = (3.6 - tb) * 2.75; phi = 1.0 - 0.42 * (0.5 - 0.5 * cos(a)); h = 5.0 + 0.5 * sin(a); arch = 6.4; rate = 7; const n = floor(a / PI); if (n > lash.n) { lash.n = n; if (n % 2) sound.swoosh(0.5); } } // up it goes, wagging, so everyone sees it coming
    else if ((live || lash.how) && tb <= T0 && tb > -T0) { if (!lash.sung) { lash.sung = true; sound.swoosh(1); } const k = (T0 - tb) / (2 * T0); phi = mix(1.0, -1.0, smooth(k)); h = mix(4.4, G.tall ? 0.9 : job() && (over || lash.jump) ? 2.75 : 1.35, smooth(k * 2.6)); arch = 4.6; rate = 40; }
    if (live && G.tall && tb < 0.36) { if (!lash.leap) { lash.leap = true; act.hop(6.6); } }
    if (live && tb < 0.03) { met.add(q); // here it comes!
      if (G.tall) lash.how = 'over'; else if (lash.jump) { lash.how = 'over'; act.mateHead(aim); act.treat(aim.setY(aim.y - 1), 3); act.party(1.2); act.count('over'); } else if (over) { lash.how = 'swish'; G.whirl = 1.5; act.spill(); act.hop(4.6); act.slow(5, 1.0); G.shock = 1.3; sound.boing(); sound.whee(); act.count('swish'); } else { lash.how = 'miss'; act.count('missed'); } }
    const a = ease(rate, dt); lash.phi += (phi - lash.phi) * a; lash.h += (h - lash.h) * a; lash.arch = (lash.arch ?? arch) + (arch - (lash.arch ?? arch)) * ease(rate, dt); const P = lash.phi, wag = 0.10 * sin(t * 2.1);
    tail.position.set(X(q.at) + S * ROOT, 0, Z(q.at)); tail.rotation.y = S * PI / 2; bend[0].set(0, -0.2, 0); bend[1].set(S * sin(P * 0.35) * reach * 0.3, lash.arch, -cos(P * 0.35) * reach * 0.3); bend[2].set(S * sin(P * 0.75 + wag) * reach * 0.72, lash.arch * 0.75 + lash.h * 0.4, -cos(P * 0.75 + wag) * reach * 0.72); bend[3].set(S * sin(P) * reach, lash.h, -cos(P) * reach);
    for (let i = 0; i < SPOTS; i++) { const k = (i + 0.5) / SPOTS, j = 1 - k, w = spine[i]; at.set(0, 0, 0).addScaledVector(bend[0], j * j * j).addScaledVector(bend[1], 3 * j * j * k).addScaledVector(bend[2], 3 * j * k * k).addScaledVector(bend[3], k * k * k); const wx = tail.position.x + S * at.z, wz = tail.position.z - S * at.x, d = at.y / LIGHT[1], r = mix(4.2, 2.0, k) * (1 + at.y * 0.05); w.x = wx; w.y = at.y; w.z = wz; under.setMatrixAt(i, m4.compose(tmp.set(wx - LIGHT[0] * d * 0.6, 0.075, wz - LIGHT[2] * d * 0.6), q4.identity(), s4.set(r, 1, r))); } under.instanceMatrix.needsUpdate = true;
  }

  // ---------- ah... ah... CHOO! ----------
  const puff = new THREE.Group(); root.add(puff); const curls = [[-1.1, 0.9, 1.0], [1.2, 0.5, 0.85], [0.1, -0.6, 1.1], [0.2, 1.9, 0.7]].map(([x, y, k]) => { const m = mesh('curl', clay({ lump: 0.4, freq: 0.6, round: true, glow: 0.16 }), puff); m.position.set(x, y, 0); m.scale.setScalar(k); return m; }), gustShade = mesh(flat, shadowMaterial(blob, 0.7), root); gustShade.renderOrder = -3; gustShade.position.y = 0.07;
  const hat = mesh(geo.hatBush, soft, root), off = { t: 9 };
  function stepSneeze(dt, t) {
    const q = G.mode === 'title' ? null : next(SNEEZES, 24); hat.visible = off.t < 2; if (hat.visible) { const a = (off.t += dt), k = min(1, a / 1.7); hat.position.set(off.x + off.s * 4.5 * k, off.y + 5.5 * a - 2.2 * a * a, off.z + (4 + 9 * a) * a); hat.rotation.set(a * 5, a * 7, a * 3); hat.scale.setScalar(min(1, (2 - a) * 4)); }
    if (!q || abs(q.at - G.run) > 110) { blow = null; puff.visible = gustShade.visible = false; return; }
    if (!blow || blow.q !== q) blow = { q, n: 0, big: 0, wind: 0, how: null, held: false, lock: null, t: 0 }; const b = blow, tb = (q.at - G.run) / max(G.speed, 4), live = onward() && !b.how && !met.has(q);
    if (live) {
      for (const [n, at, big] of [[1, 5.0, 0.35], [2, 3.9, 0.65], [3, 2.8, 1]]) if (tb < at && b.n < n) { b.n = n; b.big = big; b.wind = -0.35 * n; sound.ah(n); }
      if (tb < 1.55 && b.n === 3) { b.n = 4; b.big = 0; b.wind = 1.5; b.t = 0; G.quake = 1; sound.choo(); moon.wake = 3; b.lock = clamp(G.o + G.vo * 0.15, -6, 6); }
      if (b.n < 4 && b.n > 1 && random() < dt * 9 * b.n) shed(1, X(G.run + 8) + (random() - 0.5) * 22, 2 + random() * 4, Z(G.run + 4 + random() * 16), 1, 0.6, -13); // sucked up towards its nose
      if (b.n === 4 && tb < 0.02) { b.how = G.tall ? 'pass' : abs(G.o - b.lock) > 2.7 ? 'miss' : b.held ? 'held' : 'blown'; met.add(q);
        if (b.how === 'held') { act.mateHead(aim); act.treat(aim.setY(aim.y + 0.8), 3); act.party(1.2); sound.giggle(); act.count('held'); }
        else if (b.how === 'blown') { act.mateHead(aim); G.shock = 1.4; act.slow(5, 0.9); shed(8, aim.x, aim.y, aim.z, 2, 3); sound.oops(); if (G.hat) { hat.geometry = geo[G.hat]; Object.assign(off, { t: 0, x: aim.x, y: aim.y, z: aim.z, s: G.o > 0 ? -1 : 1 }); G.hat = null; G.lost = true; act.count('hat'); } else act.count('blown'); } else act.count('miss'); }
    } else if (!b.how && b.n < 4) { b.n = 0; b.big = b.wind = 0; }
    if (b.n === 4) { b.t += dt; b.wind = 1.5 * exp(-max(0, b.t - 0.9) * 2.4); if (b.t < 1.5) for (let i = 0; i < 2; i++) if (random() < 0.55) { const d = 34 + random() * 14; shed(1, X(G.run + d) + (random() - 0.5) * 26, 1 + random() * 5, Z(G.run + d), 1, 1.2, 30 + random() * 10); } }
    const d = b.n === 4 ? (b.how ? b.t0 = (b.t0 ?? 0) - dt * 34 : tb * (max(G.speed, 4) + 24)) : 99; puff.visible = gustShade.visible = b.n === 4 && d > -22 && d < 60 && b.lock !== null; if (!puff.visible) return; // a whirl of wind rolls down the road
    const s = G.run + d, k = min(1, b.t * 5); puff.position.set(X(s) + b.lock, 1.75 + 0.15 * sin(t * 17), Z(s)); puff.scale.setScalar(1.25 * k); curls.forEach((c, i) => { c.rotation.z = -t * (9 + i * 2) + i; }); gustShade.position.x = puff.position.x; gustShade.position.z = puff.position.z; gustShade.scale.set(5 * k, 1, 3.4 * k); if (random() < dt * 26) shed(1, puff.position.x, 1.6, puff.position.z, 3, 2, 20);
  }

  // ---------- its face ----------
  const face = { wake: 0, look: [0, 0], lids: [0.42, 0.42] }, head = new THREE.Group(); root.add(head); const near = mesh('crocFace', hide, head), afar = mesh('crocFaceFar', hide, head), faceShade = shade('crocFace'), SHUT = 0.46, eyeMat = clay({ lump: 0.18, freq: 0.3, round: true, glow: 0.06 });
  const EYE = ['crocEye', 'crocLid', 'crocEyeFar', 'crocLidFar'].map((n) => geometry(M[n])), eyes = [-5.1, 5.1].map((x) => { const g = new THREE.Group(); g.position.set(x, 6.7, -4.6); head.add(g); const ball = mesh('crocEye', eyeMat, g), lid = mesh('crocLid', hide, g); ball.rotation.order = 'YXZ'; return { g, ball, lid, open: 0, v: 0 }; });
  const zeds = many(geometry(M.zed), clay({ lump: 0.4, freq: 0.6, round: true, glow: 0.22 }), 3);
  function stepFace(dt, t) {
    const left = END - G.run, on = G.mode !== 'title' && left < seen(); head.visible = faceShade.visible = zeds.visible = on; if (!on) { face.wake = 0; return; }
    const x = X(END), z = Z(END) - NOSE, c = G.chestT || 0, S = G.stage; near.visible = left < 90; afar.visible = !near.visible; for (const e of eyes) { e.ball.geometry = EYE[near.visible ? 0 : 2]; e.lid.geometry = EYE[near.visible ? 1 : 3]; } head.position.set(x, 0, z); faceShade.position.set(x, 0.06, z); head.scale.set(1, 1 + 0.018 * sin(lungs.p * 2 * PI - 0.6), 1);
    let a = 0, b = 0; if (S === 'go') a = left < 46 && left > 27 ? 0.34 : 0; // a sly peep as they come up
    else if (S === 'chest') a = c > 2 && c % 4 > 2.9 ? 0.3 : 0; else if (S === 'open') { a = c < 0.8 ? 0 : 1; if (c > 2.05 && c < 2.4) a = 0; if (c > 0.8 && c < 0.8 + dt * 1.5) sound.creak(); if (c > 2.05 && c < 2.05 + dt * 1.5) sound.wink(); } // one enormous eye opens... and winks
    else if (S === 'end') { const w = (c + 0.6) % 5; a = w > 4.4 && w < 4.7 ? 0 : 0.85; if (w > 4.4 && w - dt <= 4.4) sound.wink(); } else if (S === 'leap') { a = c < 2.7 ? 1 : 0; b = c < 2.6 ? 1 : 0; }
    const up = S === 'open' ? c > 0.7 : S === 'end' || (S === 'leap' && c < 2.7); face.wake += ((up ? 1 : 0) - face.wake) * ease(5, dt); if (S === 'open' && c > 0.6 && !face.told) { face.told = true; moon.wake = 6; } if (S === 'go') face.told = false;
    aim.set(X(G.run) + G.o, 1.6, Z(G.run)); eyes.forEach((e, i) => { const to = i ? a : b; /* the one that winks is the one the lid of the chest doesn't hide */ e.v += ((to - e.open) * 190 - e.v * 22) * dt; e.open += e.v * dt; e.lid.rotation.x = mix(SHUT, -0.72, clamp(e.open, 0, 1.1)); const dx = aim.x - (x + e.g.position.x), dy = aim.y - 6.7, dz = aim.z - (z - 4.6), yaw = clamp(atan2(dx, dz), -0.45, 0.45), pitch = clamp(-atan2(dy, hypot(dx, dz)), -0.2, 0.26), k = ease(6, dt); e.ball.rotation.y += (yaw - e.ball.rotation.y) * k; e.ball.rotation.x += (pitch - e.ball.rotation.x) * k; });
    for (let i = 0; i < 3; i++) { const k = (t / 5.4 + i / 3) % 1, big = smooth(k * 5) * smooth((1 - k) * 4) * (1 - face.wake) * (0.8 + 1.7 * k); place(zeds, i, x + 8.6 + 3.2 * k + 0.7 * sin(k * 9 + i), 9.4 + 9 * k, z - 3 + 2 * k, big, 0, 0.25 * sin(t + i), 0.22 * sin(t * 1.4 + i * 2)); } zeds.instanceMatrix.needsUpdate = true;
  }

  // ---------- the moon ----------
  const glow = clay({ backdrop: true, up: true, round: true, lump: 0.07, freq: 0.3, haze: 0, glow: 0.13 }), moon = { wake: 0, next: 9, flick: 0 }, cat = new THREE.Group(); root.add(cat); const furry = ['moonCat', 'moonShut', 'moonOpen', 'moonTail'].map((n) => { const m = mesh(n, glow, cat); m.renderOrder = -9.5; return m; }), [, shut, open, swing] = furry; swing.position.set(2.7, -4.0, -0.6);
  // It hangs in one spot in the sky, like the real one, and never drifts about. Only its eyes move, and the tip of its tail when it's awake. [round, up, size]
  const SPOT = [0.05, 0.088, 4.9], TITLE = [-1.925, 0.034, 3.3]; cat.rotation.order = 'YXZ';
  function stepMoon(dt, t) {
    cat.visible = shared.uStorm.value < 0.3 && !shared.uMist.value; shared.uMoon.value = cat.visible ? 1 : 0;
    const [az, el, big] = G.mode === 'title' ? TITLE : SPOT; aim.set(sin(az) * cos(el), sin(el), -cos(az) * cos(el)); shared.uSunDir.value.copy(aim); cat.position.copy(camera.position).addScaledVector(aim, 300); cat.rotation.set(el, -az, 0); cat.scale.setScalar(big);
    moon.wake = max(0, moon.wake - dt); if ((moon.next -= dt) < 0) { moon.next = 13 + random() * 10; moon.wake = max(moon.wake, 1.8); } const up = moon.wake > 0; moon.flick += ((up ? 1 : 0) - moon.flick) * ease(4, dt); open.visible = up; shut.visible = !up; swing.rotation.z = 0.16 * moon.flick * sin(t * 2.6); // now and then it opens its eyes and has a look
  }

  // ---------- glow-worms, floating about ----------
  const BUGS = 24, GAP = 3.4, bugs = many(geometry(M.crumbFar), clay({ lump: 0.4, freq: 0.6, round: true, glow: 0.62, tint: [1.0, 0.80, 0.30] }), BUGS);
  function stepBugs(t) { bugs.visible = shared.uWet.value === 0; if (!bugs.visible) return; const first = Math.ceil((G.s - (G.mode === 'title' || G.back ? 72 : 8)) / GAP); for (let i = 0; i < BUGS; i++) { const n = first + ((i - first) % BUGS + BUGS) % BUGS, id = ((n % 141) + 141) % 141, s = n * GAP, a = t * (0.5 + 0.3 * odd(id, 3)) + id, x = roadX(s) + (id % 2 ? 1 : -1) * (6.4 + 5 * odd(id, 1)) + 1.3 * sin(a), edge = smooth((abs(s - G.s) < 72 ? 72 - abs(s - G.s) : 0) / 14) * smooth((hypot(x - camera.position.x, -s - camera.position.z) - 4) / 4); /* never right up against the camera */ place(bugs, i, x, 1.2 + 2.6 * odd(id, 2) + 0.6 * sin(a * 1.7), -s + 1.2 * cos(a * 0.9), (0.20 + 0.09 * sin(t * 2.2 + id * 2)) * edge); } bugs.instanceMatrix.needsUpdate = true; }

  // ---------- the collector's button ----------
  // A tree wants a high five, the tail has to be jumped, and a hat has to be held on in a sneeze
  function meal() {
    if (!onward() || G.stage !== 'go' || !job() || G.tall) return null; const pace = max(G.speed, 4);
    if (lash && !lash.how && !lash.jump && !met.has(lash.q) && tail.visible) { const tb = (lash.q.at - G.run) / pace; if (tb < 1.7 && tb > 0.08 && lash.q.side * G.o > -2.4) return { kind: 'jump', tb }; }
    if (blow && !blow.how && !blow.held && !met.has(blow.q) && blow.n > 2) return { kind: 'hold' };
    if (walk && !walk.how && !walk.five && !met.has(walk.g)) { const u = G.run - walk.g.at, tb = -u / pace; if (tb < 2.2 && tb > 0.10 && walk.g.dir * G.o > walk.o + 2.3) return { kind: 'five' }; } return null;
  }
  function press() { const m = meal(); if (!m) return false; act.count('fed'); if (m.kind === 'jump') { lash.jump = true; act.leap(max(0, m.tb - 0.45)); return 'jump'; } if (m.kind === 'hold') { blow.held = true; sound.gulp(); return 'hold'; } walk.five = true; met.add(walk.g); sound.toss(); return 'five'; }

  return {
    root, step(dt, t) { breathe(dt); stepTree(dt, t); stepTail(dt, t); stepSneeze(dt, t); stepFace(dt, t); stepMoon(dt, t); stepBugs(t); stepLeaves(dt); },
    fresh() { walk = lash = blow = null; off.t = 9; hat.visible = false; for (const l of leaves) l.t = 9; for (const e of eyes) e.open = e.v = 0; face.wake = 0; moon.wake = 0; lungs.swell = lungs.wind = 0; root.visible = G.place === 2; if (G.place !== 2) { shared.uHeave.value.set(0, 0, 0, 0); shared.uSunDir.value.copy(SUN_DIR); shared.uMoon.value = 0; } },
    solids(add) { if (walk) for (const T of [mum, kid]) if (T.up > 0.3) add(T.g.position.x, T.g.position.z, T === mum ? 1.28 : 0.72, T.g.position.y, T.g.position.y + 5.6 * T.size, lean, T, true); if (head.visible && END - G.run < 40) for (const o of [-5, -2.5, 0, 2.5, 5]) add(X(END - 1.3) + o, Z(END - 1.3), 2.2, 0, 3.2, null, null, true); /* its lip */ }, // where the baby dinosaur can't walk
    whip(x) { if (!lash || lash.how && abs(lash.phi) > 0.98) return null; for (let i = 1; i < SPOTS; i++) { const a = spine[i - 1], b = spine[i]; if ((a.x - x) * (b.x - x) > 0) continue; const k = (x - a.x) / (b.x - a.x || 1); return { z: mix(a.z, b.z, k), y: mix(a.y, b.y, k) }; } return null; }, // where the tail is, that far across the road
    shift(z) { for (const l of leaves) l.z += z; off.z += z; }, meal, press, get five() { const m = meal(); return (m && m.kind === 'five') || (walk && walk.five && (G.run - walk.g.at) < 0.8) ? -walk.g.dir : 0; }, get holding() { return !!blow && blow.held && !blow.how; },
    drift(o) { // when the ute drives itself: close enough for a high five, and right in the way of the tail
      TREES.forEach((g) => { const d = g.at - G.run; if (d < 36 && d > -5) o = g.dir * 1.5; }); TAILS.forEach((q) => { const d = q.at - G.run; if (d < 32 && d > -4) o = q.side * 1.2; }); SNEEZES.forEach((q) => { const d = q.at - G.run; if (d < 30 && d > -4) o = 0; }); return o;
    },
    coinAt(run) { const g = TREES.find((q) => run > q.at - 28 && run < q.at + 10); if (g) return g.dir * 3.6; const q = TAILS.find((r) => run > r.at - 28 && run < r.at + 9); return q ? -q.side * 3.6 : 0; }, // the coins show the way round
    showAll(on) { for (const m of root.children) m.visible = on; if (on) root.visible = open.visible = shut.visible = true; }, test: { get walk() { return walk; }, get lash() { return lash; }, get blow() { return blow; }, face, moon, mum, kid, tail, head, eyes, cat, lungs, leaves, puff, hat },
  };
}
