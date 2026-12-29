// Who lives in the giant garden: a fat bumblebee that swoops after your coins, a long caterpillar that crosses the path, and butterflies.
// Nobody loses here: spilled coins can be picked up again, and driving over the caterpillar is just a good bounce.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, shared } from './clay.js';
import { LIGHT } from './baked.js';
import { roadX } from './world.js';
import { BEES, GRUBS, dye } from './garden.js';
import * as sound from './sound.js';

const { min, max, abs, sin, cos, exp, floor, atan2, PI } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - exp(-r * dt), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export function buildCritters({ scene, M, blob, G, act, X, Z, seen, camera, next, onward, met }) {
  const root = new THREE.Group(); scene.add(root);
  const fuzzy = clay({ lump: 0.55, freq: 0.45, round: true }), soft = clay({ lump: 0.4, freq: 0.6, round: true });
  const mesh = (g, mat, parent) => { const m = new THREE.Mesh(g, mat); m.frustumCulled = false; parent.add(m); return m; };
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2); const dark = (k) => { const m = mesh(flat, shadowMaterial(blob, k), root); m.renderOrder = -3; m.position.y = 0.07; return m; };

  // ---------- the bumblebee ----------
  const SIZE = 1.3, BUMP = 4.5, bee = new THREE.Group(); bee.rotation.order = 'YXZ'; bee.scale.setScalar(SIZE); root.add(bee); mesh(geometry(M.beeBody), fuzzy, bee).name = 'bee';
  const wingGeo = geometry(M.beeWing), wings = [0, 1].map((i) => { const m = mesh(wingGeo, soft, bee); m.position.set(i ? -0.42 : 0.42, 0.74, 0); return m; }), beeShade = dark(0.95);
  const p = V(), tmp = V(), was = V(), aim = V(), from = V(); let fly = null;
  function keepOff(b) { // a robot is as big as a house, so the bee can't fly through it: it bounces off
    const x = X(G.run) + G.o, z = Z(G.run) + 0.3, dx = p.x - x, dz = p.z - z, l = Math.hypot(dx, dz) || 1, R = 3.9, top = G.y + 8.4; if (l > R || p.y > top || p.y < G.y - 1) return; p.x = x + dx / l * R; p.z = z + dz / l * R;
    if (!fly.how) { met.add(b); Object.assign(fly, { how: 'bonk', t: 0, lock: dx < 0 ? -1 : 1, high: clamp(p.y, 3.5, 6.5) }); sound.boing(); sound.giggle(0.2); act.count('beebonk'); }
  }
  function stepBee(dt, t) {
    const title = G.mode === 'title', b = title ? BEES[0] : next(BEES, 30); bee.visible = beeShade.visible = !!b && (title || abs(b.at - G.run) < seen()); if (!bee.visible) { fly = null; return 0; }
    if (!fly || fly.b !== b) { fly = { b, lock: null, how: null, t: 0, said: false }; p.set(X(b.at) + b.side * 7, 5, Z(b.at + 1)); }
    was.copy(p); const S = b.side, d = b.at - G.run, tb = (d - BUMP) / max(G.speed, 4); let rate = 3.5, yaw = PI, roll = 0, pitch = 0;
    if (title) { aim.set(0.64 + 0.03 * sin(t * 0.7), 0.36 + 0.05 * sin(t * 1.9), 0.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(17).add(camera.position); if (aim.distanceTo(p) > 8) p.copy(aim); rate = 7; yaw = atan2(p.x - camera.position.x, p.z - camera.position.z) + 0.35 * sin(t * 0.8); roll = 0.14 * sin(t * 2.6); } // keeping them company on the start screen
    else if (fly.how) { // got some coins, or got a mouthful of grass
      const a = (fly.t += dt); if (fly.how === 'bonk' && a < 1.7) { const k = smooth(a / 0.5); aim.set(X(G.run + 5 * k) + G.o + fly.lock * (4.2 + 2.6 * k), fly.high + 1.6 * sin(min(1, a / 0.7) * PI) - 1.0 * k, Z(G.run + 3 + 6 * k)); rate = 12; yaw = PI + a * 11 * (1 - 0.5 * k); roll = 0.9 * sin(a * 15) * (1 - a / 1.7); pitch = 0.4 * sin(a * 12); } /* off it bounces, dizzy */
      else if (fly.how === 'fed' && a < 2.6) { // comes to fetch its flower, then loops the loop
        const c = a - fly.wait, on = max(G.run + 9, b.at - 14); aim.set(X(on) + S * 3.2 + (c > 0 ? 1.7 * sin(c * 5.2) : 0), 4.4 + (c > 0 ? 1.4 * (1 - cos(c * 5.2)) : 0), Z(on)); rate = c > 0 ? 9 : 6; roll = c > 0 ? 0.4 * sin(c * 11) : 0; }
      else if (fly.how === 'hit' && a < 1.9) { const k = smooth(a / 0.7), on = G.run + BUMP + 0.2 + 8.3 * k; aim.set(X(on) + mix(fly.lock, G.o * 0.4 + 3.4 * sin(a * 4.4), k), 2 + 2.8 * smooth(a / 0.45) + 0.6 * k * sin(a * 8), Z(on + 1.5 * k * cos(a * 4.4))); rate = 60; /* it bounces off the front and stays ahead of you */ roll = 0.55 * sin(a * 4.4 + 1.5); }
      else if (fly.how === 'miss' && a < 0.8) { const gap = fly.lock - G.o; aim.set(X(b.at) + fly.lock + (gap < 0 ? -1 : 1) * max(0, 2.75 - abs(gap)), 1.15, Z(b.at)); rate = 14; yaw = PI + a * 9; roll = 0.4 * sin(a * 20); }
      else { aim.set(X(max(b.at, G.run + 16)) + S * 26, 15, Z(max(b.at, G.run + 16))); rate = 1.7; yaw = S > 0 ? -PI / 2 : PI / 2; }
    } else if (G.tall || !onward() || met.has(b)) { // it only wants a closer look at the dinosaur, or at an old friend
      fly.lock = null; fly.said = false; const k = smooth((26 - d) / 14); aim.set(X(b.at) + S * mix(6.6, 4.6, k) + 0.6 * sin(t * 3), 5 + 0.5 * k + 0.4 * sin(t * 2.3), Z(b.at + 1)); roll = 0.3 * k * sin(t * 7);
    } else if (tb > 2.5) aim.set(X(b.at) + S * (6.4 + 0.9 * sin(t * 0.9)), 5 + 0.45 * sin(t * 2), Z(b.at + 1));
    else if (tb > 0.95) { if (!fly.said) { fly.said = true; sound.zoom(); } const k = smooth((2.5 - tb) / 0.9); aim.set(X(b.at) + mix(S * 6.4, G.o * 0.7 + S * 1.6, k), 5.2 + 1.7 * k + 0.25 * sin(t * 9), Z(b.at + 1)); rate = 5; roll = 0.28 * k * sin(t * 13); pitch = -0.25 * k; } // up it goes, wriggling
    else { // down, towards where you are now: move over and it misses
      if (fly.lock === null) { fly.lock = clamp(G.o + G.vo * 0.12, -6.5, 6.5); from.copy(p); from.z -= Z(b.at); } const k = clamp((0.95 - tb) / 0.95, 0, 1), e = k * k * (2.2 - 1.2 * k);
      aim.set(mix(from.x, X(b.at) + fly.lock, smooth(k * 1.15)), mix(from.y, 2, e), Z(b.at) + mix(from.z, 0, k)); rate = 60; pitch = -0.75 * sin(min(1, k * 1.2) * PI);
      if (d < BUMP + 0.1) { const how = abs(G.o - fly.lock) < 2.3 ? 'hit' : 'miss'; met.add(b); fly.how = how; fly.t = 0; if (how === 'hit') { act.spill(); act.hop(3); G.shock = 0.9; act.slow(8, 0.4); act.count('bee'); } else { act.puffs(aim.set(X(b.at) + fly.lock, 0.3, Z(b.at)), 7); sound.thud(); act.count('beemiss'); } aim.copy(p); }
    }
    p.lerp(aim, ease(rate, dt)); if (G.tall && !title) keepOff(b); const bank = clamp((p.x - was.x) / max(dt, 0.001) * 0.05, -0.6, 0.6); bee.position.copy(p); let turn = (yaw - bee.rotation.y) % (2 * PI); if (turn > PI) turn -= 2 * PI; if (turn < -PI) turn += 2 * PI; const a = ease(8, dt); bee.rotation.y += turn * a; bee.rotation.z += (roll + bank - bee.rotation.z) * a; bee.rotation.x += (pitch - bee.rotation.x) * a;
    const flap = 0.30 + 0.62 * sin(t * 47); wings[0].rotation.z = flap; wings[1].rotation.z = PI - flap;
    const k = p.y / LIGHT[1], sz = clamp(4.4 - p.y * 0.3, 1.6, 3.8); beeShade.position.x = p.x - LIGHT[0] * k * 0.5; beeShade.position.z = p.z - LIGHT[2] * k * 0.5; beeShade.scale.set(sz, 1, sz);
    return title ? 0 : clamp(1.15 - abs(d) / 34, 0, 1) * (fly.lock !== null && !fly.how ? 1.4 : 1);
  }

  // ---------- the caterpillar ----------
  const SEGS = 8, GAP = 1.16, FAT = 1.12, grub = new THREE.Group(); root.add(grub);
  const coats = ['#f58cc2', '#a67be2', '#5ea9ee'].map((c) => geometry(dye(M.grubSeg, 'grub', c))), head = Object.assign(mesh(geometry(dye(M.grubHead, 'grub', '#f58cc2')), soft, grub), { name: 'grubHead' }), many = (g, mat, n) => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; grub.add(m); return m; }; head.rotation.order = 'YXZ';
  const rows = coats.map((g) => Object.assign(many(g, soft, 3), { name: 'grubSeg' })), shades = many(flat, shadowMaterial(blob, 0.8), SEGS + 1), parts = Array.from({ length: SEGS + 1 }, (_, i) => ({ row: i ? rows[i % 3] : null, at: floor((i - 1) / 3), sq: 0, v: 0, x: 0, y: 0 })), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s4 = V(), UP = V(0, 1, 0); shades.renderOrder = -3; rows.forEach((r, i) => { r.count = parts.filter((q) => q.row === r).length; });
  let walk = null; const REACH = 0.7; // how far past the middle its nose is when you get there
  const prod = (q) => { q.v += 11; if (walk && !walk.t) walk.t = 0.001; }; // something small landed on its back: that tickles
  function stepGrub(dt, t) {
    const title = G.mode === 'title', g = title ? null : next(GRUBS, 24); grub.visible = !!g && abs(g.at - G.run) < seen(); if (!grub.visible) { walk = null; return; }
    if (!walk || walk.g !== g) { walk = { g, o: -8.5, over: null, t: 0, shy: 0, f: G.f }; for (const q of parts) q.sq = q.v = 0; }
    const D = g.dir, u = (G.run - g.at) * G.f, tb = -u / max(G.speed, 4); if (walk.f !== G.f && !(G.turn > 0)) { walk.f = G.f; if (abs(u) > 5) { walk.over = null; walk.t = 0; } } // coming back the other way: another bounce
    const i = GRUBS.indexOf(g); let v = 0; // o: how far across its nose has come, measured in the way it walks
    if (G.f < 0) v = u > 8 || walk.o > REACH + 0.4 ? 1.6 : 0; else if (u < -9) v = clamp((REACH - walk.o) / max(tb - 0.7, 0.15), 0, 2.4); else if (u > 8) v = 1.6; walk.o += v * dt;
    if (walk.over === null && u > -4.6) { walk.over = !G.tall && !G.sky && D * G.o < walk.o + 2.0 && D * G.o > walk.o - 11; if (!walk.over) act.count('dodge'); }
    if (walk.over && walk.t === 0) { // up over its back: the nose lifts, then boing
      if (u < -2.2) { G.y = max(G.y, 0.75 * smooth((u + 4.6) / 2.4)); G.vy = 0; G.nose = 0.42; }
      else { walk.t = 0.001; G.y = max(G.y, 0.75); G.vy = 6.6; G.nose = 0; act.party(1.1); sound.boing(); sound.giggle(); act.count('bounce'); }
    } else if (walk.t > 0) walk.t += dt;
    const shy = walk.over === false && u > -8 && u < 5 ? max(0, walk.o + 2.1 - D * G.o) : 0; walk.shy += (shy - walk.shy) * ease(14, dt); // if you nearly touch its nose, it pulls back
    const step = t * 5.2, moving = clamp(v, 0, 1), happy = walk.t > 0 ? exp(-walk.t * 1.6) : 0, zc = Z(g.at), xc = X(g.at);
    parts.forEach((q, j) => {
      const o = walk.o - walk.shy * exp(-j * 0.5) - (j ? 1.36 + (j - 1) * GAP : 0) - 0.10 * sin(step - j * 0.8) * moving, x = xc + D * o, near = G.tall && abs(u) < 3.6 && abs(D * o - G.o) < 2.8 ? 0.36 * smooth((3.6 - abs(u)) / 1.2) : walk.over && u > -3.4 && u < 2.8 && abs(D * o - G.o) < 1.7 ? 0.42 * smooth((u + 3.4) / 1.6) : 0;
      q.v += ((near - q.sq) * 260 - q.v * 11) * dt; q.sq += q.v * dt; const sq = clamp(q.sq, -0.25, 0.5), z = zc + 0.45 * sin(j * 0.75 + 0.6) * (j ? 1 : 0), y = 0.16 * max(0, sin(step - j * 0.8)) * moving + happy * 0.30 * abs(sin(walk.t * 13 - j * 0.7));
      q.x = x; q.y = y; q.z = z; s4.set(FAT * (1 + sq * 0.55), FAT * (1 - sq), FAT * (1 + sq * 0.55)); if (q.row) q.row.setMatrixAt(q.at, m4.compose(tmp.set(x, y, z), q4.setFromAxisAngle(UP, -D * PI / 2), s4)); else { head.position.set(x, y, z); head.scale.copy(s4); }
      shades.setMatrixAt(j, m4.compose(tmp.set(x - 0.35, 0.07, z - 0.2), q4.identity(), s4.set(j ? 2.5 : 2.9, 1, j ? 2.4 : 2.8)));
    }); for (const r of [...rows, shades]) r.instanceMatrix.needsUpdate = true;
    const wary = smooth((u + 24) / 12) * (u < 6 ? 1 : 0); head.rotation.y = -D * PI / 2 * (1 - wary) + -D * PI * 0.92 * wary; head.rotation.x = 0.10 * sin(t * 2.3) * moving; head.rotation.z = happy * 0.25 * sin(walk.t * 12); // it looks round at you
    if (!G.tall || u < -3 || u > 3 || walk.t) return; walk.t = 0.001; sound.giggle(); // it likes dinosaurs
  }

  // ---------- butterflies ----------
  const GAPB = 58, wingsOf = ['#f58cc2', '#5ea9ee', '#ffb04a'].map((c) => geometry(dye(M.flutter, 'flutter', c))), slim = geometry(M.flutterBody), flits = [0, 1, 2].map((i) => { const g = new THREE.Group(), w = [0, 1].map(() => mesh(wingsOf[i % 3], soft, g)); mesh(slim, soft, g); g.rotation.order = 'YXZ'; root.add(g); w[0].position.x = 0.05; w[1].position.x = -0.05; return { g, w, shade: dark(0.6) }; });
  const odd = (n, k) => { const v = sin(n * 91.7 + k * 47.3) * 9301.7; return v - floor(v); };
  function stepFlits(dt, t) {
    const back = G.mode === 'title' || G.back ? 130 : 8, first = Math.ceil((G.s - back) / GAPB), wet = shared.uWet.value > 0; flits.forEach((f, i) => { // each belongs to its own stretch of path, and they stay home when it rains
      const n = first + ((i - first) % 3 + 3) % 3, id = ((n % 11) + 11) % 11, s = n * GAPB; f.g.visible = f.shade.visible = !wet && abs(s - G.s) < seen(); if (!f.g.visible) return;
      const a = t * 0.7 + id * 2, S = n % 2 ? 1 : -1, x = roadX(s) + S * (8.6 + 1.2 * odd(id, 1)) + 1.7 * sin(a), y = 3.4 + 1.6 * odd(id, 2) + 0.7 * sin(a * 2.1) + 0.12 * sin(t * 15 + i), z = -s + 1.7 * cos(a * 0.8), flap = 0.95 * abs(sin(t * 8.5 + i * 1.3)) + 0.12;
      f.g.position.set(x, y, z); f.g.rotation.set(0.5, a * 0.6 + id, 0.2 * sin(a)); f.g.scale.setScalar(1.15); f.w[0].rotation.z = flap; f.w[1].rotation.z = PI - flap; f.shade.position.set(x - LIGHT[0] * y * 0.6, 0.07, z - LIGHT[2] * y * 0.6); f.shade.scale.set(1.5, 1, 1.5);
    });
  }

  return {
    root, step(dt, t) { const hum = stepBee(dt, t); stepGrub(dt, t); stepFlits(dt, t); sound.buzz(hum); }, fresh() { fly = walk = null; sound.buzz(0); },
    solids(add) { if (bee.visible && fly && G.mode !== 'title') add(p.x, p.z, 1.6, p.y - 1.1, p.y + 1.1, () => { p.y = max(1.2, p.y - 0.7); }, null); /* it can bounce off the bee's back */ if (grub.visible) parts.forEach((q, j) => add(q.x, q.z, j ? 0.90 : 1.02, q.y, q.y + (j ? 1.66 : 2.32) * (1 - clamp(q.sq, -0.2, 0.4)), prod, q)); }, // where the baby dinosaur can't walk, but can bounce
    hungry(soon) { const b = fly && !fly.how && !met.has(fly.b) && bee.visible ? fly.b : null, tb = b ? (b.at - G.run - BUMP) / max(G.speed, 4) : 9; return tb < soon && tb > 0.12 ? b : null; },
    feed(wait) { fly.how = 'fed'; fly.t = 0; fly.wait = wait; }, mouth(v) { return v.set(p.x, p.y - 0.5, p.z); }, shift(z) { p.z += z; },
    drift(o) { // when the ute drives itself it goes round them, except once for each
      GRUBS.forEach((g, i) => { const d = g.at - G.run; if (d < 34 && d > -5) o = G.plan.grub === i ? clamp(o, -1, 0) * g.dir : g.dir * 5.6; });
      BEES.forEach((b) => { const d = b.at - G.run; if (d < 24 && d > -3) o = 0; }); return o;
    },
    showAll(on) { for (const m of root.children) m.visible = on; }, test: { get fly() { return fly; }, get walk() { return walk; }, bee, parts, p },
  };
}
