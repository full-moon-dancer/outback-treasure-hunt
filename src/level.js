// Everything that happens along the road. In the desert: the dinosaur, and the river with its saw-finned sharks. In the giant garden: a snapping plant where the
// dinosaur was, and the bee and the caterpillar from critters.js. In the jungle: everything in wild.js. At the farm: everything in flock.js. In all of them: the hat stall, and the treasure chest at the end. Distances are metres from the start.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, shared, lift, MURK } from './clay.js';
import { BIG_SHADOWS, GARDEN_SHADOWS, JUNGLE_SHADOWS, DINO_TURN, LIGHT } from './baked.js';
import { roadX, LOOP, RIVER, DINO, SHOP, CHEST, HELLO } from './world.js';
import { BEES, GRUBS, dye } from './garden.js';
import { saved } from './saved.js';
import { HAT_MODELS } from './people.js';
import { buildCritters } from './critters.js';
import { TREES, SNEEZES, TAILS } from './jungle.js';
import { buildWild, RISE } from './wild.js';
import { buildFlock } from './flock.js';
import { COUNTERS } from './farm.js';
import { fork, laneX } from './hills.js';
import { TIDE, ISLE, reach } from './stream.js';
import * as sound from './sound.js';

export const END = LOOP * 2 + CHEST; // where the chest sits
export const DINOS = [{ at: DINO, side: -1 }, { at: DINO + LOOP, side: 1 }];
export const RIVERS = [{ at: RIVER, sharks: 1 }, { at: RIVER + LOOP, sharks: 2 }];
export const STALLS = [{ at: SHOP }, { at: SHOP + LOOP }];
export const stalls = (G) => (G.place === 3 ? COUNTERS.filter((q) => !q.lane || q.lane === fork.lane) : STALLS); // at the farm there's one on each road
export const rivers = (G) => (G.place ? [] : RIVERS);
const CHEST_K = 1.7, STALL_K = 1, STALL_O = 8.5, PRICE = 5;

