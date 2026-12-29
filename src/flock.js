// What happens at the farm. The ute gets a woolly coat in the shearing shed. Then the road splits: on the left, a wind turbine scoops the ute up and swings it right
// over the top, and on the right a mob of sheep leaps over it, one by one, and there's a sheep as big as a hill. The wind blows the wool off again. Nobody loses here either.
import * as THREE from 'three';
import { clay, shadowMaterial, geometry, shared } from './clay.js';
import { LIGHT, FARM_SHADOWS } from './baked.js';
import { LOOP, CHEST } from './world.js';
import { GATE, SHED, POST, BIG, MOBS, RIDES, GUSTS, HOPS, ROOS, WOMBATS, LAMBS, BOUNCE, COW, TRACTOR, taken } from './farm.js';
import { fork, gap, mid, laneX, hill, hillAt } from './hills.js';
import * as sound from './sound.js';

const { min, max, abs, sin, cos, exp, floor, atan2, PI, random, hypot } = Math, TAU = 2 * PI, END = LOOP * 2 + CHEST;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - exp(-r * dt), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), K = 1.12; // K: how much bigger the shed is than it was sculpted

export function buildFlock({ scene, M, blob, sheet, geo, G, act, X, Z, seen, camera, onward, met }) {
  const root = new THREE.Group(); scene.add(root); root.visible = false;
  const soft = clay({ lump: 0.42, freq: 0.55, round: true }), wood = clay({ lump: 0.45, freq: 0.3, round: true, snowy: true, stiff: true }), hide = clay({ lump: 0.5, freq: 0.13, round: true, snowy: true, stiff: true }), still = clay({ lump: 0.5, freq: 0.24, round: true, snowy: true, stiff: true, baked: true }), gold = clay({ lump: 0.5, freq: 0.62, glow: 0.10, baked: true, stiff: true });
  const mesh = (g, mat, parent = root) => { const m = new THREE.Mesh(typeof g === 'string' ? geometry(M[g]) : g, mat); if (typeof g === 'string') m.name = g; m.frustumCulled = false; parent.add(m); return m; }, stays = [], stay = (m) => { m.geometry.boundingSphere.radius += 18; stays.push(m); return m; }, /* stay: a big thing that stands in one place, so it needn't be drawn once it's behind. The land it stands on dips, so its edges are guessed generously */ group = (parent = root) => { const g = new THREE.Group(); parent.add(g); return g; };
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2); const many = (g, mat, n) => { const m = new THREE.InstancedMesh(typeof g === 'string' ? geometry(M[g]) : g, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); root.add(m); return m; };
  const TILES = Object.keys(FARM_SHADOWS), DOWN = Math.max(4, Math.ceil(TILES.length / 4)), shade = (name, k = 1) => { const h = FARM_SHADOWS[name] * k, N = 12, g = new THREE.PlaneGeometry(h * 2, h * 2, N, N), i = TILES.indexOf(name), u = g.attributes.uv; g.rotateX(-PI / 2); for (let j = 0; j < u.count; j++) u.setXY(j, (i % 4 + u.getX(j)) / 4, (DOWN - 1 - floor(i / 4) + u.getY(j)) / DOWN); const m = mesh(g, shadowMaterial(sheet, 0.6)); m.position.y = 0.06; m.renderOrder = -4; return m; };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(0, 0, 0, 'YXZ'), s4 = V(), tmp = V(), aim = V(), job = () => G.mode === 'collect', odd = (n, k) => { const v = sin(n * 91.7 + k * 47.3) * 9301.7; return v - floor(v); };
  const put = (m, i, x, y, z, sx, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => m.setMatrixAt(i, m4.compose(tmp.set(x, y, z), q4.setFromEuler(e3.set(rx, ry, rz)), s4.set(sx, sy, sz)));
  const LX = (q) => (q.lane && fork.on ? laneX(q.at, q.lane) : X(q.at)), mine = (q) => !q.lane || q.lane === fork.lane, playing = () => G.mode !== 'title', robot = () => G.tall && G.car !== 'dino', coming = (list, by) => { const l = list.filter(mine); return G.back ? l.findLast((q) => q.at < G.run + by) : l.find((q) => G.run < q.at + by); }, nearby = (list) => list.reduce((a, q) => (!a || abs(q.at - G.run) < abs(a.at - G.run) ? q : a), null), pace = () => max(G.speed, 4), shown = (at) => playing() && abs(at - G.run) < seen();

  // ---------- loose tufts of wool ----------
  const TUFTS = 60, tuftMesh = many('woolTuft', soft, TUFTS), tufts = Array.from({ length: TUFTS }, () => ({ t: 9, life: 1 }));
  function fluff(n, x, y, z, wide, v, vz = 0) { for (const l of tufts) { if (!n) break; if (l.t < l.life) continue; n--; const a = random() * TAU; Object.assign(l, { t: 0, life: 1.3 + random() * 1.0, x: x + (random() - 0.5) * wide, y: y + (random() - 0.5) * wide * 0.5, z: z + (random() - 0.5) * wide, vx: cos(a) * v, vy: v * (0.3 + random() * 0.7), vz: sin(a) * v + vz, r: random() * 6, w: (random() - 0.5) * 7, k: 0.5 + random() * 0.55 }); } }
  function stepTufts(dt) { let n = 0; for (const l of tufts) { l.t += dt; if (l.t >= l.life) continue; l.vy -= 5 * dt; l.vx *= exp(-0.9 * dt); l.x += l.vx * dt; l.y = max(0.15, l.y + l.vy * dt); l.z += l.vz * dt; l.r += l.w * dt; put(tuftMesh, n++, l.x, l.y, l.z, l.k * min(1, l.t * 8, (l.life - l.t) * 4, max(0, hypot(l.x - camera.position.x, l.z - camera.position.z) - 1.5) / 4), undefined, undefined, l.r, l.r * 0.7, l.r * 0.4); } tuftMesh.count = n; tuftMesh.visible = n > 0; tuftMesh.instanceMatrix.needsUpdate = true; }

  // ---------- sheep that move: every one that isn't just standing about in a paddock ----------
  const PENS = [['sheepFine', 10], ['sheep', 22], ['sheepFar', 26], ['sheepDot', 26]].map(([n, c]) => Object.assign(many(n, soft, c), { name: 'sheep' })), dark = many(flat, shadowMaterial(blob, 0.62), 60), count = [0, 0, 0, 0]; let shades = 0; dark.renderOrder = -3;
  const sheep = (x, y, z, yaw, { pitch = 0, k = 1, squash = 0, fine = false, top = 0 } = {}) => { // top: what it's standing on
    const d = hypot(x - camera.position.x, z - camera.position.z), j = fine ? 0 : d < 36 ? 1 : d < 105 ? 2 : 3, m = PENS[j]; if (count[j] < m.instanceMatrix.count) put(m, count[j]++, x, y, z, k * (1 + squash * 0.5), k * (1 - squash), k * (1 + squash * 0.5), pitch, yaw); if (top || shades >= 60 || d > 170) return; const h = max(0, y) / LIGHT[1] * 0.7, w = (2.5 + y * 0.12) * k; put(dark, shades++, x - LIGHT[0] * h, 0.05, z - LIGHT[2] * h, w, 1, w); };
  // here and there one stands right beside the road, and hops for joy when they go by
  const EVERY = 19, joy = { said: 0, next: 0, moo: 8 };
  function stepFriends(dt, t) {
    joy.next -= dt; joy.moo -= dt; if (joy.moo < 0 && playing()) { joy.moo = 14 + random() * 14; sound.cow(0.9 + random() * 0.25, 0.35 + random() * 0.3); } const here = playing() ? G.run : G.s, back = playing() && !G.back ? 24 : 150, first = Math.ceil((here - (G.back ? 280 : back)) / EVERY), last = floor((here + (G.back ? 24 : playing() ? 285 : 60)) / EVERY);
    for (let n = first; n <= last && n < first + 24; n++) { const run = n * EVERY + 6 * odd(n, 1), g = fork.on ? gap(run) : 0, lane = g ? (n % 2 ? 1 : -1) : 0, sd = lane && g < 26 ? lane : odd(n, 2) < 0.5 ? -1 : 1, u = lane * g + sd * (10.3 + 0.7 * odd(n, 3)); if (odd(n, 5) < 0.22 || taken(run, u) || (playing() && run > END - 20)) continue;
      const x = mid(run) + u, z = playing() ? Z(run) : -run, d = run - here, near = abs(d) < 24 && (!lane || lane === fork.lane || !fork.lane), k = near ? smooth((24 - abs(d)) / 8) : 0, a = t * 8.5 + n * 2, hop = abs(sin(a)) * k * 0.95, look = atan2(-(X(G.run) + G.o - x), -(-G.s - z)), rest = odd(n, 4) * TAU;
      sheep(x, hop, z, rest + atan2(sin(look - rest), cos(look - rest)) * k, { k: 1.08, pitch: 0.16 * cos(a) * k, squash: 0.10 * k * (abs(sin(a)) < 0.25 ? 1 : -0.4) }); if (near && joy.said !== n && joy.next < 0 && d < 16 && playing()) { joy.said = n; joy.next = 6 + random() * 6; sound.baa(0.9 + 0.35 * odd(n, 6), 0.5); } }
  }

  // ---------- lambs ---------- some days there are some out in the paddocks with their mum, and they're always twins. They chase each other round and round, then stop to watch the road, and bounce on the spot
  const TWINS = [['lamb', 6], ['lambFar', 8], ['lambDot', 10]].map(([n, c]) => Object.assign(many(n, soft, c), { name: 'lamb' })), born = [0, 0, 0]; let twins = [], bleat = 0;
  const lambing = () => { const got = []; for (const q of LAMBS) if (random() < 0.22 && !got.some((k) => abs(k.at - q.at) < 18 && abs(k.u - q.u) < 14)) got.push(q); twins = got.map((q, i) => ({ q, a: random() * TAU, v: 0, k: random() * 7, kids: [0, 1].map((j) => ({ j, x: 0, z: 0, yaw: 0, step: random(), hop: 0 })) })); };
  function stepLambs(dt, t) {
    born.fill(0); bleat -= dt; if (playing()) for (const w of twins) { const { q } = w, d = q.at - G.run; if (!shown(q.at) || !!q.split !== fork.on) continue;
      const x = mid(q.at) + q.u, z = Z(q.at), out = Math.sign(q.u - (q.split ? Math.sign(q.u) * gap(q.at) : 0)) || 1, near = abs(d) < 34; w.k = (w.k + dt) % 7.5; const chase = w.k < 4.4; w.v += ((chase ? 4.1 : 0) - w.v) * ease(chase ? 3 : 2.2, dt); w.a += w.v / 1.55 * dt;
      sheep(x + out * 3.3, 0, z - 0.4, out * 1.2 + 0.3 * sin(t * 0.4 + q.at), { k: 1.05 }); if (near && bleat < 0 && !chase) { bleat = 5 + random() * 5; sound.baa(1.75, 0.34); sound.baa(1.9, 0.26, 0.35); }
      for (const l of w.kids) { const a = w.a - l.j * 1.05, run = min(1, w.v / 2.4), px = x + 1.55 * cos(a), pz = z + 1.75 * sin(a), look = atan2(-(X(G.run) + G.o - px), -(-G.s - pz)), face = run > 0.35 ? atan2(1.55 * sin(a), -1.75 * cos(a)) : look; l.yaw += atan2(sin(face - l.yaw), cos(face - l.yaw)) * ease(9, dt);
        l.step += dt * (run > 0.35 ? 2.5 : 1.9); const s = l.step % 1, leaps = run > 0.35 ? 1 : sin(t * 0.9 + l.j * 2.4 + q.at) > 0.1 ? 1 : 0; l.hop += (leaps - l.hop) * ease(6, dt); const up = 4 * s * (1 - s) * l.hop, y = up * (run > 0.35 ? 0.42 : 0.62), pitch = l.hop * (run > 0.35 ? 0.42 : 0.10) * cos(s * PI), sq = 0.13 * l.hop * exp(-s * 9), far = hypot(px - camera.position.x, pz - camera.position.z), j = far < 34 ? 0 : far < 90 ? 1 : 2, m = TWINS[j];
        if (born[j] < m.instanceMatrix.count) put(m, born[j]++, px, y, pz, 1 + sq * 0.5, 1 - sq, 1 + sq * 0.5, pitch, l.yaw + (l.j && leaps && run < 0.35 ? 0.5 * sin(t * 1.9) : 0)); if (shades < 60 && far < 150) put(dark, shades++, px - LIGHT[0] * y, 0.05, pz - LIGHT[2] * y, 1.35, 1, 1.35); } }
    TWINS.forEach((m, i) => { m.count = born[i]; m.visible = born[i] > 0; m.instanceMatrix.needsUpdate = true; });
  }

  // ---------- the big sign over the road, with somebody sitting on it ----------
  const gate = stay(mesh('welcome', wood)), gateShade = shade('welcome'), post = stay(mesh('signpost', wood)), postShade = shade('signpost', 1.25); post.scale.setScalar(1.25);
  function stepSigns(t) {
    gate.visible = gateShade.visible = shown(GATE); if (gate.visible) { const x = mid(GATE), z = Z(GATE), k = smooth((26 - abs(GATE - G.run)) / 10); gate.position.set(x, 0, z); gateShade.position.set(x, 0.06, z); [[-4.6, 0.5], [5.2, -0.4]].forEach(([dx, r], i) => { const a = t * 8 + i * 1.7; sheep(x + dx, 11.46 + abs(sin(a)) * 0.6 * k, z, PI + r, { k: 0.95, pitch: 0.12 * cos(a) * k, top: 1 }); }); }
    post.visible = postShade.visible = shown(POST); if (post.visible) { post.position.set(mid(POST), 0, Z(POST)); postShade.position.set(mid(POST), 0.06, Z(POST)); }
  }

  // ---------- the shearing shed: in one end as a ute, out the other as a sheep ----------
  const sheds = ['shed', 'shedFar', 'shedDot'].map((n) => { const m = stay(mesh(n, wood)); m.scale.setScalar(K); return m; }), shedShade = shade('shed', K); let shorn = { cut: false, done: false };
  function stepShed(dt) {
    const d = SHED - G.run, on = shown(SHED), lod = abs(d) < 62 ? 0 : abs(d) < 150 ? 1 : 2; sheds.forEach((m, i) => { m.visible = on && i === lod; m.position.set(mid(SHED), 0, Z(SHED)); }); shedShade.visible = on; shedShade.position.set(mid(SHED), 0.06, Z(SHED)); if (!on || !onward()) return;
    if (!shorn.cut && d < 11 && d > 0) { shorn.cut = true; sound.shears(); } if (shorn.cut && !shorn.done && d > -8) { if (random() < dt * 26) fluff(1, X(G.run) + G.o + (random() - 0.5) * 3, 1.2 + random() * 2.4, Z(G.run + 2), 1, 2.4); }
    if (!shorn.done && d < 0.5 && d > -20) { shorn.done = true; if (!robot()) { act.wool(true); act.party(1.5); act.count('woolly'); } fluff(24, X(G.run) + G.o, 2, Z(G.run), 2.6, 4.4, -G.speed * 0.6); sound.baa(0.75, 1); }
  }

  // ---------- a mob of sheep on the road ---------- whistle, and they line up and leap over the ute, one by one, like counting sheep
  const CREW = 8, LEAP = 1.15; let mob = null, gazing = 0;
  function stepMob(dt, t) {
    const q = playing() ? coming(MOBS, 26) || nearby(MOBS) : null; if (!q || !fork.on || abs(q.at - G.run) > seen()) { mob = null; return; }
    if (!mob || mob.q !== q) mob = { q, how: null, wait: 0, said: false, crew: Array.from({ length: CREW }, (_, i) => ({ i, run: q.at - 11 + i * 3.1, o: -10.6 - 2.4 * odd(i, 1), y: 0, t: -1, done: false, yaw: 0, paid: false })) };
    const live = mine(q) && fork.lane && onward() && !met.has(q), d = q.at - G.run; if (live && d < 74 && !mob.said) { mob.said = true; sound.baa(0.8, 0.9); sound.baa(1.1, 0.7, 0.25); }
    if (live && !mob.how) { if (!job() && d < 30) whistle(); else if (G.speed < 1.2 && d < 22) { mob.wait += dt; if (mob.wait > 3.2) { mob.how = 'shoo'; met.add(q); sound.horn(); act.count('shoo'); } } }
    if (mob.how === 'leap' && d < -16) met.add(q); if (live) { act.mateHead(aim); mob.top = min(mob.top ?? 9, aim.y); } const H = G.tall ? 7.6 : clamp(((mob.top ?? 3) + 1.3) / 0.88, 5.0, 7.6), side = min(-6.3, G.o - 5.2); // high enough for whoever stands on top. side: they wait well clear of whatever is coming, even if it's driving along the edge
    for (const b of mob.crew) {
      const ox = LX(q) - mid(q.at), x = () => mid(b.run) + (q.lane * gap(b.run)) + b.o, z = Z(b.run); let to = b.o, v = 5.2, pitch = 0, squash = 0, yaw = PI / 2 * 0.2 * (b.i % 3 - 1), moving = 0;
      if (b.t >= 0) { // up and over
        b.t += dt / LEAP; const k = min(1, b.t); if (k < 0.62) { b.mid += clamp(G.o - b.mid, -8 * dt, 8 * dt); b.to = 2 * b.mid - b.from; } /* always over the middle of the car, even if it swerves */ b.o = mix(b.from, b.to, k); b.y = H * 4 * k * (1 - k); pitch = 0.75 * (0.5 - k); yaw = -PI / 2; squash = -0.10; if (!b.paid && k > 0.5) { b.paid = true; if (b.i % 2) act.treat(aim.set(x(), b.y, z), 1); } if (k >= 1) { b.t = -1; b.y = 0; b.done = true; b.land = 0; sound.thud(); }
      } else {
        if (mob.how === 'leap' && !b.done) { to = side; v = 13; const near = live && b.run - G.run < pace() * LEAP * 0.5 + 3.6 && b.run > G.run - 3; if (near && G.o - b.o < 4.4) b.done = b.stay = true; /* no room to jump: out of the way instead */ else if (near) { b.t = 0; b.from = b.o; b.mid = G.o; b.to = 2 * G.o - b.o; sound.hop(); sound.baa(0.9 + b.i * 0.07, 0.6); act.count('leaps'); } }
        else if (mob.how === 'shoo') { to = 9.2 + 2 * odd(b.i, 2); v = 6; } else if (b.stay) { to = min(b.o, side - 0.4); v = 13; } else if (b.done) { to = max(b.o, 8.4 + 2 * odd(b.i, 2)); v = 3; } else if (live && d < 66) to = (b.i % 3 - 1) * 2.7 + 0.8 * odd(b.i, 3);
        const s = clamp((to - b.o) * 6, -v, v); b.o += s * dt; moving = min(1, abs(s) / 2); if (moving > 0.2) yaw = s > 0 ? -PI / 2 : PI / 2; else if (b.done) yaw = -PI / 2 + 1.2 * odd(b.i, 4); else yaw = PI + 0.5 * sin(b.i * 2); b.y = abs(sin(t * 11 + b.i)) * 0.42 * moving; pitch = 0.10 * sin(t * 11 + b.i) * moving; b.land = (b.land ?? 9) + dt; if (b.land < 0.5) squash = 0.22 * exp(-b.land * 8) * cos(b.land * 24); }
      { const dz = b.run - G.run, dx = b.o - G.o; if (q.lane === fork.lane && dz > -G.reach[1] - 0.6 && dz < G.reach[0] + 0.8 && b.y < (mob.top ?? 3) + 0.5 && abs(dx) < 1.95) { const p = (dx < 0 ? -1.95 : 1.95) - dx; b.o += p; if (b.t >= 0) { b.from += p; b.to += p; b.mid += p; } } } // swerving about? Then it's nudged aside, never driven through
      b.yaw += atan2(sin(yaw - b.yaw), cos(yaw - b.yaw)) * ease(12, dt); sheep(x(), b.y, z, b.yaw, { pitch, squash, fine: b.t >= 0 || (abs(b.run - G.run) < 9 && mob.how === 'leap'), k: 1.12 });
    }
  }
  const squish = (b) => { if (!(b.t >= 0)) b.land = 0; sound.baa(1.2, 0.5); };
  const whistle = () => { mob.how = 'leap'; sound.whistle(); act.party(0.9); act.count('whistle'); };

  // ---------- kangaroos and wombats ---------- now and then one comes bounding across the road, or trundling. Bump into it and the ute bounces back, and off it hops (or rolls), none the worse
  const roos = [0, 1, 2].map((i) => {
    const g = group(), body = group(g), wom = i > 1, sh = mesh(flat, shadowMaterial(blob, 0.66)); g.rotation.order = 'YXZ'; sh.renderOrder = -3; if (wom) { body.position.y = 0.86; const all = group(body); all.position.y = -0.86; mesh('wombat', soft, all); return { g, body, sh, wom, q: null, step: 0, feet: [[-0.36, -0.52], [0.36, -0.52], [-0.40, 0.72], [0.40, 0.72]].map(([x, z]) => { const l = mesh('wombatLeg', soft, all); l.position.set(x, 0.50, z); return l; }) }; } // it rolls over about its middle
    const legs = mesh('rooLegs', soft, body), tail = mesh('rooTail', soft, body); mesh('rooBody', soft, body); legs.position.set(0, 1.10, 0.18); tail.position.set(0, 0.95, 0.62); return { g, body, legs, tail, sh, wom, q: null };
  }), STRIDE = 0.56; let leaps = []; // leaps: where they'll be, this time
  const startle = (r, x) => { if (r.how === 'over' || r.how === 'away') return; r.how = 'over'; r.hop = 0.02; r.dir = r.g.position.x < x ? -1 : 1; }; // the baby dinosaur ran into it
  const plan = () => { leaps = ROOS.filter(() => random() < 0.38).map((q) => ({ ...q, side: random() < 0.5 ? -1 : 1, early: 1.75 + random() * 0.75, stops: random() < 0.4 })).concat(WOMBATS.filter(() => random() < 0.5).map((q) => ({ ...q, wom: true, side: random() < 0.5 ? -1 : 1, early: 2.5 + random() * 0.8, stops: random() < 0.4 }))); };
  // Are they touching? What they drive and the animal are both boxes, turned whichever way they're facing. They're apart if there's a gap between them from any of the four ways to look. into: how far in it is from the front (or the back), and from the side
  const into = { z: 0, x: 0, dx: 0, a: 0 }; function touch(r, d) {
    if (!playing() || G.sky || (G.fly && G.fly.on) || r.y > 2.2 || G.y > (r.wom ? 1.5 : 2.6) || !mine(r.q) || (r.q.lane && !fork.lane)) return false; const bot = robot(), [F, K, W] = bot ? [1.2, 1.2, 1.4] : G.body, a = G.facing, c = cos(a), s = sin(a), cy = cos(r.yaw), sy = sin(r.yaw), L = r.wom ? 1.36 : 1.05, N = r.wom ? 0.60 : 0.56, P = (F + K) / 2, e = (F - K) / 2;
    into.dx = LX(r.q) + r.o - X(G.run) - G.o; const x = into.dx + s * e, z = -d + (d > 0 ? 0.022 * G.speed : 0) /* (the next picture is already on its way) */ + c * e, k = abs(cos(a - r.yaw)), n = abs(sin(a - r.yaw)), on = -x * s - z * c; into.a = on; into.z = P + k * L + n * N - abs(on); into.x = W + n * L + k * N - abs(x * c - z * s);
    return into.x > 0 && into.z > 0 && k * P + n * W + L > abs(x * sy + z * cy) && n * P + k * W + N > abs(x * cy - z * sy);
  }
  function collide(r, live) { // from the front, the ute bounces back. From the side it's the animal that bounces off, and the ute is nudged over
    const out = into.dx < 0 ? -1 : 1, nose = into.a > 0 && into.z < into.x; if (r.how === 'over') { r.o += out * (nose ? min(into.x, 0.12) : into.x); return; }
    const first = !met.has(r.q); met.add(r.q); r.how = 'over'; r.hop = 0.02; r.dir = out; if (nose && G.stage === 'go') { act.bump(); if (first) act.spill(); } else { r.o += out * into.x; G.vo = -out * 3.4; sound.boing(); } if (r.wom) sound.snuffle(1.25); if (first) { sound.giggle(0.4); act.count(r.wom ? 'wombat' : 'roo'); }
  }
  function stepRoos(dt, t) {
    const close = (wom, n) => playing() ? leaps.filter((q) => !!q.wom === wom && fork.on && abs(q.at - G.run) < seen() && (q.at > G.run - 40 || G.back)).sort((a, b) => abs(a.at - G.run) - abs(b.at - G.run)).slice(0, n) : [], near = [...close(false, 2), ...close(true, 1)];
    for (const r of roos) if (!near.includes(r.q)) { const q = near.find((n) => !!n.wom === r.wom && !roos.some((o) => o.q === n)); r.q = null; if (q) Object.assign(r, { q, dir: 0, stopped: false, o: q.side * 11.4, y: 0, k: 0, how: null, wait: 0, yaw: -q.side * 0.6, hop: 0, land: 9, calm: 0 }); }
    for (const r of roos) {
      r.g.visible = r.sh.visible = !!r.q; if (!r.q) continue; const q = r.q, d = q.at - G.run, tb = d / pace(), live = mine(q) && onward() && !met.has(q) && (q.lane ? !!fork.lane : true); let v = 0, high = 0.95, face = -q.side * 0.6 + 0.3 * sin(t * 0.7);
      if (live && !r.how && tb < q.early && d > 3) { r.how = 'go'; if (r.wom) sound.snuffle(); else sound.boing(); }
      if (live && r.how === 'go' && q.stops && !r.stopped && abs(r.o) < 1.4 && r.hop === 0 && d > 2) { r.stopped = true; r.how = 'stare'; } // right in the middle, to have a look at you
      if (r.how === 'stare') { r.wait += dt; if (r.wait > 1.5 || d < -4) r.how = 'go'; } if (r.how) { r.calm -= dt; if (d < -10) met.add(q); }
      if (r.wom) { if (r.how === 'go') v = 4.3; else if (r.how === 'away') v = 6.2; else if (r.how === 'over') { v = 7.4; high = 0.8; } } else if (r.how === 'go') v = 6.4; else if (r.how === 'away') { v = 8.6; high = 1.7; } else if (r.how === 'over') { v = 9.5; high = 4.2; }
      const dir = r.dir || -q.side, there = r.o * dir > 13.5; if (r.wom && v && !there && r.how !== 'over') { r.o += dir * v * dt; r.y = 0; face = dir > 0 ? -PI / 2 : PI / 2; const was = floor(r.step * 2); r.step += dt * v * 0.62; if (floor(r.step * 2) !== was && abs(d) < 40) sound.patter(floor(r.step * 2) % 2); } else if (v && !there) { const T = r.how === 'over' ? 0.95 : r.how === 'away' ? 0.72 : STRIDE; r.hop += dt / T; r.o += dir * v * dt; r.y = high * 4 * r.hop * (1 - r.hop); face = dir > 0 ? -PI / 2 : PI / 2; if (r.hop >= 1) { r.hop = 0; r.y = 0; r.land = 0; if (abs(d) < 40 && !r.wom) sound.hop(); if (r.how !== 'go') r.how = 'away'; } }
      else if (r.hop > 0) { r.hop = min(1, r.hop + dt / STRIDE); r.y = high * 4 * r.hop * (1 - r.hop); if (r.hop >= 1) { r.hop = 0; r.land = 0; } } else { r.y = 0; if (r.how === 'stare') face = PI; else if (there) face = dir > 0 ? -2.4 : 2.4; }
      // bump! A big soft kangaroo, and the ute bounces back
      if (touch(r, d)) collide(r, live); else if (live && r.how && d < -G.body[1] - 1) { met.add(q); act.count(r.wom ? 'wombatPast' : 'rooPast'); }
      r.land += dt; r.yaw += atan2(sin(face - r.yaw), cos(face - r.yaw)) * ease(10, dt); const k = r.hop, up = k > 0 ? sin(k * PI) : 0, sq = 0.16 * exp(-r.land * 7) * cos(r.land * 22), x = LX(q) + r.o, z = Z(q.at); r.g.position.set(x, r.y, z); r.g.rotation.y = r.yaw; r.g.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
      if (r.wom) { const go = r.how === 'over' || !v || there ? 0 : 1, roll = r.how === 'over'; r.body.rotation.set(roll ? -2 * PI * k * k * (3 - 2 * k) : 0, 0, go * 0.085 * sin(r.step * 2 * PI)); r.body.position.y = 0.86 + go * 0.05 * abs(sin(r.step * 2 * PI)); r.feet.forEach((l, i) => { const a = (r.step + (i === 0 || i === 3 ? 0 : 0.5)) * 2 * PI; l.rotation.x = roll ? (i < 2 ? 1.1 : -1.1) : go * 0.62 * sin(a); l.position.y = 0.50 + go * 0.10 * max(0, cos(a)); }); const h = r.y / LIGHT[1] * 0.7; r.sh.position.set(x - LIGHT[0] * h, 0.06, z - LIGHT[2] * h); r.sh.scale.set(2.3, 1, 2.3); continue; }
      r.body.rotation.x = -0.42 * up + 0.03 * sin(t * 1.7); r.legs.rotation.x = k > 0 ? (k < 0.6 ? -1.0 * sin(k / 0.6 * PI * 0.5) : mix(-1.0, 0.45, (k - 0.6) / 0.4)) + 0.42 * up : 0; r.tail.rotation.x = k > 0 ? -0.45 * up + 0.42 * up : 0; const h = r.y / LIGHT[1] * 0.7; r.sh.position.set(x - LIGHT[0] * h, 0.06, z - LIGHT[2] * h); r.sh.scale.set(2.9 + r.y * 0.2, 1, 2.9 + r.y * 0.2);
    }
  }
  // ---------- silly things on the quiet stretches ---------- sheep doing somersaults on hay bales
  const side = () => fork.lane || 1, tops = [], bales = ['bale', 'baleFar'].map((n) => { const g = geometry(M[n]); g.computeBoundingBox(); tops.push(g.boundingBox.max.y); return many(g, wood, 3); }), pals = [0, 1, 2].map((i) => ({ k: i * 0.37, n: i, land: 9 })); let cheered = false;
  function stepBounce(dt, t) {
    const on = shown(BOUNCE) && fork.on, d = BOUNCE - G.run, far = abs(d) > 60 ? 1 : 0; bales.forEach((m, i) => { m.visible = on && i === far; }); if (!on) return;
    pals.forEach((b, i) => { const run = BOUNCE + (i - 1) * 3.9, u = side() * (gap(run) + 8.5), x = mid(run) + u, z = Z(run), high = 2.6 + 0.7 * odd(b.n, 2); b.k += dt / (0.92 + 0.10 * high); b.land += dt; if (b.k >= 1) { b.k -= 1; b.n++; b.land = 0; if (abs(d) < 26 && !i) sound.boing(); }
      const sq = exp(-b.land * 7), y = tops[0] * (1 - 0.26 * sq * cos(b.land * 16)) - 0.06 + high * 4 * b.k * (1 - b.k), flip = b.n % 2 ? TAU * smooth((b.k - 0.12) / 0.76) : 0, yaw = side() * 0.9 + 0.7 * sin(b.n * 2.1 + i), C = 0.95; put(bales[far], i, x, 0, z, 1.05 * (1 + 0.10 * sq), 1 - 0.26 * sq * cos(b.land * 16), 1.05 * (1 + 0.10 * sq), 0, 0.5 + i * 0.4);
      const p = flip + 0.1 * sin(b.k * TAU), s = C * sin(p); sheep(x - s * sin(yaw), y + C - C * cos(p), z - s * cos(yaw), yaw, { pitch: p, squash: b.land < 0.4 ? 0.22 * sq * cos(b.land * 22) : 0, k: 1 }); put(dark, shades++, x, 0.05, z, 3.1, 1, 3.1); });
    bales[far].instanceMatrix.needsUpdate = true; if (!cheered && onward() && d < 3) { cheered = true; act.treat(aim.set(LX({ at: BOUNCE, lane: fork.lane }) + side() * 8, 4.5, Z(BOUNCE)), 2); act.party(1.1); sound.baa(1.15, 0.8); sound.giggle(0.3); act.count('bales'); }
  }
  // a cow drifts across the sky, under a bunch of balloons, and doesn't seem to mind
  const daisy = group(), cows = ['cow', 'cowFar', 'cowDot'].map((n) => mesh(n, soft, daisy)), loons = [[0, 0.1, 0], [0.12, 1.3, 2.4], [-0.1, 0.8, 4.4]].flatMap(([x, z, r], i) => ['balloons', 'bunchFar'].map((n) => { const m = mesh(n, soft, daisy); m.position.set(x, 2.2, z - 0.5); m.scale.setScalar(1.75); m.rotation.y = r; m.i = i; m.far = n === 'bunchFar'; return m; })); let mooed = 0; daisy.rotation.order = 'YXZ';
  function stepCow(t) {
    const d = COW - G.run, on = daisy.visible = shown(COW) && fork.on && !!fork.lane; if (!on) return; const x = mid(COW) + fork.lane * gap(COW) - 7.4 - clamp(d, -40, 110) * 0.10 + 0.9 * sin(t * 0.37), y = 5.6 + 0.6 * sin(t * 0.8), z = Z(COW), lod = abs(d) < 26 ? 0 : abs(d) < 80 ? 1 : 2; cows.forEach((m, i) => { m.visible = i === lod; }); daisy.position.set(x, y, z); daisy.rotation.set(0.10 * sin(t * 0.9), -1.15 + 0.25 * sin(t * 0.31), 0.13 * sin(t * 0.7)); for (const m of loons) { m.visible = m.far === abs(d) > 34; m.rotation.z = 0.06 * sin(t * 1.3 + m.i * 2) - 0.08 * sin(t * 0.7); }
    put(dark, shades++, x - LIGHT[0] * 4, 0.05, z - LIGHT[2] * 4, 4.6, 1, 4.6); if (onward() && d < 48 && mooed < 1) { mooed = 1; sound.cow(0.85, 0.8); } if (onward() && d < 5 && mooed < 2) { mooed = 2; sound.cow(1.2, 0.9); act.treat(aim.set(x, y + 0.6, z), 3); act.party(1.1); act.count('daisy'); }
  }
  // and a sheep on a little red tractor chugs along beside the ute, spilling coins from its cart. It never minds waiting, and there's no winning or losing
  const rig = group(), LODS = ['', 'Far'], bodies3 = LODS.map((f) => mesh('tractor' + f, soft, rig)), trail = group(rig), carts = LODS.map((f) => mesh('cart' + f, soft, trail)), chauffeur = group(rig), farmers = LODS.map((f) => mesh('farmer' + f, soft, chauffeur)), HITCH = 1.28; rig.rotation.order = 'YXZ'; trail.position.set(0, 0, HITCH); for (const m of carts) m.position.z = -HITCH; chauffeur.position.set(0, 0.98, 0.62);
  const tyres = [[-0.80, 0.80, 0.52, 1.54], [0.80, 0.80, 0.52, 1.54], [-0.66, 0.42, -1.32, 0.80], [0.66, 0.42, -1.32, 0.80]].map(([x, y, z, k]) => { const m = mesh('wheel', soft, rig); m.position.set(x, y, z); m.scale.setScalar(k); m.k = k; return m; }).concat([-0.90, 0.90].map((x) => { const m = mesh('wheel', soft, trail); m.position.set(x, 0.46, 2.45 - HITCH); m.scale.setScalar(0.88); m.k = 0.88; return m; })); let farm = { run: TRACTOR.from, v: 0, next: 0, left: 7, rear: 9, beat: 0, roll: 0, met: false, bye: false };
  function stepTractor(dt, t) {
    const f = farm, d = f.run - G.run, on = rig.visible = shown(f.run) && fork.on && !!fork.lane; if (!on) return; const go = onward() && G.stage === 'go' && d < 34 && d > -6 && f.run < TRACTOR.to - 0.3; let v = go ? clamp(G.speed + (9.5 - d) * 0.9, d > 14 ? 3.5 : 0, 19) : 0; v = min(v, (TRACTOR.to - f.run) * 1.3); f.v += (v - f.v) * ease(v > f.v ? 2.2 : 4, dt); f.run += max(0, f.v) * dt; f.rear += dt;
    const at = (r) => mid(r) + fork.lane * (gap(r) + TRACTOR.off + 0.35 * sin(r * 0.16)), x = at(f.run), yaw = atan2(-(at(f.run + 1.5) - at(f.run - 1.5)), 3), k = min(1, f.v / 9), up = f.rear < 1.3 ? 0.42 * sin(min(1, f.rear / 1.3) * PI) : 0, near = abs(d) < 34 ? 0 : 1, jig = abs(sin(t * 13)) * 0.05 * k + (f.v < 1 && abs(d) < 30 ? 0.12 * abs(sin(t * 6)) : 0);
    rig.position.set(x, 0.80 * (1 - cos(up)) + 0.03 * k * sin(t * 29) - 0.02, Z(f.run)); rig.rotation.set(up, yaw, 0.03 * k * sin(t * 11)); trail.rotation.x = -up + 0.02 * k * sin(t * 9); trail.rotation.y = 0.5 * (atan2(-(at(f.run - 1.4) - at(f.run - 4.4)), 3) - yaw); chauffeur.position.y = 0.98 + jig; chauffeur.rotation.y = f.v < 1 && abs(d) < 30 ? 0.3 * sin(t * 1.4) : 0; for (const l of [bodies3, carts, farmers]) l.forEach((m, i) => { m.visible = i === near; });
    f.roll -= f.v * dt; for (const m of tyres) { m.visible = !near; m.rotation.x = f.roll / (0.52 * m.k); } for (const [back, w] of [[0, 4.0], [2.5, 3.2]]) put(dark, shades++, x - LIGHT[0] * 0.6 + sin(yaw) * back, 0.05, Z(f.run) - LIGHT[2] * 0.6 + cos(yaw) * back, w, 1, w * 1.1);
    if (f.v > 1 && abs(d) < 45) { f.beat += dt * (5 + f.v * 0.35); if (f.beat >= 1) { f.beat -= 1; f.n = (f.n || 0) + 1; sound.chug(f.n); if (f.n % 4 === 0) act.puffs(aim.set(x, 0, Z(f.run) + 1), 1); } } if (!go) return;
    if (!f.met && d < 20) { f.met = true; sound.toot(); sound.baa(1.1, 0.7, 0.5); act.count('tractor'); } if (f.met && !job() && f.rear > 9 && f.run > (TRACTOR.from + TRACTOR.to) / 2 && !f.tooted) wheelie();
    if ((f.next -= dt) < 0 && d < 15 && f.left > 0 && f.v > 3) { f.left--; f.next = 0.95; act.treat(aim.set(x + sin(yaw) * 2.4, 1.7, Z(f.run) + 2.4), 1); sound.pop(); act.count('spill2'); }
  }
  const wheelie = () => { farm.tooted = true; farm.rear = 0; sound.toot(); sound.baa(1.3, 0.8, 0.4); act.party(1.2); act.treat(aim.set(X(farm.run), 2.6, Z(farm.run)), 2); act.count('wheelie'); };

  const crossing = () => roos.find((r) => r.q && mine(r.q) && onward() && !met.has(r.q) && (r.how === 'go' || r.how === 'stare') && r.q.at - G.run > 3 && (r.q.at - G.run) / pace() < 1.9 && abs(r.o) < 6);

  // ---------- the sheep as big as a hill ---------- it stands right across the road, and they drive under its tummy
  const big = group(), bodies = ['bigBody', 'bigBodyFar'].map((n) => mesh(n, hide, big)), headAt = group(big), eyes = [mesh('bigHead', hide, headAt), mesh('bigEyes', soft, headAt), mesh('bigLids', hide, headAt), mesh('bigHeadFar', hide, headAt)], tail = mesh('bigTail', hide, big), bigShade = shade('bigBody'); headAt.position.set(-10.8, 14.6, 1.6); tail.position.set(9, 14, 0); headAt.rotation.order = 'YXZ'; let huge = { shake: 9, said: false, tickle: false };
  function stepBig(dt, t) {
    const d = BIG.at - G.run, on = fork.on && shown(BIG.at); big.visible = bigShade.visible = on; if (!on) return; const x = LX(BIG), z = Z(BIG.at), live = mine(BIG) && fork.lane && onward() && !met.has(BIG), under = smooth((26 - abs(d)) / 14) * (fork.lane === 1 ? 1 : 0);
    huge.shake += dt; const w = exp(-huge.shake * 1.4) * sin(huge.shake * 17); big.position.set(x, 0, z); big.rotation.z = 0.022 * w; big.scale.set(1, 1 + 0.008 * sin(t * 1.2) + 0.02 * w, 1); bigShade.position.set(x, 0.06, z); bodies.forEach((m, i) => { m.visible = (abs(d) > 95) === !!i; }); eyes[0].visible = abs(d) <= 95; eyes[3].visible = !eyes[0].visible;
    if (live && d < 62 && !huge.said) { huge.said = true; sound.baa(0.42, 1); }
    act.mateHead(aim); const dx = aim.x - (x - 10.8), dy = aim.y - 14.6, dz = aim.z - (z + 1.6), yaw = clamp(atan2(dx, abs(dz) + 6), -0.85, 1.0), pitch = clamp(-atan2(dy, hypot(dx, dz)), -0.2, 0.62), e = ease(3.5, dt); headAt.rotation.y += ((d > -4 ? yaw : 0.2) - headAt.rotation.y) * e; headAt.rotation.x += ((d > -4 ? pitch * mix(0.5, 1, under) : 0) - headAt.rotation.x) * e; headAt.rotation.z = 0.05 * sin(t * 1.1) + 0.05 * w; const blink = sin(t * 0.8) > 0.985 || huge.shake < 0.9; eyes[1].visible = !blink; eyes[2].visible = blink; tail.rotation.z = (0.10 + 0.32 * exp(-huge.shake * 0.6)) * sin(t * (huge.shake < 4 ? 11 : 3));
    if (live && d < 0.4) { met.add(BIG); const ticklish = huge.tickle || !job(); huge.shake = ticklish ? 0 : 2; if (ticklish) { act.treat(aim.set(X(G.run) + G.o, 6.6, Z(G.run) - 1), 4); act.party(1.6); sound.giggle(); sound.baa(0.5, 1, 0.35); fluff(14, X(G.run) + G.o, 6.6, Z(G.run + 1), 4, 1.6, -G.speed * 0.7); act.count('tickle'); } else { sound.baa(0.42, 0.8); act.count('under'); } }
  }

  // ---------- a ride on a wind turbine ---------- one of its blades holds out a dish. On rolls the ute, and up and over it goes, right way up all the way round
  const L = 14.6, HUB = 15, SIDE = 8.75, LIP = 0.42, LAST = 6.4, tower = mesh('swing', still), fan = mesh('bigRotor', still), dish = mesh('dish', still), towerShade = shade('swing'), dishShade = mesh(flat, shadowMaterial(blob, 0.7)); fan.rotation.order = 'YXZ'; dishShade.renderOrder = -3; const COINS = [55, 115, 180, 245, 305], prize = many(geo.coin, gold, COINS.length); let wheel = { q: null, a: 0, t: -1, got: 0 };
  const tip = V(); function stepRide(dt, t) { // before the ride is put in its place, or its feet would always be one picture behind the tray
    const q = playing() ? coming(RIDES, 60) || nearby(RIDES) : null, on = !!q && fork.on && abs(q.at - G.run) < seen(); for (const m of [tower, fan, dish, towerShade, dishShade, prize]) m.visible = on; if (!on) { wheel.q = null; G.fly = null; return; }
    if (wheel.q !== q) wheel = { q, a: fork.lane ? 0 : 1, t: -1, got: 0 }; const x = LX(q), z = Z(q.at), up = hill(q.at, q.lane * gap(q.at)), left = q.at - G.run, live = ready(q); let fly = null;
    if (wheel.t >= 0) { const was = wheel.a; wheel.t += dt; const k = min(1, wheel.t / LAST); wheel.a = TAU * (k - 0.85 * sin(TAU * k) / TAU); if (was < 0.35 && wheel.a >= 0.35) sound.whee(); if (was < PI && wheel.a >= PI) { sound.sparkle(); act.party(1.6); } while (wheel.got < COINS.length && wheel.a > COINS[wheel.got] * PI / 180) { const b = COINS[wheel.got++] * PI / 180; act.treat(aim.set(x, up + HUB - (L - 4.6) * cos(b), z - (L - 4.6) * sin(b)), 1); }
      if (k >= 1) { wheel.t = -1; wheel.a = 0; wheel.done = true; met.add(q); sound.thud(); act.count('ride'); }
    } else if (live) { wheel.a += (0.035 * sin(t * 1.4) * smooth((abs(left) - 9) / 6) - wheel.a) * ease(2.5, dt); if (left < 0.14 && left > -2 && abs(wheel.a) < 0.05) { wheel.t = 0; sound.creak(); act.party(1.2); } }
    else if (fork.lane !== q.lane) wheel.a = (wheel.a + dt * 0.45) % TAU; // nobody can get on, so round it goes
    else if (left < -5.5 || left > 9 || !wheel.done) wheel.a += (PI - wheel.a) * ease(1.8, dt); // out of the way: straight up
    const a = wheel.a, dx = x, dy = up + HUB - L * cos(a), dz = z - L * sin(a); tower.position.set(x - SIDE, up, z); tower.rotation.y = PI / 2; fan.position.set(x - SIDE + 6.0, up + HUB, z); fan.rotation.set(0, PI / 2, PI + a); dish.position.set(dx, dy, dz); const wide = Math.min(1.16, (max(...G.reach) - 0.1) / 2.5); dish.scale.set(wide, 1, wide); /* a bigger tray for longer things */ dish.rotation.set(0.04 * sin(t * 2.3), a, 0.05 * sin(t * 1.7) * (wheel.t >= 0 ? 1 : 0.3)); towerShade.position.set(x - SIDE, 0.06, z); const h = dy - up - 0.4; dishShade.position.set(dx - LIGHT[0] * h * 0.35, 0.07, dz - LIGHT[2] * h * 0.35); dishShade.scale.set(7.2 + h * 0.05, 1, 7.2 + h * 0.05);
    prize.visible = !met.has(q) && fork.lane === q.lane && !robot(); COINS.forEach((c, i) => { const b = c * PI / 180, gone = i < wheel.got; put(prize, i, x, up + HUB - (L - 4.6) * cos(b), z - (L - 4.6) * sin(b), gone ? 0 : 1.1, undefined, undefined, 0, t * 2 + i); }); prize.instanceMatrix.needsUpdate = true;
    if (mine(q) && fork.lane && (wheel.t >= 0 || wheel.done || live) && abs(left) < 6) fly = { y: wheel.t >= 0 ? L * (1 - cos(a)) + LIP : LIP * smooth((4.9 - abs(left)) / 1.3), z: wheel.t >= 0 ? -L * sin(a) : 0, on: wheel.t >= 0, flat: wheel.t >= 0 ? 1 : smooth((4.9 - abs(left)) / 1.3), lean: tip.set(0, 1, 0).applyQuaternion(dish.quaternion) }; G.fly = fly; // flat: how much of it is on the tray. lean: which way is up on the tray, because it rocks
  }
  const ready = (q) => mine(q) && !!fork.lane && onward() && !robot() && !met.has(q) && G.stage === 'go';

  // ---------- a great gust of wind ---------- off comes the wool. And the hat, unless somebody holds on to it
  const puff = group(), curls = [[-1.1, 0.9, 1.0], [1.2, 0.5, 0.85], [0.1, -0.6, 1.1], [0.2, 1.9, 0.7]].map(([x, y, k]) => { const m = mesh('curl', clay({ lump: 0.4, freq: 0.6, round: true, glow: 0.16, stiff: true }), puff); m.position.set(x, y, 0); m.scale.setScalar(k); return m; }), gustShade = mesh(flat, shadowMaterial(blob, 0.7)); gustShade.renderOrder = -3; gustShade.position.y = 0.07;
  const hat = mesh(geo.hatBush, soft), lost = { t: 9 }; let blow = null, air = 0;
  function stepGust(dt, t) {
    hat.visible = lost.t < 2; if (hat.visible) { const a = (lost.t += dt), k = min(1, a / 1.7); hat.position.set(lost.x + lost.s * 4.5 * k, lost.y + 5.5 * a - 2.2 * a * a, lost.z + (4 + 9 * a) * a); hat.rotation.set(a * 5, a * 7, a * 3); hat.scale.setScalar(min(1, (2 - a) * 4)); }
    const windy = act.sky().wind || 0, q = playing() && fork.on && fork.lane ? coming(GUSTS, 24) : null, b = q && abs(q.at - G.run) < 100 ? (blow && blow.q === q ? blow : (blow = { q, big: 0, n: 0, how: null, held: false, lock: null, t: 0 })) : (blow = null); let to = windy * (0.42 + 0.20 * sin(t * 1.3) + 0.12 * sin(t * 3.1)) - 0.05 * sin(t * 0.9);
    puff.visible = gustShade.visible = false; if (b) {
      const tb = (q.at - G.run) / pace(), live = onward() && !b.how && !met.has(q); if (live) {
        if (tb < 3.6 && b.n < 1) { b.n = 1; b.big = 0.55; sound.gust(0.5, 2.6); } if (tb < 1.6 && b.n === 1) { b.n = 2; b.big = 1.7; b.t = 0; b.lock = clamp(G.o + G.vo * 0.15, -6, 6); sound.gust(1, 2.0); }
        if (b.n === 2 && tb < 0.02) { met.add(q); act.mateHead(aim); const near = abs(G.o - b.lock) < 2.9, wool = act.woolly(); if (wool) { act.wool(false); fluff(46, X(G.run) + G.o, 2.0, Z(G.run), 3.2, 4.6, 9); sound.pop(); act.count('fleeced'); }
          b.how = robot() ? 'pass' : b.held ? 'held' : near ? 'blown' : 'miss'; if (b.how === 'held') { act.treat(aim.setY(aim.y + 0.8), 3); act.party(1.2); sound.giggle(); act.count('held'); } else if (b.how === 'blown') { G.shock = 1.3; act.slow(5.5, 0.9); sound.oops(); if (G.hat) { hat.geometry = geo[G.hat]; Object.assign(lost, { t: 0, x: aim.x, y: aim.y, z: aim.z, s: G.o > 0 ? -1 : 1 }); G.hat = null; G.lost = true; act.count('hat'); } } else act.count('miss'); }
      } else if (!b.how) { b.n = 0; b.big = 0; }
      if (b.n === 2) { b.t += dt; b.big = 1.7 * exp(-max(0, b.t - 1.7) * 2.2); if (b.t < 2.2 && random() < dt * 14) fluff(1, X(G.run + 20 + random() * 20) + (random() - 0.5) * 22, 1 + random() * 4, Z(G.run + 24 + random() * 14), 1, 1.2, 26 + random() * 10); const d = b.how ? b.d0 = (b.d0 ?? 0) - dt * 34 : tb * (pace() + 22); puff.visible = gustShade.visible = d > -22 && d < 60; const s = G.run + d, k = min(1, b.t * 5); puff.position.set(X(s) + b.lock, 1.75 + 0.15 * sin(t * 17), Z(s)); puff.scale.setScalar(1.3 * k); curls.forEach((c, i) => { c.rotation.z = -t * (9 + i * 2) + i; }); gustShade.position.x = puff.position.x; gustShade.position.z = puff.position.z; gustShade.scale.set(5 * k, 1, 3.4 * k); if (random() < dt * 20) fluff(1, puff.position.x, 1.6, puff.position.z, 3, 2, 18); }
      to = max(to, b.big * (1 + 0.12 * sin(t * 11)));
    }
    air += (to - air) * ease(to > air ? 5 : 2.2, dt); shared.uHeave.value.set(0, 0, 0, air); act.mills(clamp(max(windy * 0.7, air * 0.8), 0, 1.4)); sound.wind(playing() ? clamp(windy * 0.6 + (b ? b.big * 0.35 : 0), 0, 1) : 0);
  }

  // ---------- over the top of a hill, and the wheels leave the ground ----------
  let hopped = null; function stepHops() { const h = HOPS.find((at) => G.run > at + 2 && G.run < at + 7); if (h && h !== hopped && fork.lane === -1 && onward() && G.stage === 'go' && G.speed > 6 && G.y < 0.05) { hopped = h; act.hop(4.4); sound.boing(); act.party(0.7); act.count('hop'); } }

  // ---------- the collector's button ---------- whistle to the sheep, tickle the big one's tummy, or hold on to your hat
  function meal() {
    if (!onward() || G.stage !== 'go' || !job()) return null;
    if (mob && !mob.how && mine(mob.q) && fork.lane && !met.has(mob.q)) { const d = mob.q.at - G.run; if (d < 44 && d > 8) return { kind: 'whistle' }; }
    if (farm.met && !farm.tooted && farm.v > 3 && abs(farm.run - G.run) < 16) return { kind: 'toot' };
    if (crossing()) return { kind: 'horn' }; // toot, and it jumps right out of the way
    if (!huge.tickle && mine(BIG) && fork.lane && !met.has(BIG)) { const tb = (BIG.at - G.run) / pace(); if (tb < 1.9 && tb > 0.1) return { kind: 'tickle', tb }; }
    if (blow && !blow.how && !blow.held && blow.n > 0 && !robot() && !met.has(blow.q)) return { kind: 'hold' }; return null;
  }
  function press() { const m = meal(); if (!m) return false; act.count('fed'); if (m.kind === 'whistle') whistle(); else if (m.kind === 'toot') { sound.horn(); wheelie(); } else if (m.kind === 'horn') { const r = crossing(); met.add(r.q); r.how = 'over'; r.hop = max(r.hop, 0.02); r.dir = r.o - G.o < 0 ? -1 : 1; sound.horn(); act.party(1); act.treat(aim.set(LX(r.q) + r.o, 2.4, Z(r.q.at)), 2); act.count('toot'); } else if (m.kind === 'tickle') { huge.tickle = true; act.leap(max(0.1, m.tb)); } else { blow.held = true; sound.gulp(); } return m.kind; }

  const riding = () => wheel.t >= 0, look = { on: false, p: V(), l: V() };
  return {
    root, meal, press, lead: stepRide, step(dt, t) { count.fill(0); shades = 0; stepSigns(t); stepShed(dt); stepMob(dt, t); stepRoos(dt, t); stepBounce(dt, t); stepCow(t); stepTractor(dt, t); stepBig(dt, t); stepGust(dt, t); stepHops(); stepFriends(dt, t); stepLambs(dt, t); stepTufts(dt); PENS.forEach((m, i) => { m.count = count[i]; m.visible = count[i] > 0; m.instanceMatrix.needsUpdate = true; }); dark.count = shades; dark.visible = shades > 0; dark.instanceMatrix.needsUpdate = true; },
    fresh() { root.visible = G.place === 3; mob = blow = hopped = null; plan(); lambing(); for (const r of roos) r.q = null; cheered = false; mooed = 0; farm = { run: TRACTOR.from, v: 0, next: 0, left: 7, rear: 9.5, beat: 0, roll: 0, met: false }; huge = { shake: 9, said: false, tickle: false }; wheel = { q: null, a: 0, t: -1, got: 0 }; shorn = { cut: false, done: false }; lost.t = 9; hat.visible = false; air = 0; G.fly = null; act.wool(false); for (const l of tufts) l.t = 9; if (G.place === 3) shared.uHeave.value.set(0, 0, 0, 0); else sound.wind(0); },
    solids(add) { // where the baby dinosaur can't walk. Sheep are springy, and a kangaroo hops off
      if (mob) for (const b of mob.crew) add(mid(b.run) + mob.q.lane * gap(b.run) + b.o, Z(b.run), 0.80, b.y, b.y + 1.62, squish, b); for (const r of roos) if (r.q) add(r.g.position.x, r.g.position.z, r.wom ? 0.95 : 0.72, r.y, r.y + (r.wom ? 1.5 : 3.3), startle, r, true);
      if (rig.visible) { const { x, z } = rig.position, a = rig.rotation.y; add(x, z, 1.35, 0, 3.4, null, null, true); add(x + sin(a) * 2.6, z + cos(a) * 2.6, 1.15, 0, 2.6, null, null, true); }
    },
    shift(z) { for (const l of tufts) l.z += z; lost.z += z; }, five: 0, get holding() { return !!blow && blow.held && !blow.how; }, get tied() { return riding() || (!!wheel.q && ready(wheel.q) && abs(wheel.q.at - G.run) < 9); },
    speed(v) { // slow down for sheep, and stop on the dish
      if (riding()) return 0; const stop = (at) => { const left = at - G.run; if (left > -2) v = min(v, max(left * 1.5, left < 0.12 ? 0 : 0.8)); }; if (wheel.q && ready(wheel.q)) stop(abs(wheel.a) < 0.12 || wheel.q.at - G.run < 6 ? wheel.q.at : wheel.q.at - 9);
      if (mob && mine(mob.q) && fork.lane && onward()) { const d = mob.q.at - G.run; if (!mob.how && !met.has(mob.q) && d < 60) stop(mob.q.at - 17); else if (mob.how === 'leap' && d < 20 && d > -14) v = min(v, 7.2); else if (mob.how === 'shoo' && d > 4 && mob.crew.some((b) => b.o < 5)) v = min(v, 1.5); } return v;
    },
    edge(e, side, near) { // how far across they may go: narrower where there's something to squeeze through, and never across to the other road
      near(GATE, 4, G.tall ? 4.0 : 4.8); near(SHED, 8, 3.3); if (side === fork.lane) { near(BOUNCE, 7, 5.4); near(farm.run, 4, 5.0); } if (fork.lane === 1) near(BIG.at, 8, 3.8); if (fork.lane === -1) for (const q of RIDES) if (side < 0) near(q.at, 5, 4.4); return e;
    },
    inner(side, run) { const g = gap(run); return fork.lane && side === -fork.lane && g > 0.8 ? clamp(g - 7, 1.4, 8.8) : 8.8; },
    drift(o) { if (wheel.q && ready(wheel.q) && wheel.q.at - G.run < 24) return 0; if (G.run > SHED - 20 && G.run < SHED + 10) return clamp(o, -2.6, 2.6); return o; }, wander(o) { return o * 0.8; }, // wander: when the ute drives itself
    gaze(dt) { const on = (mob && mob.how === 'leap' && mob.q.at + 12 > G.run) || (playing() && fork.lane === 1 && !G.back && G.run > BIG.at - 75 && G.run < BIG.at - 6); gazing += ((on ? 1 : 0) - gazing) * ease(2, dt); return gazing; }, // look up a bit: there's something big up there
    headroom() { const near = (at, a, b) => at - G.run < a && at - G.run > -b; return near(SHED, 24, 10) || near(GATE, 14, 3) || fork.lane && (near(BIG.at, 20, 12) && BIG.lane === fork.lane || MOBS.some((q) => q.lane === fork.lane && near(q.at, 44, 14))) ? 0 : 1; }, // how high a digger may hold its arm
    low() { return smooth((G.run - SHED + 12) / 8) * smooth((SHED + 24 - G.run) / 8); }, // duck: the camera is going through the shed
    busy(run, lane) { return (abs(run - SHED) < 16 || [BIG, ...MOBS, ...GUSTS].some((q) => q.lane === lane && run > q.at - 46 && run < q.at + 18)) || leaps.some((q) => (q.lane || 0) === lane && run > q.at - 24 && run < q.at + 8); }, tight(run, lane) { return abs(run - SHED) < 11 || abs(run - GATE) < 3 || [BIG, ...RIDES].some((q) => q.lane === lane && abs(run - q.at) < 11) || MOBS.some((q) => q.lane === lane && run > q.at - 18 && run < q.at + 17); }, // where there's no room for coins
    camera(pos, to) { // for the ride: from the side, going up with them
      if (!riding() && !(look.on && wheel.done && wheel.q.at - G.run > -3)) { look.on = false; return false; } look.on = true; const f = G.fly || { y: 0, z: 0 }, x = LX(wheel.q), z = Z(wheel.q.at); pos.set(x + 18.5, 5.4 + 0.62 * f.y, z + 15.5 + 0.35 * f.z); to.set(x - 1.5, 2.6 + 0.80 * f.y, z - 1 + 0.7 * f.z); return true;
    },
    showAll(on) { for (const m of root.children) m.visible = on; for (const m of stays) m.frustumCulled = !on; if (on) { root.visible = true; for (const m of [...PENS, ...TWINS, dark, tuftMesh, prize]) m.count = 1; } }, test: { roos, get twins() { return twins; }, set twins(v) { twins = v; }, get leaps() { return leaps; }, set leaps(v) { leaps = v; }, get mob() { return mob; }, get huge() { return huge; }, get wheel() { return wheel; }, get blow() { return blow; }, get shorn() { return shorn; }, get air() { return air; } },
  };
}