const { min, max, abs, sin, cos, exp, atan2, asin, floor, PI, random, sign } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - exp(-r * dt), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const LAST = [[DINOS[0], { ...DINOS[0], at: DINO - LOOP }], [RIVERS[0], { ...RIVERS[0], at: RIVER - LOOP }]], inView = (d, ahead, behind) => d < ahead && d > -behind; // the start screen looks back at what it has passed
const seen = () => (shared.uMist.value ? MURK + 12 : shared.uAloft.value ? 345 : 290); // the furthest anything shows, where it's still hidden behind the curve of the land, or by fog
export function buildLevel({ scene, M, geo, bigShadow, greenShadow, wildShadow, farmShadow, blob, G, ptr, camera, act }) {
  const mesh = (name, mat, parent) => { const m = new THREE.Mesh(geo[name] || (geo[name] = geometry(M[name])), mat); m.name = name; m.frustumCulled = false; parent.add(m); return m; };
  const shade = (name, k = 1, list = BIG_SHADOWS, sheet = bigShadow, down = 2) => { // a soft shadow from the second sheet, which is four across and two down
    const h = list[name] * k, g = new THREE.PlaneGeometry(h * 2, h * 2, 6, 6), i = Object.keys(list).indexOf(name), u = g.attributes.uv; g.rotateX(-PI / 2);
    for (let j = 0; j < u.count; j++) u.setXY(j, (i % 4 + u.getX(j)) / 4, (down - 1 - floor(i / 4) + u.getY(j)) / down);
    const m = new THREE.Mesh(g, shadowMaterial(sheet, 0.66)); m.position.y = 0.06; m.renderOrder = -4; m.frustumCulled = false; scene.add(m); return m;
  };
  const next = (list, by) => (G.back ? list.findLast((q) => q.at < G.run + by) : list.find((q) => G.run < q.at + by)), shows = (q) => abs(q.at - G.run) < seen(), tide = () => (G.river ? TIDE : 0), onward = () => G.f > 0 && !(G.turn > 0) && !G.sky; // whichever is coming up, the way they're looking. onward: not on the way back for missed coins, and not from up in a plane
  const stopAt = () => END - (G.sky ? G.sky.stop : 8.5), size = () => (G.sky ? G.sky.chest : 1), DIVE = () => (G.sky ? 3.8 : 2.5); // a plane needs a very big treasure chest, and more room in front of it
  const met = new Set(); // creatures they've already met on this drive, who leave them alone after that
  const X = (run) => roadX(G.s + run - G.run), Z = (run) => -(G.s + run - G.run), SX = (q) => (q.lane && fork.on ? laneX(q.at, q.lane) : X(q.at)), extra = () => (G.place === 3 ? flock : wild); // extra: what happens in the jungle, or at the farm

  // ---------- the dinosaur, or in the garden the snapping plant: a head on a long bendy neck ----------
  const skin = clay({ lump: 0.5, freq: 0.2, round: true }), fine = clay({ lump: 0.4, freq: 0.6, round: true });
  const beast = (parts, neck, headName, jawName, jawAt, size, shades) => {
    const root = new THREE.Group(), head = new THREE.Group(), bend = [V(), V(), V(), V()]; scene.add(root); mesh(parts, skin, root); mesh(neck, clay({ lump: 0.5, freq: 0.2, round: true, neck: bend }), root);
    head.rotation.order = 'YXZ'; head.scale.setScalar(size); root.add(head); mesh(headName, fine, head); const jaw = mesh(jawName, fine, head), snack = mesh('hatBush', fine, head); jaw.position.set(...jawAt); snack.visible = false; return { root, head, jaw, snack, bend, shades };
  };
  const plantShade = shade('snapPot', 1, GARDEN_SHADOWS, greenShadow, 4), BEASTS = [beast('dinoBody', 'dinoNeck', 'dinoHead', 'dinoJaw', [0, -0.08, 0], 1, [shade('dinoLeft'), shade('dinoRight')]), beast('snapPot', 'snapStalk', 'snapHead', 'snapJaw', [0, -0.04, -0.1], 1.18, [plantShade, plantShade])];
  const spotGeo = new THREE.PlaneGeometry(1, 1); spotGeo.rotateX(-PI / 2); const spot = new THREE.Mesh(spotGeo, shadowMaterial(blob, 0.85)); spot.renderOrder = -3; spot.frustumCulled = false; scene.add(spot);
  const hp = V(), aim = V(), eye = V(), tmp = V(), mateAt = V(); let bite = null; // hp: where the head is; eye: what it looks at

  // the big sign over the road at the start. The farm looks after its own
  const wood = clay({ lump: 0.45, freq: 0.3, round: true, stiff: true }), SIGNS = [['signDino', BIG_SHADOWS, bigShadow, 2], ['signBee', GARDEN_SHADOWS, greenShadow, 4], ['signCroc', JUNGLE_SHADOWS, wildShadow, 4]].map(([n, list, sheet, down]) => { const m = mesh(n, wood, scene); m.geometry.boundingSphere.radius += 18; /* so it isn't drawn once it's behind. The land dips, hence the generous guess */ return [m, shade(n, 1, list, sheet, down)]; });
  const stepSigns = () => SIGNS.forEach((pair, i) => { const on = i === G.place && abs(HELLO - G.run) < seen(); for (const m of pair) { m.visible = on; if (on) { m.position.x = X(HELLO); m.position.z = Z(HELLO); if (m === pair[1]) m.position.y = 0.06 + tide(); } } });
  function stepBeast(dt, t) {
    if (G.place > 1) { for (const b of BEASTS) { b.root.visible = false; for (const m of b.shades) m.visible = false; } spot.visible = false; bite = null; return; }
    const plant = G.place === 1, B = BEASTS[G.place], dino = B.root, dHead = B.head, { jaw, snack, bend } = B, other = BEASTS[1 - G.place]; other.root.visible = false; for (const m of other.shades) m.visible = false;
    const title = G.mode === 'title', d = title ? LAST[0].find((q) => inView(q.at - G.run, 80, seen())) : next(DINOS, 34); dino.visible = !!d && shows(d); const keen = !title && !G.tall && onward() && !(d && met.has(d));
    B.shades.forEach((m, i) => { m.visible = dino.visible && (plant || (d.side < 0 ? i === 0 : i === 1)); }); spot.visible = dino.visible; if (!dino.visible) { bite = null; return; }
    const S = d.side, bx = X(d.at) + S * 10.6, bz = Z(d.at + 2.6), cx = X(d.at); if (!bite || bite.d !== d) { bite = { d, t: 99, how: null, lock: null }; hp.set(cx + S * 6.5, 7.2, Z(d.at - 1)); snack.visible = false; }
    dino.position.set(bx, plant ? 0 : 0.06 * sin(t * 1.7), bz); dino.rotation.y = DINO_TURN[S > 0 ? 0 : 1]; B.shades.forEach((m) => { m.position.x = bx; m.position.z = bz; });
    const tb = (d.at + 1.3 - G.run) / max(G.speed, 4); act.mateHead(mateAt);
    let rate = 3, open = plant ? 0.16 + 0.14 * max(0, sin(t * 2.2)) : 0.08 + 0.05 * sin(t * 2), wag = plant ? 0.10 * sin(t * 1.6) : 0; aim.set(cx + S * (6.2 + 0.7 * sin(t * 0.9)), 7.1 + 0.35 * sin(t * 1.3), Z(d.at - 1)); eye.copy(mateAt);
    if (!title && G.bot.up && tb < 0.45 && tb > -0.5 && !bite.high) { bite.high = true; act.five(S); act.treat(hp, 3); act.party(1.2); act.count('high5'); } // a high five for the robot
    if (!title && G.tall) { // two dinosaurs: it bends down to say hello, nose to nose, and watches its friend go by
      const close = smooth((26 - (d.at - G.run)) / 14) * smooth((G.run - d.at + 24) / 6 + 1); if (tb < 2.6 && !bite.said) { bite.said = true; (plant ? sound.gulp : sound.moo)(); } eye.set(X(G.run + 3) + G.o, 4.0, Z(G.run + 3)); const by = S * (X(G.run) + G.o - cx), tight = smooth((by - 0.4) / 4); /* by: how far over the robot is, on that side */ aim.lerp(tmp.set(cx + S * max(5.6, by + 5.6), 4.9 + 0.25 * sin(t * 5) + 2.4 * tight, Z(d.at - 1)), close); rate = 4.5; open += 0.3 * close * abs(sin(t * 6)); wag = 0.12 * close * sin(t * 7);
    } else if (!keen && !bite.how) { bite.lock = null; bite.said = false; if (!title && abs(d.at - G.run) < 30) { open += 0.12 * max(0, sin(t * 5)); wag += 0.10 * sin(t * 3); } } // an old friend
    else if (!bite.how) {
      const reach = (o) => S * clamp(S * o, 0, 4.5);
      if (tb < 2.7 && tb > 0.72) { if (!bite.said) { bite.said = true; (plant ? sound.gulp : sound.moo)(); } aim.set(cx + reach(G.o) + S * 0.5, 5.3 + 0.2 * sin(t * 6), Z(d.at - 0.6)); rate = 4.5; open = 0.35 + 0.15 * sin(t * 7); }
      else if (tb <= 0.72) {
        if (bite.lock === null) { bite.lock = reach(G.o + G.vo * 0.12); bite.rear = 0; } bite.rear += dt; open = 0.85;
        const off = abs(G.o - bite.lock), how = plant && G.hat ? (off < 2.9 ? 'hat' : 'miss') : off < 1.3 ? 'hit' : off < 2.9 && G.hat ? 'hat' : 'miss'; // the plant only wants the hat
        if (tb > 0.42) { aim.set(cx + bite.lock + S * 0.8, 6.4, Z(d.at - 0.2)); rate = 9; }
        else { rate = 13; if (tb > 0.14 || how === 'miss') aim.set(cx + bite.lock, how === 'miss' ? 1.9 : 4.6, Z(d.at) - 0.5); else { aim.copy(mateAt); aim.x += S * 0.5; aim.y += how === 'hat' ? 1.75 : 2.0; aim.z -= 0.7; } eye.set(aim.x, aim.y - 3, aim.z + 1.2); }
        if (how === 'hat' && tb < 0.26) hp.lerp(tmp.copy(mateAt).add(SIP[G.place]), smooth(1 - tb / 0.26)); // the mouth goes right to the hat and closes on it
        if (tb < 0.09 && how === 'hat') open = 0.1; if (tb <= 0) chomp(d, how);
      }
    }
    if (bite.how) {
      bite.t += dt; const b = bite.t;
      if (bite.how === 'hat' && b < 2.3) { // up it goes, and munch, munch, munch
        aim.set(cx + S * mix(1.5, 3.2, smooth(b)), mix(4.2, 5.4, smooth(b * 1.4)), Z(min(d.at + 5.5, G.run + 1.5 + b * 1.6))); rate = 6; eye.copy(camera.position); open = b < 0.35 ? 0.1 : 0.25 + 0.25 * sin(b * 20); wag = 0.12 * sin(b * 10);
        const k = b < 1.6 ? 1 - floor(max(0, b - 0.4) / 0.32) * 0.16 : max(0, 1 - (b - 1.6) * 5); snack.visible = k > 0.02; snack.scale.setScalar(max(k, 0.01)); const tip = -1.15 + 0.2 * sin(b * 20), len = 0.8 * k; snack.position.set(0, -0.2 - len * cos(tip), -1.75 - 0.35 * k - len * sin(tip)); snack.rotation.set(tip, 0, 0);
      } else if (bite.how === 'fed' && b < 3.6) { // open wide... munch, munch, and a happy wriggle
        const c = b - bite.wait; aim.set(cx + S * 4.2, 5.1 + (c > 0 ? 0.25 * sin(c * 9) : 0), Z(d.at + 0.4)); rate = 7; eye.copy(c < 0 && toss ? toss.p : mateAt); open = c < 0 ? 0.95 : c < 0.18 ? 0.06 : c < 2 ? 0.22 + 0.24 * sin(c * 20) : 0.16; wag = c > 2 ? 0.22 * sin(c * 10) : 0.06 * sin(c * 10);
        if (c >= 0 && !bite.ate) { bite.ate = true; act.treat(hp, 3); act.party(1.2); } const k = c < 0 ? 0 : 1 - floor(max(0, c - 0.25) / 0.36) * 0.24; snack.visible = k > 0.05; snack.scale.setScalar(max(k, 0.01) * 1.05); snack.position.set(0, -0.14, -1.42); snack.rotation.set(0.1, 0, 0.1 * sin(c * 20));
      } else if (bite.how === 'miss' && b < 1.2) { aim.set(cx + bite.lock + S * 0.4 * smooth(b * 2), b < 0.45 ? 1.8 : 3.4, Z(d.at) - 0.5); rate = 8; eye.set(aim.x, b < 0.45 ? -1.5 : 1.5, aim.z + 2); wag = b > 0.45 ? 0.5 * sin(b * 24) : 0; open = 0.05 + (b > 0.45 ? 0.2 : 0); }
      else if (bite.how === 'hit' && b < 1.2) { aim.set(cx + S * 3, 5.6, Z(d.at + 2)); rate = 7; open = 0.2 + 0.2 * abs(sin(b * 14)); }
      else snack.visible = false;
    }
    hp.lerp(aim, ease(rate, dt)); hp.y = max(hp.y, 0.7); if (!title && G.tall && abs(hp.z - Z(G.run)) < 6.5) { const x = X(G.run) + G.o + S * 5.2; if (S * (hp.x - x) < 0) hp.x = x; } // never right through a robot
    dino.updateMatrixWorld(); tmp.copy(hp); dino.worldToLocal(tmp); dHead.position.copy(tmp); const lx = tmp.x, ly = tmp.y, lz = tmp.z;
    tmp.copy(eye); dino.worldToLocal(tmp); tmp.x -= lx; tmp.y -= ly; tmp.z -= lz; tmp.normalize();
    const yaw = clamp(atan2(-tmp.x, -tmp.z), -1.5, 1.5) * 0.8, pitch = clamp(asin(clamp(tmp.y, -1, 1)), -1.2, 0.4);
    const a = ease(10, dt); dHead.rotation.y += (yaw + wag - dHead.rotation.y) * a; dHead.rotation.x += (pitch - dHead.rotation.x) * a; dHead.rotation.z = wag * 0.6; jaw.rotation.x += (-open - jaw.rotation.x) * ease(22, dt);
    bend[0].set(0, plant ? 2.7 : 3.55, plant ? 0 : 0.1); bend[3].set(lx, ly, lz); const ry = dHead.rotation.y, rx = dHead.rotation.x;
    bend[2].set(lx + sin(ry) * 2.2 * cos(rx), ly + max(0.5, -sin(rx) * 2.4 + 0.5), lz + cos(ry) * 2.2 * cos(rx)); if (plant) bend[1].set(lx * 0.05 + 0.35 * sin(t * 1.3), 7.2, lz * 0.05); else bend[1].set(lx * 0.12, max(6.6, mix(6.6, ly + 0.6, 0.35)), -2.9);
    const k = hp.y / LIGHT[1] * 0.6, sz = clamp(3.8 - hp.y * 0.2, 1.8, 3.6); spot.position.set(hp.x - LIGHT[0] * k, 0.07, hp.z - LIGHT[2] * k); spot.scale.set(sz, 1, sz);
  }
  const SIP = [V(0, 1.75, -0.7), V(0, 1.75, -0.7)]; // from the collector's head to where the big head has to be, for its mouth to be on the hat
  function chomp(d, how) {
    met.add(d); bite.how = how; bite.t = 0; sound.chomp();
    if (how === 'hat') { BEASTS[G.place].snack.geometry = geo[G.hat]; G.hat = null; G.lost = true; G.shock = 2; act.slow(2.6, 1.9); sound.munch(); act.count('hat'); }
    else if (how === 'hit') { act.hop(5); G.shock = 1.2; act.slow(6, 0.7); act.spill(); act.count('hit'); }
    else { act.puffs(tmp.set(X(d.at) + bite.lock, 0.3, Z(d.at)), 9); sound.thud(); act.count('miss'); }
  }

  // ---------- the sharks ----------
  const DOWN = -3.4; // deep enough to hide the whole fin
  const foam = clay({ lump: 0.6, freq: 0.5, round: true }), sharkSkin = clay({ lump: 0.5, freq: 0.35, round: true }), sharks = [0, 1].map(() => { const g = new THREE.Group(); mesh('shark', sharkSkin, g); scene.add(g); const f = mesh('foam', foam, scene); g.rotation.order = 'YXZ'; return { g, f, o: 4, dir: 1, y: DOWN, vy: 0, v: 0, turn: -PI / 2, pitch: 0, froth: 0, duck: null, duckT: 0 }; });
  const SHUT = 2.25, WIDE = 1.75, SPLIT = 0.02, SAWING = -0.16; let cut = null; const crossed = new Set();
  function stepSharks(dt, t) {
    if (G.place) { for (const k of sharks) if (k.g.visible) { k.g.visible = k.f.visible = false; k.y = DOWN; k.vy = k.froth = k.pitch = 0; k.duck = null; } return false; }
    const flood = max(0, tide() - 0.075), title = G.mode === 'title', r = title ? LAST[1].find((q) => inView(q.at - G.run, 100, 170)) : next(RIVERS, 26), i = RIVERS.indexOf(r), near = r && abs(r.at - G.run) < 100, full = r && met.has(r) ? r.side || 1 : 0; /* full: they've had their fish, and that's the side it went */ let inWater = false;
    sharks.forEach((k, j) => {
      k.g.visible = !!near && j < r.sharks; k.f.visible = k.g.visible; if (!k.g.visible) { k.y = DOWN; k.vy = k.froth = k.pitch = 0; k.duck = null; return; }
      const lo = r.sharks > 1 ? (j ? 1.7 : -5.6) : -5.2, hi = r.sharks > 1 ? (j ? 5.6 : -1.7) : 5.2, d = (r.at - G.run) * G.f, sawing = cut && cut.k === k;
      let to = mix(lo, hi, 0.5 + 0.5 * sin(t * 0.8 + j * 2.2)), top = 3.4; if (d < -3) to = clamp(to, lo, hi);
      if (full) { to = full * (r.sharks > 1 && (full > 0) === (j === 0) ? 5.2 : 7.9); top = 7.5; } else if (!title && d < 40 && d > -1) {
        if (G.mode === 'collect') { to = G.plan.cut === i && j === 0 ? clamp(G.o, lo, hi) : r.sharks > 1 ? (j ? hi : lo) : G.dodge > 0 ? lo + 1 : hi - 1; }
        else { to = clamp(G.o, lo, hi); top = r.sharks > 1 ? 2.0 : 2.4; }
      }
      const v = clamp((to - k.o) * 3, -top, top); k.v += (v - k.v) * ease(5, dt); if (!sawing) k.o += k.v * dt; if (abs(k.v) > 0.7) k.dir = sign(k.v);
      // The fin glides up and down. Just before the ute gets there it arches over and dives, tail last, and only comes back up once the ute has gone by.
      // Everything moves on a soft spring, so nothing ever blinks in or out, and a trail of foam shows where it is while it's under.
      if (!title && !k.duck && !(full && abs(k.o - G.o) > 2.7) && d > -2 && (d < 9 || (d - 2.6) / max(G.speed, 4) < 1.15)) { k.duck = r; k.duckT = 0; } else if (k.duck && (k.duck !== r || d < -12 || (full && abs(k.o - G.o) > 3.2))) k.duck = null;
      let s = r.at, up = 0; const was = k.y;
      if (sawing) { // up through the gap, sawing back and forth
        const c = cut.t; up = smooth((c - 0.12) / 0.6) * (1 - smooth((c - 1.6) / 0.55)); k.y = mix(DOWN, SAWING + 0.05 * sin(c * 21), up); k.vy = 0; s = G.run + SPLIT; k.dir = 1; k.turn = -PI / 2; k.v = 0; k.o = G.o - 0.2 + 0.45 * up * sin(c * 10.5);
      } else {
        const a = k.duckT; if (k.duck) k.duckT += dt; const y = k.duck ? (a < 0.18 ? -0.6 : DOWN) : full ? -1.0 + 0.8 * abs(sin(t * 5 + j * 1.4)) : -1.45 + 0.65 * sin(t * 3.2 + j * 2.6);
        k.vy += ((y - k.y) * 42 - 13 * k.vy) * dt; k.y += k.vy * dt;
      }
      const tip = -2.75, x = X(s) + k.o; if ((was - tip) * (k.y - tip) < 0) act.drops(tmp.set(x, 0.2, Z(s)), 9, 2.4); // a splash as the tip goes in or out
      k.pitch += (clamp((k.y - was) / max(dt, 0.001) * 0.1, -0.55, 0.4) + up * (0.07 + 0.045 * sin(cut ? cut.t * 10.5 + 1.2 : 0)) - k.pitch) * ease(9, dt);
      const ry = k.dir > 0 ? -PI / 2 : PI / 2; k.turn += clamp((ry - k.turn) * 6, -4.5, 4.5) * dt;
      k.g.position.set(x, k.y + flood, Z(s)); k.g.rotation.set(k.pitch, k.turn + (sawing ? 0 : 0.12 * sin(t * 7 + j)), sawing ? 0 : 0.08 * sin(t * 3.1));
      const wake = sawing ? (up > 0.1 ? 1 : 0) : !k.duck ? 1 : k.duckT < 0.3 ? 1.15 : d > 4.5 ? 0.55 : 0; k.froth += (wake - k.froth) * ease(sawing ? 7 : 9, dt); const froth = k.froth;
      k.f.visible = froth > 0.02; k.f.position.set(x, 0.06 + flood, Z(s)); k.f.rotation.y = k.turn; k.f.scale.set(froth * (1 + 0.08 * sin(t * 9)), froth * (1 + 0.25 * sin(t * 7 + j)), froth * (1 + 0.05 * sin(t * 8 + 1)));
      k.drip = (k.drip || 0) - dt; if (k.drip < 0 && k.y > -2.2) { k.drip = 0.07; act.drops(tmp.set(x + (random() - 0.5) * 1.4, 0.15, Z(s) + (random() - 0.5) * 0.5), 1, 1.6, true); }
      if (!title && !cut && !crossed.has(i) && onward() && G.run >= r.at - 0.25 && j === r.sharks - 1) { // is a fin right under us?
        crossed.add(i); const hit = !full && G.run < r.at + 3 && sharks.slice(0, r.sharks).find((q) => abs(q.o - G.o) < 1.65); if (hit && !G.tall && !G.whole) { // (sharks leave dinosaurs and robots alone, and animals, and anything that floats)
          cut = { k: hit, t: 0 }; sound.saw(); act.slow(1.3, 2.4); G.shock = 2.6; act.count('cut'); } else act.count('swim');
      }
    });
    if (r && abs(r.at - G.run) < 10) { inWater = true; }
    if (cut) { // sawn in two, then squished back together
      const a = cut.t; cut.t += dt; const b = cut.t; for (const m of [0.65, 1.1, 1.55]) if (a < m && b >= m) sound.saw(); if (a < 0.7 && b >= 0.7) act.spill(); if (a < SHUT && b >= SHUT) sound.squelch();
      G.gap = b < SHUT ? WIDE * smooth((b - 0.02) / 0.3) + 0.03 * sin(b * 40) : WIDE * (1 - smooth((b - SHUT) / 0.16)) - 0.14 * sin(clamp((b - SHUT - 0.16) / 0.3, 0, 1) * PI);
      if (a < SHUT + 0.16 && b >= SHUT + 0.16) { act.hop(3.6); act.drops(tmp.set(X(G.run) + G.o, 0.3, Z(G.run)), 14, 4); } if (b > SHUT + 0.6) { cut = null; G.gap = 0; }
    }
    return inWater && !G.sky && !G.river;
  }

  // ---------- the hat stall ----------
  const stall = new THREE.Group(); scene.add(stall); const shopMat = clay({ lump: 0.45, freq: 0.4, round: true }), counters = ['stall', 'stallFar'].map((n) => { const m = mesh(n, shopMat, stall); m.scale.setScalar(STALL_K); return m; }); for (const n of HAT_MODELS) geo[n + 'Far'] = geometry(M[n + 'Far']); const sShade = shade('stall', STALL_K);
  const TABLE = 1.382, LEAN = -0.16, sizes = new WeakMap(), BRIMS = ['hatBush', 'hatCow'], sizeUp = (g, brim) => { // how low the lowest bit of a hat is, tipped towards you as it is on the table, and how high its middle is
    if (sizes.has(g)) return sizes.get(g); const p = g.attributes.position, c = cos(LEAN), d = sin(LEAN); let low = 9, top = -9, wide = 0;
    for (const i of new Set(g.index.array)) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); top = max(top, y); wide = max(wide, abs(x), abs(z)); if (brim && Math.hypot(x, z) < 0.62) continue; /* what's under a wide brim goes on a head, so it's hidden */ for (const a of [PI - 0.2, PI, PI + 0.2]) low = min(low, y * c - (z * cos(a) - x * sin(a)) * d); }
    const q = { low, wide, mid: (low + top) / 2, up: clamp(0.98 - (top - low), 0.05, 0.30) }; sizes.set(g, q); return q; };
  const noPatch = new WeakMap(), onShow = (n) => { // the pirate's eye patch is tucked inside his hat until somebody puts it on, or it would have to stand on it
    const g = geo[n]; if (n !== 'hatPirate') return g; if (noPatch.has(g)) return noPatch.get(g); const p = g.attributes.position, c = g.attributes.col, old = g.index.array, gone = (i) => p.getY(i) < 0.53 && c.getX(i) < 0.32 && c.getY(i) < 0.32, keep = []; for (let i = 0; i < old.length; i += 3) if (!(gone(old[i]) && gone(old[i + 1]) && gone(old[i + 2]))) keep.push(old[i], old[i + 1], old[i + 2]);
    const q = g.clone(); q.setIndex(keep); noPatch.set(g, q); return q; };
  const hats = HAT_MODELS.slice(0, 3).map((n, i) => { const m = mesh(n, fine, stall); m.renderOrder = 2; const dark = new THREE.Mesh(spotGeo, shadowMaterial(blob, 0.62)); dark.renderOrder = 1; dark.frustumCulled = false; stall.add(dark); return { n, m, dark, up: 0, x: (i - 1) * 1.42 }; }); let shop = null, stocked = null;
  const restock = () => { const old = hats.map((h) => h.n), l = act.stock().filter((n) => !old.includes(n) && n !== G.hat); hats.forEach((h) => { h.n = l.splice(floor(random() * l.length), 1)[0]; }); }; // three different hats every time, and never the ones that were there before
  const flying = mesh('hatBush', fine, scene); flying.visible = false;
  function stepShop(dt, t) {
    const q = next(stalls(G), 30); if (q !== stocked || !act.stock().includes(hats[0].n)) { stocked = q; if (q) restock(); } stall.visible = sShade.visible = G.mode !== 'title' && !!q && shows(q); if (!stall.visible) return;
    stall.position.set(SX(q) + STALL_O, 0, Z(q.at)); sShade.position.x = stall.position.x; sShade.position.z = stall.position.z; const far = abs(q.at - G.run) > 60; counters.forEach((m, i) => { m.visible = far === !!i; });
    if (G.stage === 'go' && G.lost && !shop && onward() && q.at + 1 - G.run < 0.4 && q.at + 1 - G.run > -3) { shop = { q, t: 0, pick: 1, done: -1, cost: min(PRICE, saved.coins) }; G.stage = 'shop'; document.body.classList.add('shop'); act.price(shop.cost); }
    const on = shop && shop.done < 0; if (shop) shop.t += dt; if (on && ptr.seen) { const h = hatAt(); if (h >= 0) shop.pick = h; }
    hats.forEach((h, i) => {
      const hot = on && shop.pick === i; h.up += ((hot ? 1 : 0) - h.up) * ease(12, dt); const size = sizeUp(h.m.geometry = onShow(h.n), BRIMS.includes(h.n)); h.low = TABLE - size.low; h.mid = size.mid; const dark = size.wide * 2.5 * (1 - 0.35 * h.up); h.dark.position.set(h.x + 0.05, TABLE + 0.01, 0.10); h.dark.scale.set(dark, 1, dark * 0.9); h.dark.visible = h.m.visible = !(shop && shop.done >= 0 && shop.pick === i); if (far) h.m.geometry = geo[h.n + 'Far'];
      h.m.position.set(h.x, h.low + h.up * size.up * (1 + 0.45 * abs(sin(t * 5))), 0.12 + h.up * 0.4); /* the one you're choosing hops up and comes forward, but never behind the awning */ h.m.rotation.set(LEAN, PI + mix(0.2 * sin(t + i), 0.55 * sin(t * 3), h.up), 0); // the same size as on your head
    });
    if (shop && shop.done >= 0) { // the hat flies over, and lands on the collector's head
      const a = shop.done; shop.done += dt; const k = clamp((shop.done - 0.35) / 0.7, 0, 1); act.mateHead(mateAt, true); const h = hats[shop.pick];
      if (k < 1) { flying.visible = true; tmp.set(stall.position.x + h.x, 1.3, stall.position.z + 0.12).lerp(mateAt, smooth(k)); tmp.y += sin(k * PI) * 2.6; flying.position.copy(tmp); flying.rotation.set(0, PI + smooth(k) * PI * 5, 0); }
      else { flying.visible = false; if (!G.hat) { G.hat = h.n; G.lost = false; act.party(1.4); sound.ding(6); } }
      if (shop.done > 1.9) { shop = null; G.stage = 'go'; document.body.classList.remove('shop'); }
    }
  }
  const hatAt = () => { let best = -1, bd = 0.34; hats.forEach((h, i) => { h.m.getWorldPosition(tmp); tmp.y += (h.mid || 0.6) + lift(tmp.x, tmp.z, camera.position); tmp.project(camera); const d = Math.hypot((tmp.x - ptr.x) * camera.aspect, tmp.y - ptr.y); if (d < bd) { bd = d; best = i; } }); return best; };

  // ---------- the treasure chest ----------
  const box = new THREE.Group(), lid = new THREE.Group(); scene.add(box); box.scale.setScalar(CHEST_K); box.add(lid); lid.position.set(0, 1.4, -1);
  const tub = mesh('chestBase', clay({ lump: 0.45, freq: 0.5, round: true }), box); tub.geometry.computeBoundingBox(); const wide = tub.geometry.boundingBox.max.x * CHEST_K, deep = tub.geometry.boundingBox.max.z * CHEST_K; mesh('chestLid', tub.material, lid); const farTub = mesh('chestBaseFar', tub.material, box), farLid = mesh('chestLidFar', tub.material, lid), topLid = lid.children[0]; /* lighter copies for when it's a long way off */ const cShade = shade('chest', CHEST_K);
  const LEAVES = ['#46a04a', '#7dbb3c', '#2f8a6b'], what = [['flowerPink', 'flowerPurple', 'flowerBlue'].map((n) => geometry(M[n])), LEAVES.map((c) => geometry(dye(M.jungleLeaf, 'jungle', c))), [0, 1, 2].map(() => geometry(M.lamb)), [0, 1, 2].map(() => geometry(M.cog))], FLOCK = 9; // what bounces out: a hint of where the chest leads
  const PER = 9, blooms = what[0].map((g) => { const m = new THREE.InstancedMesh(g, clay({ lump: 0.4, freq: 0.8, glow: 0.05 }), PER); m.frustumCulled = false; scene.add(m); return m; });
  const strewn = new THREE.InstancedMesh(spotGeo, shadowMaterial(blob, 0.78), PER * 3); strewn.renderOrder = -3; strewn.frustumCulled = false; scene.add(strewn); // the soft shadow under each of them
  const LIE = [-1.35, -1.35, 0, -1.48], REST = [M.flowerPink, M.jungleLeaf, null, M.cog].map((m, j) => m && Array.from({ length: 9 }, (_, i) => { const c = cos(LIE[j] * i / 8), d = sin(LIE[j] * i / 8); let low = 0; for (let v = 0; v < m.n; v++) low = max(low, Math.hypot(m.pos[v * 3], m.pos[v * 3 + 1]) * c + m.pos[v * 3 + 2] * d); return low; })), propped = (flat) => { const u = clamp(flat, 0, 1) * 8, i = min(7, floor(u)); return mix(REST[G.place][i], REST[G.place][i + 1], u - i); }; // how far its middle has to be off the ground, from standing on its edge to lying down, so that no part of it ever sinks in
  const petals = [], bed = (p) => { const n = size(), r = 0.7 * p.k * n; return max(...[[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([a, b]) => act.under(END - p.z * n - b, X(END) + p.x * n + a))) / n; }, floorAt = (x, z) => { if (G.place !== 2) return 0; const n = size(); x *= n; z *= n; const d = max(abs(x) / 5.4, z / 2.9); const k = 1 - smooth((d - 0.82) / 0.26); return (RISE * k - (G.river ? 0.26 * (1 - k) : 0)) / n; }; /* (in the river they have a paddle) */ let calm = 9, chest = { t: 0, lid: 0, vl: 0, hopT: 9 };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = V();
  function bloom(n, up) { for (let i = 0; i < n; i++) petals.push({ yaw: PI + (random() - 0.5) * 2.4, x: (random() - 0.5) * 2.6, y: 2.4 + G.high / size(), z: (random() - 0.5) * 1.2, vx: (random() - 0.5) * 8, vy: up + random() * 4.5, vz: (random() - 0.35) * 6, r: random() * 6, w: (random() - 0.5) * 9, k: (0.55 + random() * 0.45) * (G.place === 2 ? 1.5 : 1), t: 0 }); while (petals.length > PER * 3) petals.shift(); }
  function stepChest(dt, t) {
    const on = G.mode !== 'title' && END - G.run < seen(); box.visible = cShade.visible = on; for (const b of [...blooms, strewn]) b.visible = on && petals.length > 0; if (!on) return; farTub.visible = farLid.visible = END - G.run > 70; tub.visible = topLid.visible = !farTub.visible;
    if (G.stage === 'gone') act.travel(); const x = X(END), z = Z(END); chest.t += dt; chest.hopT += dt; calm += dt; G.chestT = chest.t; const wild3 = G.place === 2, n = size(), LONG = DIVE(); box.scale.setScalar(CHEST_K * n);
    if (G.stage === 'go' && G.run >= stopAt() - 0.4) { G.stage = 'chest'; chest.t = 0; document.body.classList.add('chest'); sound.sparkle(); }
    let open = 0, y = 0, tilt = 0;
    if (G.stage === 'chest') { const w = chest.t % 1.5; y = w < 0.5 ? 0.45 * sin(w / 0.5 * PI) : 0; tilt = w < 0.5 ? 0.05 * sin(w * 38) : 0; open = w < 0.5 ? 0.12 * sin(w / 0.5 * PI) : 0; }
    if (G.stage === 'open') { open = 1.95; if (chest.t > (wild3 ? 3.3 : chest.show || 1.5)) { G.stage = 'end'; chest.t = 0; document.body.classList.remove('chest'); document.body.classList.add('end'); act.ended(); } }
    if (G.stage === 'end') open = 1.95; // wide open, waiting: dive in to the next place, or the same place again?
    if (G.stage === 'leap') { open = chest.t > LONG + 0.05 ? 0 : 1.95; if (chest.t > LONG * 0.60 && !chest.stuck) { chest.stuck = true; sound.squelch(); act.party(0.9); } if (chest.t > LONG + 0.05 && !chest.shut) { chest.shut = true; chest.hopT = 0; sound.thud(); sound.sparkle(); bloom(wild3 ? 3 : 12, 5); } if (chest.t > LONG + 1.4) { G.stage = 'gone'; return; } }
    if (chest.hopT < 0.45) { y = 0.7 * sin(chest.hopT / 0.45 * PI); tilt = 0.07 * sin(chest.hopT * 40); }
    chest.vl += ((open - chest.lid) * 160 - chest.vl * 13) * dt; chest.lid = max(0, chest.lid + chest.vl * dt); lid.rotation.x = -chest.lid;
    box.position.set(x, y * n + G.high, z); box.rotation.z = tilt; cShade.position.set(x, 0.06 + G.high, z); cShade.scale.setScalar((wild3 ? 0.62 : 1) * n);

    petals.forEach((p) => { p.t += dt; p.bed = wild3 ? 0 : bed(p); const low = p.low = wild3 ? floorAt(p.x, p.z) : p.bed + propped(1) * p.k; if (p.y < low && !p.vy) p.y = low; if (wild3 && p.y <= low + 0.01 && p.vy <= 0 && random() < dt * 0.55) { p.vy = 3.4; p.turn = (random() - 0.5) * 2; } /* lambs keep hopping */ if (p.turn) { p.yaw += p.turn * dt * 2; if (p.y <= low) p.turn = 0; } if (p.y > low || p.vy > 0) { p.vy -= 12 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt; if (p.y < low) { p.y = low; p.vy = p.vy < -3 ? -p.vy * 0.35 : 0; p.vx *= 0.5; p.vz *= 0.5; if (!p.vy) { p.vx = p.vz = 0; } } } });
    petals.forEach((a, i) => { if (a.vy > 0) return; const R = 0.8 * a.k, e = ease(7, dt); // on the way down, each flower drifts to a spot of its own
      for (let j = 0; j < i; j++) { const c = petals[j]; if (c.vy > 0) continue; let dx = a.x - c.x, dz = a.z - c.z; const gap = R + 0.8 * c.k, d = Math.hypot(dx, dz) || 0.01; if (d >= gap) continue; const s = (gap - d) / d * 0.5 * e; dx = (dx || 0.01) * s; dz *= s; a.x += dx; a.z += dz; c.x -= dx; c.z -= dz; }
      const px = wide + R - abs(a.x), pz = deep + R - abs(a.z); if (px > 0 && pz > 0) { if (px < pz) a.x += (a.x < 0 ? -px : px) * e * 1.6; else a.z += (a.z < 0 ? -pz : pz) * e * 1.6; }
      if (wild3 && !G.sky && G.stage !== 'leap') { const u = a.x - G.o, w = a.z - (END - G.run), ux = 1.3 + R - abs(u), uz = 3 + R - abs(w); if (ux > 0 && uz > 0) a.x += (u < 0 ? -ux : ux) * e * 1.6; } }); // and not into the ute
    blooms.forEach((b, j) => { for (let i = 0; i < PER; i++) { const p = petals[i * 3 + j]; if (!p) m4.makeScale(0, 0, 0); else { const rest = wild3 ? (p.landed = p.landed || p.y < floorAt(p.x, p.z) + 0.02) : p.vy <= 0 && p.y < p.low + 0.9 * p.k ? 1 : 0; p.flat = (p.flat || 0) + (rest - (p.flat || 0)) * ease(8, dt); m4.compose(tmp.set(x + p.x * n, (wild3 ? p.y : max(p.y, p.bed + propped(p.flat) * p.k)) * n, z + p.z * n), wild3 ? q.setFromEuler(e.set(sin(p.r) * 0.9 * (1 - p.flat), p.yaw, cos(p.r) * 0.9 * (1 - p.flat))) : q.setFromEuler(e.set(LIE[G.place] * p.flat, 0, p.r)), sc.setScalar(p.k * n * min(1, p.t * 6))); } b.setMatrixAt(i, m4); const near = p && !wild3 ? clamp(1 - (tmp.y / n - p.bed - 0.3) / 3, 0, 1) : 0; const dark = near * n * (p ? p.k * (2.4 + 1.9 * near) : 0); m4.makeScale(dark, 1, dark); if (near) m4.setPosition(x + (p.x - 0.14 * p.k) * n, p.bed * n + 0.03, z + (p.z + 0.06) * n); strewn.setMatrixAt(i * 3 + j, m4); } b.instanceMatrix.needsUpdate = true; }); strewn.instanceMatrix.needsUpdate = true;
  }

  const VIEWS = [[V(4.4, 8.4, 24), V(0, 3.5, -4)], [V(7.4, 7.0, 8.5), V(3.9, 5.7, -18)], [V(7.6, 8.4, 30), V(-0.6, 4.3, -2)]], SKY = [[V(50, 26, 58), V(-4, 10, 19)], [V(54, 27, 66), V(-4, 8.5, 21)], [V(52, 25, 72), V(-3, 19, 9)]], eyeing = { on: false, p: V(), l: V() }; let tick = 0;
  const critters = buildCritters({ scene, M, blob, G, act, X, Z, seen, camera, next, onward, met }), wild = buildWild({ scene, M, blob, sheet: wildShadow, geo, G, act, X, Z, seen, camera, next, onward, met }), flock = buildFlock({ scene, M, blob, sheet: farmShadow, geo, G, act, X, Z, seen, camera, onward, met });

  // ---------- feeding time: when something hungry is coming, the collector holds up a snack, and throws it ----------
  const FOOD = { snag: mesh('snag', fine, scene), fish: mesh('fish', fine, scene), flower: mesh('flowerPink', fine, scene) }, SOON = 3.2; for (const k in FOOD) FOOD[k].visible = false;
  let toss = null, held = 0, last = null; const palm = V(), was = V();
  const meal = () => { // what's hungry, if anything
    if (G.place > 1) return null;
    if (!onward() || G.stage !== 'go' || G.mode !== 'collect' || G.tall || cut || toss) return null; const pace = max(G.speed, 4);
    const d = bite && !bite.how && !met.has(bite.d) && BEASTS[G.place].root.visible ? bite.d : null, tb = d ? (d.at + 1.3 - G.run) / pace : 9; if (tb < SOON && tb > 0.10) return { food: 'snag', long: min(0.55, max(0.12, tb * 0.7)), who: d };
    if (G.place) { const b = critters.hungry(SOON); return b ? { food: 'flower', long: 0.5, who: b } : null; }
    const r = RIVERS.find((q) => G.run < q.at), left = r ? (r.at - G.run) / pace : 9; return r && !met.has(r) && left < SOON + 0.4 && left > 0.35 ? { food: 'fish', long: 0.75, who: r } : null;
  };
  function feed() {
    if (G.place > 1) return extra().press();
    const m = meal(); if (!m) return false; act.hand(palm); toss = { ...m, t: 0, from: palm.clone(), p: palm.clone(), done: false }; met.add(m.who); sound.toss(); act.count('fed');
    if (m.food === 'snag') { bite.how = 'fed'; bite.t = 0; bite.ate = false; bite.wait = m.long; BEASTS[G.place].snack.geometry = geo.snag; } else if (m.food === 'flower') critters.feed(m.long); else m.who.side = G.o > 0 ? -1 : 1; // the fish goes to the side they're not on
    return true;
  }
  function stepFood(dt, t) {
    const m = meal(); held += ((m ? 1 : 0) - held) * ease(14, dt); G.hold = !!m; G.five = G.place > 1 ? extra().five : 0; G.brace = G.place > 1 && extra().holding; if (m) last = m.food; for (const k in FOOD) FOOD[k].visible = false; act.hand(palm);
    if (last && held > 0.03 && !toss) { const f = FOOD[last]; f.visible = true; f.scale.setScalar(0.72 * held); f.position.set(palm.x, palm.y + (last === 'flower' ? 0.5 : last === 'fish' ? 0.42 : 0.22) * held + 0.06 * sin(t * 9), palm.z); f.rotation.set(last === 'fish' ? 1.2 : 0, last === 'fish' ? 0 : 0.3, (last === 'fish' ? 0.35 : 0.16) * sin(t * (last === 'fish' ? 24 : 9))); }
    if (!toss) return; const f = FOOD[toss.food], h = BEASTS[G.place].head; toss.t += dt; const k = min(1, toss.t / toss.long);
    if (toss.food === 'snag') { aim.set(0, -0.14, -1.42); h.updateWorldMatrix(true, false); h.localToWorld(aim); } else if (toss.food === 'flower') { critters.mouth(aim); } else aim.set(X(toss.who.at) + toss.who.side * 7, 0.1, Z(toss.who.at));
    if (!toss.done) { was.copy(toss.p); toss.p.lerpVectors(toss.from, aim, k); toss.p.y += sin(k * PI) * (toss.food === 'fish' ? 3 : 1.5); f.visible = true; f.scale.setScalar(mix(0.72, 1.05, k)); f.position.copy(toss.p); f.rotation.set(toss.t * 9, toss.food === 'fish' ? PI / 2 * -toss.who.side : 0, 0); }
    if (k >= 1 && !toss.done) { toss.done = true; if (toss.food === 'snag') { sound.chomp(); sound.yum(); } else if (toss.food === 'fish') { sound.splash(); sound.yum(); act.drops(aim, 16, 4); act.treat(tmp.copy(aim).setY(1), 3); act.party(1.2); } else { sound.yum(); act.treat(aim, 3); act.party(1.2); } }
    if (toss.done && toss.food === 'flower' && critters.root.visible && toss.t < 5) { f.visible = true; f.scale.setScalar(1); f.position.copy(aim); f.position.y -= 0.35; f.rotation.set(0.5, 0, 0.3 * sin(t * 6)); } else if (toss.done) toss = null; // the bee flies off with its flower
  }

  // one press of the button, from the remote or a controller
  function press(pointed) {
    if (G.stage === 'shop' && shop && shop.done < 0 && shop.t > 0.5) {
      if (pointed) { const h = hatAt(); if (h < 0) return true; shop.pick = h; } const n = shop.cost;
      shop.done = 0; flying.geometry = geo[hats[shop.pick].n]; act.pay(n, tmp.set(stall.position.x, 2.4, stall.position.z)); sound.pay(n); act.price(0); return true;
    }
    if (G.stage === 'chest' && chest.t > 0.4) { G.stage = 'open'; chest.t = 0; chest.vl = 6; sound.creak(); sound.sparkle(); if (G.place === 3) chest.show = act.reveal(); else sound.hooray(); bloom(G.place === 2 ? FLOCK : PER * 3, 6); act.burst(tmp.set(X(END), 2.6 * size() + G.high, Z(END)), 26, 6); if (G.place !== 3) act.party(2); return true; }
    if (G.stage === 'open') calm = 0; return G.stage !== 'go';
  }

  // ---------- what the baby dinosaur can't walk through ---------- tall things turn it aside; it bounces on the backs of low, soft ones
  const POOL = Array.from({ length: 40 }, () => ({})), solids = []; let used = 0;
  const add = (x, z, r, low, top, hit = null, who = null, tall = false) => { if (used < POOL.length) solids.push(Object.assign(POOL[used++], { x, z, r, low, top, hit, who, tall })); }, dunk = (k) => { k.vy -= 7; act.drops(tmp.copy(k.g.position).setY(0.2), 8, 2.6); };
  function solid() {
    solids.length = used = 0; if (G.sky) return solids; if (G.place === 1) critters.solids(add); else if (G.place > 1) extra().solids(add);
    if (G.place < 2 && BEASTS[G.place].root.visible) { const a = BEASTS[G.place].head.getWorldDirection(aim); for (const k of G.place ? [0.5, 1.6] : [0.2, 1.2]) add(hp.x - a.x * k, hp.z - a.z * k, G.place ? 1.15 : 0.75, hp.y - a.y * k - (G.place ? 1.1 + 0.5 * k : 0.6 + 0.4 * k), hp.y + 1, null, null, true); } // the big head, when it comes right down
    for (const k of sharks) if (k.g.visible && k.y > -2.6) add(k.g.position.x - sin(k.turn) * -0.5, k.g.position.z + cos(k.turn) * 0.5, 0.95, -1, k.y + 2.5, dunk, k);
    if (box.visible && G.place !== 2) for (const o of [-1.45, 0, 1.45]) add(X(END) + o, Z(END), 1.95, 0, 2.6, null, null, true); return solids;
  }

  return {
    solid, whip: (x) => (G.place === 2 ? wild.whip(x) : null),
    press, skipShop() { if (shop && shop.done < 0) { shop = null; G.stage = 'go'; document.body.classList.remove('shop'); act.price(0); } }, // found a hat in the wardrobe instead
    pick(d) { if (shop && shop.done < 0) { ptr.seen = false; shop.pick = clamp(shop.pick + d, 0, 2); sound.swipe(); } },
    fresh() { blooms.forEach((b, i) => { b.geometry = what[G.place][i]; }); G.high = G.place === 2 ? RISE : G.river ? ISLE - 0.02 : 0; critters.root.visible = G.place === 1; critters.fresh(); wild.fresh(); flock.fresh(); met.clear(); toss = null; held = 0; last = null; G.hold = false; for (const k in FOOD) FOOD[k].visible = false; bite = null; cut = null; crossed.clear(); shop = stocked = null; flying.visible = BEASTS[0].snack.visible = BEASTS[1].snack.visible = false; petals.length = 0; chest = { t: 0, lid: 0, vl: 0, hopT: 9 }; for (const k of sharks) { k.o = 4; k.y = DOWN; k.v = k.vy = k.froth = k.pitch = 0; k.duck = null; } G.gap = 0; },
    // how fast to go, and (when the ute drives itself, or must stop) where across the road
    speed(v) {
      if (G.stage !== 'go') return 0; if (G.f < 0) return v; const stop = (at, k = 1.5) => { const left = at - G.run; if (left > -3) v = min(v, max(left * k, 0.8)); };
      if (G.sky) { if (G.run > END - 150) stop(stopAt() + 0.2, 0.55); return v; } // a long gentle glide
      if (G.place === 3) v = flock.speed(v); if (G.lost) for (const k of stalls(G)) if (G.run < k.at + 1.5) stop(k.at + 1.2); if (G.run > END - 60) stop(stopAt() + 0.2); return v;
    },
    edge(side, there) { const run = there ?? G.run, big = G.tall && there === undefined ? 1 : 0; /* big: a robot or a dinosaur has wide shoulders */ // how far across the ute may go: wide open, but narrower beside the stall, the dinosaur and the river
      if (G.sky) return 8.8; let e = G.river ? min(6.3, reach(G.place, run, fork.lane, side) - 1.25) : 8.8; /* the boat stays off the banks */ const near = (at, half, cap) => { const d = abs(at - run) - half; if (d < 28) e = min(e, mix(cap, 8.8, smooth(clamp(d / 28, 0, 1)))); };
      for (const k of stalls(G)) if (side > 0) near(k.at, 5 + big, (G.river ? 4.1 : 5) - 1.7 * big); if (G.place < 3) near(HELLO, 4 + big, 4.7 - 0.7 * big); /* the posts of the welcome sign */ if (G.place === 3) { flock.edge(e, side, near); return min(e, flock.inner(side, run)); } if (G.place < 2) for (const d of DINOS) if (d.side === side) near(d.at, 9 + 3 * big, 7.2 - 2.7 * big); for (const r of rivers(G)) near(r.at, 9, 7.2); return e;
    },
    drift(o) {
      if (G.f < 0) return o; if (G.sky) return G.run > END - 125 ? 0 : G.mode === 'collect' ? o * 2.2 : o; if (G.run > END - 45) return 0; if (G.lost) for (const k of stalls(G)) if (abs(k.at - 6 - G.run) < 16) return 3.3; if (G.place === 3) return flock.drift(G.mode === 'collect' ? flock.wander(o) : o); if (G.mode !== 'collect') return o;
      if (G.place > 1) return wild.drift(o); DINOS.forEach((d) => { if (d.at - G.run < 36 && G.run < d.at + 3) o = -d.side * 2; }); // near enough for it to take the hat, unless the collector feeds it
      if (G.place) return critters.drift(o); RIVERS.forEach((r, i) => { const d = r.at - G.run; if (d < 40 && d > -4) { if (d > 38) G.dodge = sharks[0].o > 0 ? -1 : 1; o = G.plan.cut === i ? sharks[0].o : r.sharks > 1 ? 0 : 3.3 * G.dodge; } }); return o;
    },
    get lookAtStall() { return !!shop; }, get friend() { return G.f > 0 && G.place < 2 && BEASTS[G.place].root.visible && hp.z < Z(G.run - 6) ? hp : null; }, // the other dinosaur's head
     get cutting() { return !!cut; }, get tied() { return G.place === 3 && !G.sky && flock.tied; }, // tied: no turning round just now
    coinAt(run) { if (G.place === 3 || G.sky) return 0; if (G.place > 1) return wild.coinAt(run); const d = DINOS.find((q) => run > q.at - 30 && run < q.at + 10); if (d) return -d.side * 3.3; if (!G.place) return 0; /* near a dinosaur the coins show the safe side */ const g = GRUBS.find((q) => run > q.at - 26 && run < q.at + 9); return g ? g.dir * 4.4 : 0; }, // near a caterpillar the coins show the way round it
    get hungry() { return !!(G.place > 1 ? extra().meal() : meal()); }, feed, shift(z) { hp.z += z; critters.shift(z); wild.shift(z); flock.shift(z); if (toss) { toss.from.z += z; toss.p.z += z; } },
    busy(run, lane) { return G.sky ? false : G.place === 3 ? flock.busy(run, lane) : (G.place > 1 ? [...TREES, ...TAILS, ...SNEEZES] : [...DINOS, ...(G.place ? BEES : RIVERS)]).some((q) => run > q.at - 42 && run < q.at + 14); }, // where the button is for feeding, not jumping
    lead(dt, t) { if (G.place === 3) flock.lead(dt, t); }, step(dt, t) { tick = dt; stepFood(dt, t); stepSigns(); stepBeast(dt, t); if (G.place === 1) critters.step(dt, t); if (G.place === 2) wild.step(dt, t); if (G.place === 3) flock.step(dt, t); const wet = stepSharks(dt, t); stepShop(dt, t); stepChest(dt, t); return wet; },
    leap() { return G.stage === 'leap' ? clamp(chest.t / DIVE(), 0, 1) : G.stage === 'gone' ? 1 : -1; },
    get choosing() { return G.stage === 'end' && chest.t > 0.4 && calm > 0.7; }, poke() { calm = 0; }, // the two buttons are up, and nobody is just hammering the button
    dive() { if (!this.choosing) return; G.stage = 'leap'; chest.t = 0; act.fold(); document.body.classList.remove('end'); document.body.classList.add('chest'); sound.whee(); },
    // where a special moment wants the camera: position and what to look at
    camera(pos, look) {
      if (shop) { pos.set(SX(shop.q) + 5.9, 3.1, Z(shop.q.at) + 7.6); look.set(SX(shop.q) + 6.5, 1.95, Z(shop.q.at)); return true; }
      if (cut && cut.t < SHUT + 0.15) { pos.set(X(G.run) + G.o + 8.2, 4.2, Z(G.run) + 6.2); look.set(X(G.run) + G.o - 0.3, 1.2, Z(G.run) + 0.2); return true; }
      if (G.sky) { if (G.stage === 'go') return eyeing.on = false; const x = X(END), z = Z(END), k = eyeing.on ? 1 - exp(-2.6 * tick) : 1, T = SKY[G.stage === 'end' ? 1 : G.stage === 'leap' ? 2 : 0]; eyeing.on = true; eyeing.p.lerp(T[0], k); eyeing.l.lerp(T[1], k); pos.set(x, 0, z).add(eyeing.p); look.set(x, 0, z).add(eyeing.l); return true; } // from a good way off, to fit all of the plane in
      if (G.place === 3 && flock.camera(pos, look)) return true;
      if (G.stage !== 'go' && G.stage !== 'shop' && G.place === 2) { // from straight in front, to see its whole face, and close up for the wink
        const x = X(END), z = Z(END), T = G.stage === 'end' ? VIEWS[2] : G.stage === 'open' && chest.t > 0.75 && chest.t < 2.85 ? VIEWS[1] : VIEWS[0], k = eyeing.on ? 1 - exp(-3.4 * tick) : 1; eyeing.on = true; eyeing.p.lerp(T[0], k); eyeing.l.lerp(T[1], k); pos.set(x, 0, z).add(eyeing.p); look.set(x, 0, z).add(eyeing.l); return true; } eyeing.on = false;
      if (G.stage !== 'go' && G.stage !== 'shop') { const x = X(END), z = Z(END); if (G.stage === 'end') { pos.set(x + 11.6, 6, z + 20.6); look.set(x - 1.3, 1.5, z + 3.4); } else { pos.set(x + 9.6, 5, z + 16.2); look.set(x - 1.2, 2.3, z + 3); } return true; } // further back while they choose, so that the ute and the chest fit between the buttons
      return false;
    },
    hint(out) { // where a little hand should point, if anywhere
      if (G.stage === 'chest' && chest.t > 1) { const n = size(); out.set(X(END) + 0.4 * n, 1.2 * n + G.high, Z(END) + 1.6 * n); return true; } if (shop && shop.done < 0 && shop.t > 2.5 && !ptr.seen) { hats[shop.pick].m.getWorldPosition(out); out.y += 0.4; return true; } return false;
    },
    showAll(on) { for (const [m] of SIGNS) m.frustumCulled = !on; critters.showAll(on); wild.showAll(on); flock.showAll(on); if (on) critters.root.visible = true; for (const o of [spot, ...BEASTS.flatMap((b) => [b.root, b.snack, ...b.shades]), ...sharks.flatMap((k) => [k.g, k.f]), stall, sShade, flying, ...Object.values(FOOD), box, cShade, ...blooms, strewn, ...SIGNS.flat()]) o.visible = on; if (on) { petals.push({ x: 0, y: 1, z: 0, vx: 0, vy: 0, vz: 0, r: 0, w: 0, k: 1, t: 1 }); } },
    gaze: (dt) => (G.place === 3 && !G.sky ? flock.gaze(dt) : 0), tight: (run, lane) => G.place === 3 && flock.tight(run, lane) || (G.place < 3 && abs(run - HELLO) < 3), headroom: () => (G.mode === 'title' ? 1 : G.place === 3 ? flock.headroom() : HELLO - G.run < 15 && HELLO - G.run > -3 ? 0 : 1), low: () => (G.place === 3 && G.mode !== 'title' && !G.sky ? flock.low() : 0),
    test: { sharks, critters, wild, flock, met, FOOD, hp, SIP, BEASTS, get toss() { return toss; }, get bite() { return bite; }, get shop() { return shop; }, get chest() { return chest; }, petals, hats },
  };
}
