// The second player: a red baby dinosaur that runs along beside the ute. It has its own controller: the stick runs it about, any button is a jump, holding R1 keeps it in the air, and holding L1 is a pogo stick. When they drive the dodgem it has one of its own, and they can bump each other into a spin.
// It can't be left behind, get lost or lose. If nobody has the second controller, or they put it down for a while, it plays by itself.
import * as THREE from 'three';
import { clay } from './clay.js';

const { sin, cos, max, min, abs, exp, sign, hypot, atan2, asin, random, floor, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ease = (r, dt) => 1 - exp(-r * dt), mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const JOINTS = { hip: [0.27, 0.60, 0.04], arm: [0.36, 1.02, -0.20], tail: [0, 0.72, 0.30], neck: [0, 1.22, -0.06], jaw: [0, 0.20, -0.14] }; // the same as in tools/baby.mjs
export const TOT = 1.12; // how big it is
// Eating a coin. These are places in the head's own space, measured from the middle of the skull: just in front of the lips, and just inside the mouth
const SKULL = V(0, 0.50, -0.05), LIPS = V(0, -0.52, -0.95), INSIDE = V(0, -0.47, -0.57), LIP = [asin(-0.52 / LIPS.length()), LIPS.length()], FLAT = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -PI / 2);

// ---------- the little body ----------
export function makeTot(kit) {
  const skin = clay({ lump: 0.4, freq: 0.6, round: true, rider: true }), root = new THREE.Group(), body = new THREE.Group(), group = (at, to) => { const g = new THREE.Group(); g.position.set(...at); to.add(g); return g; }, add = (name, to, flip) => { const m = new THREE.Mesh(kit.get(name), skin); m.frustumCulled = false; if (flip) m.scale.x = -1; to.add(m); return m; };
  root.scale.setScalar(TOT); root.add(body); add('babyBody', body); const tail = group(JOINTS.tail, body), head = group(JOINTS.neck, body), jaw = group(JOINTS.jaw, head); add('babyTail', tail); add('babyHead', head); add('babyJaw', jaw); const lids = add('babyLids', head); tail.rotation.order = head.rotation.order = 'YXZ';
  const cap = add('eggTop', head); cap.scale.setScalar(0.66); cap.position.set(0.04, 0.34, 0.10); cap.rotation.set(-0.12, 0.4, -0.10);
  const HATS = { babyPuffer: 'babyBeanie', babyCoat: 'babyHood' }; // worn once the eggshell has come off
  const pair = (name, [x, y, z], to) => [-1, 1].map((s) => { const g = group([s * x, y, z], to); add(name, g, s < 0); return g; }), legs = pair('babyLeg', JOINTS.hip, root), arms = pair('babyArm', JOINTS.arm, body), wings = pair('babyWing', [0.17, 1.16, 0.20], body);
  const outfits = Object.keys(HATS).map((n) => [add(n, body), add(HATS[n], head), ...[0, 1].map((i) => add(n + 'Arm', arms[i], !i))]); // for the snow, and for the rain
  let beat = 0, phase = 0, open = 0, squash = 0, blink = 2, turn = 0, nod = 0, wag = 0; const mouth = V();
  return {
    root, head, cap, mouth, skin, wear(k) { outfits.forEach((l, i) => l.forEach((m, j) => { m.visible = i === k && (j !== 1 || !cap.visible); })); }, // 0: a puffer jacket and a beanie. 1: a raincoat with its hood up. Otherwise nothing
    land(v = 1) { squash = v; },
    // speed: metres a second over the ground. up: how high it is. trick: 0 to 1 through a jump, and which kind. swim: 0 to 1. want: how wide the mouth should be. look: [round, up]. Returns true when a foot lands
    step(dt, t, { speed, up, rise = 0, trick = 0, kind = 0, swim = 0, want = 0, look = [0, 0], glad = false, steer = 0, eating = false, fly = 0, hold = 0, sit = 0 }) { // hold, sit: 0 to 1, on a pogo stick, or in a dodgem.
      // fly: 0 to 1, how far its wings are out
      const flap = floor(beat); beat += (2.7 + 0.12 * max(0, rise)) * dt * (fly > 0.02 ? 1 : 0); wings.forEach((g, i) => { const s = i ? 1 : -1, w = sin(beat * 2 * PI); g.visible = fly > 0.02; if (!g.visible) return; const k = 1.32 * smooth(fly) * (1 + 0.25 * sin(min(1, fly) * PI)); g.scale.setScalar(max(0.01, k)); g.rotation.set(0.10 + 0.22 * cos(beat * 2 * PI), 0, s * (0.30 + 0.78 * w) * fly + s * 1.2 * (1 - fly)); }); // they pop out of its back, and flap
      const run = min(1, speed / 7), air = up > 0.12 && !swim && hold < 0.5 && sit < 0.5, rate = swim ? 2.0 : speed > 0.4 ? 1.7 + run * 2.0 : 0, was = floor(phase * 2); phase += rate * dt; const a = phase * 2 * PI, idle = 1 - run; squash *= exp(-6 * dt);
      const sq = squash * cos(squash * 9) * 0.22 + (air ? -clamp(rise * 0.02, -0.10, 0.12) : 0) - 0.02 * sin(t * 2.6) * idle, bob = air || swim ? 0 : abs(sin(a)) * 0.13 * run + (glad ? abs(sin(t * 8)) * 0.20 : 0);
      root.scale.set(TOT * (1 + sq * 0.55), TOT * (1 - sq), TOT * (1 + sq * 0.55)); body.position.y = bob; const lean = air ? -0.10 : -0.20 * run - 0.09 * max(hold, sit); body.rotation.set(mix(lean, 0.5, swim), 0, 0.07 * sin(a) * run - steer * 0.16 + (glad ? 0.10 * sin(t * 8) : 0));
      legs.forEach((g, i) => { const b = a + i * PI, to = swim ? sin(b) * 0.7 + 0.5 : air ? mix(i ? 0.7 : -0.5, -0.55 + 0.28 * sin(t * 7 + i * PI), fly) : rate ? sin(b) * 0.95 * run : 0; g.rotation.x += (to * (1 - max(hold, sit)) - g.rotation.x) * ease(air ? 12 : 40, dt); g.position.y = JOINTS.hip[1] + (air || swim || !rate ? bob * 0.8 : max(0, cos(b)) * 0.20 * run); g.position.z = JOINTS.hip[2] + (air ? 0 : 0.03); });
      arms.forEach((g, i) => { const s = i ? 1 : -1, high = eating ? 0 : glad ? 2.5 + 0.35 * sin(t * 13 + i) : air ? mix(1.9, 1.5 + 0.15 * sin(t * 5 + i), fly) : 0, to = high || (hold > 0.5 ? 0.74 : sit > 0.5 ? 0.36 + 0.22 * s * steer : swim ? 1.0 + 0.7 * sin(a + i * PI) : 0.35 + 0.45 * sin(a + i * PI) * run + 0.08 * sin(t * 2.2 + i)); g.rotation.x += (to - g.rotation.x) * ease(eating ? 34 : 16, dt); /* arms out of the way of its mouth */ g.rotation.z += ((high ? s * 0.55 : hold > 0.5 ? 0 : sit > 0.5 ? s * -0.52 : s * 0.22) - g.rotation.z) * ease(12, dt); });
      wag += ((glad ? 9 : 2.6 + 5 * run) * dt); tail.rotation.set(-0.10 + (air ? mix(-0.35, 0.34, fly) : 0) + 0.10 * sin(a * 2) * run, (0.22 + 0.16 * run + (glad ? 0.3 : 0)) * sin(wag) + steer * 0.35, 0);
      turn += (clamp(look[0], -1.1, 1.1) - turn) * ease(7, dt); nod += (clamp(look[1], -0.5, 0.6) - nod) * ease(7, dt); head.position.y = JOINTS.neck[1] + bob * 0.12; head.rotation.set(-body.rotation.x * 0.85 + nod + 0.06 * sin(a * 2 + 0.8) * run + (glad ? 0.16 : 0), turn - steer * 0.2, 0.09 * sin(t * 1.7) * idle - body.rotation.z * 0.7);
      open += (max(want, glad ? 0.55 : 0.07 + 0.05 * sin(t * 2.4)) - open) * ease(22, dt); jaw.rotation.x = -open; if ((blink -= dt) < 0) blink = 1.6 + random() * 3.2; lids.visible = blink < 0.12;
      body.updateWorldMatrix(true, true); mouth.set(0, 0.22, -0.62).applyMatrix4(head.matrixWorld); if (fly > 0.5 && floor(beat) !== flap) return 'flap'; return !air && !swim && !!rate && floor(phase * 2) !== was;
    },
  };
}

// ---------- what it does ----------
export function makeBaby(kit, { G, ute, scene, shade, camera, coins, coinX, coinS, ours, ahead, roadX, roadSlope, gap, fork, act, sound, level, rivers, FOLLOW, END }) {
  const tot = makeTot(kit), { root } = tot, one = (name, to = scene) => { const m = new THREE.Mesh(kit.get(name), tot.skin); m.frustumCulled = false; m.visible = false; to.add(m); return m; }, spin = new THREE.Group(), inner = new THREE.Group(); scene.add(spin); spin.add(inner); inner.add(root); spin.visible = false;
  const egg = one('eggWhole'), bits = [one('eggTop'), one('eggBottom')].map((m) => ({ m, t: 9, v: V(), r: V() })), at = V(), p = V();
  // the pogo stick, and the little dodgem. Both are made the first time they're wanted, and grow and shrink like everything else here
  const PEG = 0.66, SEAT = [0.30, 0.12], stick = new THREE.Group(), kart = new THREE.Group(); let coil = null; inner.add(stick, kart); stick.visible = kart.visible = false;
  const ready = (g, names) => { if (g.children.length) return true; if (!names.every((n) => kit.has(n))) return false; for (const n of names) { const m = new THREE.Mesh(kit.get(n), tot.skin); m.frustumCulled = false; g.add(m); } return true; }, grown = (k) => max(0.001, k * (1 + 0.35 * sin(min(1, k) * PI)));
  const HI = 12, LO = 1.5, REST = 12; // how far in front of the ute it may run, and how long before it plays by itself
  const Y = {
    on: false, player: false, idle: 99, x: 0, y: 0, press: 0, wing: false, fly: 0, up: false, spring: false, po: 0, hops: false, dip: 0, big: false, kart: 0, slide: 0, slew: 0, spun: 0, way: 1, bang: 0, ram: 0, next: 0, /* spring: L1 is held. po: 0 to 1, how much pogo stick there is. hops: it's on it. kart: 0 to 1, its dodgem. spun: how much longer it spins for */ // stick, presses waiting to be used, and whether R1 is held. fly: 0 to 1. up: it's flying at this moment
    run: 6, o: -3, vs: 0, vo: 0, h: 0, vh: 0, yaw: 0, kind: 0, air: 0, long: 0.85, twist: 0, eat: 0, chew: 0, hatch: -1, capT: 0, swim: 0, wet: false, happy: 0, side: -1, target: null, leapt: null, squeak: 0, ride: 0, bump: 0, held: 0, whip: null, mouth: tot.mouth, root: spin, tot, egg,
    get size() { return G.sky ? G.sky.tot : 1; }, // high up beside a plane it's a good deal bigger, or nobody could see it
    fresh(on, through) { // a new drive
      Object.assign(Y, { on, idle: Y.player ? 0 : 99, vs: 0, vo: 0, h: through ? 13 : 0, vh: through ? -1 : 0, yaw: 0, twist: 0, eat: 0, chew: 0, swim: 0, wet: false, happy: through ? 1.6 : 0, side: -1, run: G.run + 5.5, o: G.mode === 'title' ? 0 : -3.2, target: null, leapt: null, ride: 0, bump: 0, held: 0, whip: null, fly: 0, up: false, po: 0, hops: false, dip: 0, big: false, slide: 0, slew: 0, spun: 0, bang: 1, ram: 0, next: G.time + 9, kart: through && G.car === 'dodgem' && G.mode !== 'title' ? 1 : 0, hatch: on && !through && G.mode !== 'title' && !G.sky ? 0 : -1, press: 0, air: through ? 0.01 : 0, long: 1.2, kind: 0 });
      tot.cap.visible = Y.hatch >= 0; Y.capT = 0; for (const b of bits) b.t = 9; egg.visible = false; spin.visible = on && Y.hatch < 0; shade.visible = false; spin.scale.setScalar(Y.size); inner.position.set(0, 0, 0); inner.rotation.set(0, 0, 0);
      if (G.sky) { Object.assign(Y, { run: G.run + 24, o: -7, h: 30, vh: 0, loop: 0, fly: 0, air: 1, happy: 1.2 }); root.position.set(0, 0, 0); stick.visible = kart.visible = false; }
    },
    join() { if (Y.on || G.stage !== 'go') return; Y.fresh(true, false); if (G.sky) { Y.side = G.o > 0 ? -1 : 1; Y.o = G.o + Y.side * 7; sound.whee(); return; } Y.side = G.o > 0 ? -1 : 1; Y.run = G.run + 7 * G.f; Y.o = clamp(G.o + Y.side * 3.4, -6, 6); Y.hatch = -0.55; sound.whee(); }, // somebody picked up the second controller: an egg drops in
    takes(c, cx, cs, cy) { // is this one close enough to have? Whatever it's about to touch is always its own, so nothing ever passes through it
      if (!Y.on || Y.leapt || (G.stage !== 'go' && G.stage !== 'shop')) return false; const inEgg = Y.hatch > -0.9, me = inEgg ? egg.position : spin.position, dx = abs(cx - me.x), ds = abs(cs + me.z), y = me.y; if (G.sky) return dx < 5 && ds < 5 && abs(y + 4.4 - cy) < (c.kind === 'loon' ? 7.5 : 5.5) && (c.kind !== 'loon' || c.low); if (inEgg) return Y.hatch > -0.15 && c.kind !== 'loon' && dx < 1.4 && ds < 1.4 && cy < 2.7;
      if (c.kind === 'loon') return (c.low && dx < 1.9 && ds < 1.9 && Y.h > 0.35) || (dx < 1.0 && ds < 1.3 && y + 2.8 > cy - 1.9 && y < cy + 0.8); // a jump pops a balloon, and so does walking into the little coin on its string
      return c.kind === 'high' || Y.ride > 0.3 ? dx < 1.4 && ds < 1.4 && y + 2.8 > cy - 0.85 && y < cy + 1.1 : dx < 1.5 && ds < 1.5 && y < cy + (Y.up || Y.hops ? 2.6 : 1.1); // (flying low enough to scoop up the ones on the road)
    },
    // On its way into the mouth, a coin goes round the outside of the head, lies down flat like a biscuit, and slips in between the jaws
    bite(c, from, big, turned) { tot.head.worldToLocal(p.copy(from)).sub(SKULL); const r = max(0.01, p.length()); c.big = big; c.way = [atan2(p.x, -p.z), asin(clamp(p.y / r, -1, 1)), r]; c.turned = (c.turned || new THREE.Quaternion()).setFromEuler(turned); },
    gulp(c, k, to, q) { // k: 0 to 1. Puts it in its place, turns it, and returns its size
      const u = smooth(k / 0.72), v = clamp((k - 0.72) / 0.28, 0, 1), size = mix(mix(c.big, 0.45, u), 0.16, v), r1 = 0.54 * size, [a0, e0, r0] = c.way, a = a0 * (1 - u), e = mix(e0, LIP[0], u); if (k < 0.92) Y.eat = 0.05;
      const r = max(mix(r0, LIP[1], u), 0.64 + r1 + 0.21 * max(0, cos(a) * cos(e + 0.22)) ** 3 + 0.40 * max(0, sin(e)) ** 4), y = r * sin(e), h = max(r * cos(e), (0.54 + r1) * smooth((y + 2.25) / 0.35) * smooth((-0.35 - y) / 0.3)); // never closer than the snout, the hat or the tummy
      tot.head.localToWorld(to.set(h * sin(a), y, -h * cos(a)).lerp(INSIDE, v).add(SKULL)); tot.head.getWorldQuaternion(q).multiply(FLAT); q.slerp(c.turned, 1 - u); return size;
    },
    over: (x, y, z, size, k) => (Y.on && spin.visible ? max(y, mix(y, spin.position.y + 2.95 * Y.size + 0.62 * size, smooth((2.5 - hypot(x - spin.position.x, z - spin.position.z) / Y.size) / 1.2) * smooth(k * 5))) : y), // coins on their way to the passenger hop over its head
    lips: (to) => tot.head.localToWorld(to.copy(LIPS).add(SKULL)), out: V(0, 0, -1), // where the crumbs come from, and which way they go
    ate() { Y.eat = 0; Y.chew = 0.42; Y.happy = max(Y.happy, 0); sound.nibble(); },
    hop(by = 1) { // every press does something, even in the air
      if (!Y.on) return; if (G.sky) { if (Y.squeak <= 0) { sound.squeak(Y.kind); Y.squeak = 0.16; } if (!(Y.loop > 0)) { Y.loop = 1.1; Y.kind = (Y.kind + 1) % 4; sound.whee(); } if (tot.cap.visible) popCap(); return; } if (Y.hatch >= 0) { Y.hatch = max(Y.hatch, 0.9); return; } if (Y.squeak <= 0) { sound.squeak(Y.kind); Y.squeak = 0.16; } if (Y.hops) { Y.big = true; Y.eat = max(Y.eat, 0.2); return; } // on the pogo stick, the next bounce is a big one
      if (Y.h < 0.05 || Y.swim > 0.5) { Y.vh = 7.4 * by; Y.h = max(Y.h, 0.01); Y.air = 0.001; Y.long = 2 * Y.vh / 17; Y.kind = (Y.kind + 1) % 4; if (Y.swim > 0.5) act.drops(at.copy(spin.position).setY(0.2), 9, 2.6); if (Y.capT > 1.5 && tot.cap.visible) popCap(); } else if (Y.twist <= 0) Y.twist = 0.5;
      Y.eat = max(Y.eat, 0.2);
    },
    // Where it's going: under the thumb of whoever holds the second controller, or after the coins by itself
    step(dt, t) {
      if (!Y.on) return; const playing = G.mode !== 'title', back = G.back ? -1 : 1, dl = (Y.run - G.run) * G.f, dx = Y.o - G.o; Y.squeak -= dt; Y.idle += dt; if (abs(Y.x) > 0.25 || abs(Y.y) > 0.25 || Y.press || Y.wing || Y.spring) Y.idle = 0;
      while (Y.press > 0) { Y.press--; Y.hop(); } for (const b of bits) fly(b, dt); if (G.sky) { soar(dt, t); return; } if (Y.hatch > -0.9) { hatching(dt, t, dl); if (Y.hatch >= 0 || egg.visible) return; }
      const mine = Y.player && Y.idle < REST, won = G.stage === 'chest' || G.stage === 'open' || G.stage === 'end', cut = level().cutting, shop = G.stage === 'shop'; let sx = 0, sy = 0; const busy = G.stage !== 'go' || cut; if (mine && playing && !won && !cut) { sx = Y.x * back; sy = -Y.y * back * G.f; } else if (playing && !busy) [sx, sy] = wish(dl);
      { const was = Y.up; Y.up = mine && playing && !won && !cut && !shop && Y.wing && Y.ride <= 0 && !Y.leapt && G.stage === 'go' && (Y.h > 0.02 || Y.vh > 0); if (Y.up && !was) { sound.whee(); act.count('fly'); if (Y.capT > 0.8 && tot.cap.visible) popCap(); } }
      { const was = Y.hops; Y.hops = mine && playing && !won && !cut && !shop && Y.spring && !Y.up && Y.ride <= 0 && !Y.leapt && G.stage === 'go' && Y.swim < 0.5 && !(Y.wet && Y.h < 0.05) && ready(stick, ['pogo', 'pogoSpring']); if (Y.hops && !was) { Y.dip = 0; Y.big = false; if (Y.h < 0.05) up(7.4); sound.twang(1.3); act.count('pogo'); if (Y.capT > 0.8 && tot.cap.visible) popCap(); } }
      const car = Y.leapt ? Y.kart > 0.5 : playing && G.car === 'dodgem' && Y.ride <= 0 && !Y.hops && Y.po < 0.4 && ready(kart, ['carDodgemTot']); if (car && Y.kart < 0.02 && !kart.visible) sound.pop(); Y.kart += clamp((car ? 1 : 0) - Y.kart, -dt / 0.22, dt / 0.32); Y.spun = max(0, Y.spun - dt); Y.bang -= dt; const inKart = Y.kart > 0.5;
      if (!playing) { place(dt, t, 0, G.speed); return; }
      if (Y.leapt || G.stage === 'leap' || G.stage === 'gone') { plunge(dt, t); return; }
      if (won || cut || shop) { // the camera has gone round to the side: stand where it can see you
        const to = won ? [G.place === 2 ? 4.2 : SPOT[0], SPOT[1]] : shop ? [9.5, 5.4] : [8.4, -2.6], tx = to[1] + (mine && won ? Y.x * 0.8 : 0), gx = tx - Y.o, gd = to[0] - dl, l = hypot(gx, gd), v = min(7, l * 4); Y.vs += ((l > 0.05 ? gd / l * v * G.f : 0) - Y.vs) * ease(10, dt); Y.vo += ((l > 0.05 ? gx / l * v : 0) - Y.vo) * ease(10, dt); Y.run += Y.vs * dt; Y.o += Y.vo * dt; meet(dt, -8, 8); place(dt, t, Y.vo, Y.vs); return;
      }
      // it always keeps up: its speed is the ute's, a bit more or a bit less
      const along = G.f * G.speed * (G.turn > 0 ? cos(G.spin) * G.f : 1), top = min(HI, (END - 3.4 - G.run) * G.f > 0 && G.f > 0 ? max(LO, END - (G.place === 2 ? 4.4 : 3.6) - G.run) : HI), tall = G.tall, wall = tall ? 13 : 7.6; let vs = along + sy * 7 * G.f, vo = sx * 8.4, d = dl;
      if (Y.spun > 0.35) { vs = mix(vs, along, 0.8); vo *= 0.2; } const err = clamp(d, inKart ? -0.3 : LO, top) - d; if (err) vs = along + G.f * clamp(err * 5, -14, 16) + (sign(err) === sign(sy) ? sy * 3 * G.f : 0);
      const half = max(3.4, camera.aspect * 0.4245 * (max(d, 0) + 8.6) - 1.5), mid = FOLLOW * G.o, lo = max(-min(7, level().edge(-1, Y.run) + 0.4), G.peek > 0.3 ? -9 : mid - half), hi = min(min(7, level().edge(1, Y.run) + 0.4), G.peek > 0.3 ? 9 : mid + half);
      // never hidden in front of the ute: it's nudged out to one side, where it can be seen. Crossing over is quick
      const wide = tall ? 2.5 : 2.1, near = !inKart && d < wall && d > -G.reach[1] - 0.8; if (near && abs(dx) < wide) {
        let go = abs(sx) > 0.3 ? sign(sx) : dx ? sign(dx) : Y.side; if (go > 0 ? hi - G.o < wide + 0.1 : G.o - lo < wide + 0.1) go = -go;
        if (go * dx < 0 && d < G.reach[0] + 0.8) { vs = along + G.f * 9; vo = -go * max(0, 1.9 - abs(dx)) * 6; } else vo = go * max(abs(vo), 6.5 + (G.vo * go > 0 ? abs(G.vo) : 0)); // wants to be on the other side? Round the front it goes
      }
      if (Y.o < lo) vo = max(vo, min(9, (lo - Y.o) * 5)); else if (Y.o > hi) vo = min(vo, max(-9, (hi - Y.o) * 5)); else vo = clamp(vo, (lo - Y.o) * 6, (hi - Y.o) * 6);
      if (near && abs(dx) < wide && (Y.o <= lo + 0.2 || Y.o >= hi - 0.2)) vs = along + G.f * 9; // squeezed between the ute and the edge? Run on ahead
      { const to = inKart ? clamp((vo - Y.vo) * 0.10 * G.f, -0.75, 0.75) : 0; Y.slew += (70 * (to - Y.slide) - 7.5 * Y.slew) * dt; Y.slide += Y.slew * dt; } // its tail swings out as it changes its mind
      Y.vs += (vs - Y.vs) * ease(inKart ? 4 : 9, dt); Y.vo += (vo - Y.vo) * ease(inKart ? 3.4 : 11, dt); Y.run += Y.vs * dt; Y.o += Y.vo * dt; if (inKart && (Y.o < lo - 0.2 || Y.o > hi + 0.2)) { const w = Y.o < lo ? 1 : -1; Y.o = w > 0 ? lo - 0.2 : hi + 0.2; if (Y.vo * w < 0) { if (Y.vo * w < -3.5) sound.bonk(0.4); Y.vo *= -0.55; } } if (abs(dx) > 1) Y.side = sign(dx);
      if (inKart) crash(dt, lo, hi); else { const d1 = (Y.run - G.run) * G.f, x1 = Y.o - G.o; if (d1 > -G.reach[1] && d1 < G.reach[0] && abs(x1) < 1.65) { if (Y.o > hi - 0.3 && x1 > 0 || Y.o < lo + 0.3 && x1 < 0) Y.run += G.f * (G.reach[0] - d1) * ease(12, dt); else { const out = sign(x1 || Y.side) * 1.65 - x1; Y.o += abs(out) < 0.5 ? out : out * ease(16, dt); } } } // the ute never drives through it
      if (!(Y.ride > 0)) meet(dt, lo, hi); place(dt, t, Y.vo, Y.vs);
    },
    showAll(on) { spin.visible = egg.visible = shade.visible = tot.cap.visible = on; for (const b of bits) b.m.visible = on; stick.visible = on && ready(stick, ['pogo', 'pogoSpring']); if (on) stick.scale.setScalar(1); },
  };
  // Dodgems! Two fat bumpers meet: a nudge just pushes, and a good thump sends them both off the other way, spinning round and round
  const box = (a, f, w) => { const c = abs(cos(a)), s = abs(sin(a)), r = (c + s - 1) * 0.75; return [c * w + s * f - r, c * f + s * w - r]; }; // how much room it takes up, across and along, whichever way it's turned
  function crash(dt, lo, hi) {
    const s = G.s + Y.run - G.run, x1 = Y.o - G.o, d1 = (Y.run - G.run) * G.f, [wa, la] = box(ute.rotation.y + Math.atan(roadSlope(G.s)), 1.94, 1.30), [wb, lb] = box(spin.rotation.y + Math.atan(roadSlope(s)), 1.38, 1.04), ix = wa + wb - abs(x1), iz = la + lb - abs(d1); if (ix <= 0 || iz <= 0 || G.turn > 0) return;
    const nx = sign(x1) || Y.side, nz = sign(d1) || 1, side = ix < iz, push = min(side ? ix : iz, 14 * dt), v = side ? (G.vo - Y.vo) * nx : (G.speed - Y.vs * G.f) * nz;
    if (side) { const stuck = nx > 0 ? Y.o > hi - 0.2 : Y.o < lo + 0.2; if (stuck) act.shove(-nx * push, 0); else Y.o += nx * push; } else Y.run += nz * G.f * push;
    if (v > 3 && Y.bang <= 0) { const k = clamp(v, 5, 12), n = v > 8.5 ? 2 : 1, way = side ? sign(d1 || 0.1) * nx : sign(x1 || 0.1) * nz; Y.bang = 1.8; Y.ram = 0; Y.spun = 1.25; Y.way = way * n; Y.happy = 0.9;
      if (side) { Y.vo = nx * (k * 0.75 + 2); act.knock(-nx * (k * 0.5 + 1.5), 0.88); } else { Y.vs = G.f * (G.speed + nz * (k * 0.7 + 4)); act.knock(-(sign(x1) || 1) * 1.5, nz > 0 ? 0.5 : 1.1); } act.spinOut(-way * n);
      at.copy(spin.position).lerp(ute.position, 0.45).setY(0.75); act.burst(at, 18, 6); act.puffs(at, 5); sound.bonk(1); sound.giggle(0.25); sound.squeak(3); act.count('bang'); return; }
    if (v > 0) { if (side) { const m = (G.vo + Y.vo) / 2; Y.vo = m + nx * 1.4; act.shove(0, m - nx * 1.0 - G.vo); } else Y.vs = G.f * (G.speed + nz * 1.5); }
  }
  // Nothing walks through anything: it springs up and bounces along the backs of soft, low things, like the caterpillar and the sheep, and tall things turn it aside
  const HIGH = 2.3, SOON = 0.72, up = (v) => { if (Y.swim > 0.5) act.drops(at.copy(spin.position).setY(0.2), 9, 2.6); Y.vh = v; Y.h = max(Y.h, 0.01); Y.air = 0.001; Y.long = 2 * v / 17; Y.kind = (Y.kind + 1) % 4; }, reachTop = (h, T) => clamp((h + 8.5 * T * T) / T, 5, 10.8); // the speed it needs to be that high in that many seconds
  const shoot = up;
  function meet(dt, lo, hi) {
    const s = G.s + Y.run - G.run; let x = roadX(s) + Y.o, z = -s, against = false; const grounded = () => Y.h < 0.05 && Y.vh <= 0, move = (dx, dz) => { x += dx; z += dz; Y.o += dx; Y.run -= dz; }; Y.bump = max(0, Y.bump - dt);
    for (const k of level().solid()) {
      let dx = x - k.x, dz = z - k.z, d = hypot(dx, dz); const R = k.r + 0.5 + 0.45 * Y.kart; if (d > 14) continue;
      if (!k.tall && k.low < 1 && k.top > 0.3) {
        if (d < k.r + 0.25 && Y.vh < 0 && Y.h > k.top - 1.1 && Y.h < k.top + 0.1) { Y.h = k.top; up(7.2); Y.happy = max(Y.happy, 0.3); if (k.hit) k.hit(k.who); sound.boing(); if (Y.bump <= 0) { sound.giggle(); Y.bump = 1.2; } act.count('tot'); continue; } // boing!
        if (grounded()) { const vz = -Y.vs, v2 = Y.vo * Y.vo + vz * vz, T = v2 > 1 ? -(dx * Y.vo + dz * vz) / v2 : 9; if (T > 0.1 && T < SOON && hypot(dx + Y.vo * T, dz + vz * T) < k.r) { up(reachTop(k.top + 0.12, T)); continue; } if (d < R) up(9.6); } // here it comes: up it goes, to land right on top
      }
      if (d >= R || Y.h > k.top - (k.tall ? 0.15 : 0.5) || Y.h + 1.7 < k.low) continue;
      if (d < 0.02) { dx = 0.02; dz = 0; d = 0.02; } const nx = dx / d, nz = dz / d, into = Y.vo * nx - Y.vs * nz, ease1 = R - d < 0.4 ? 1 : ease(30, dt); against = true; move(nx * (R - d) * ease1, nz * (R - d) * ease1); if (into < 0) { Y.vo -= into * nx; Y.vs += into * nz; }
      const way = Y.o > hi - 0.7 ? -1 : Y.o < lo + 0.7 ? 1 : abs(nx) > 0.12 ? sign(nx) : Y.o > G.o ? 1 : -1; move(way * 8 * dt * (1 - abs(nx)), 0); // round the side of it
      if (k.tall && into < -3 && Y.bump <= 0) { Y.bump = 0.6; if (grounded()) up(4.4); Y.vo += nx * 5; sound.boing(); sound.squeak(1); if (k.hit) k.hit(k.who, x); act.count('totBump'); }
    }
    Y.held = against ? Y.held + dt : max(0, Y.held - dt * 2); if (Y.held > 0.75 && Y.h < 1 && G.stage === 'go') { Y.held = 0; up(15.5); sound.whee(); } // stuck behind something? Then right over the top of it
    // the crocodile's tail comes sweeping by: up and over it, at just the right moment
    const w = level().whip(x), was = Y.whip; Y.duck = w && Y.up && abs(w.z - z) < 7 ? max(0, w.y + 1.1 - HIGH) : 0; /* flying? Up a bit higher, then */ Y.whip = w ? w.z - z : null; if (w && was !== null && grounded()) { const v = (Y.whip - was) / max(dt, 0.001), T = v ? -Y.whip / v : 9; if (T > 0.08 && T < 0.6 && w.y < 3.4) { up(clamp((w.y + 0.9 + 8.5 * T * T) / T, 7, 12.5)); sound.giggle(); act.count('totOver'); } }
  }
  const wish = (dl) => { // by itself: off to the next coin, balloon first, but always beside the ute rather than in its way
    if (Y.kart > 0.9 && !Y.wet && !G.wet && !level().tied) { if (G.time > Y.next) { Y.next = G.time + 11 + random() * 8; Y.ram = 2.2; sound.squeak(3); } if (Y.ram > 0) { Y.ram -= G.time - (Y.last || G.time); Y.last = G.time; return [clamp((G.o - Y.o) * 0.8, -1, 1), clamp((0.4 - dl) * 0.5, -1, 1)]; } } Y.last = G.time; // in a dodgem, every now and then it comes over for a cheeky bump
    let best = null, bd = 1e9; for (const c of coins) { if (c.gone || c.fly >= 0 || c.pay >= 0 || c.drop < 1 || !ours(c) || c.kind === 'high' || (c.kind === 'loon' && !c.low)) continue; const d = ahead(c) - dl; if (d < -0.5 || d > 26) continue; const k = d + (c.baby ? 0 : 9) + abs(c.o - Y.o) * 0.7; if (k < bd) { bd = k; best = c; } }
    if (best && best.kind === 'loon' && ahead(best) - dl < 2.6 && Y.h < 0.05 && abs(best.o - Y.o) < 1.6) Y.hop();
    else if (Y.h < 0.05 && G.time > (Y.again || 0)) { if (Y.again) Y.hop(0.85); Y.again = G.time + 5 + random() * 6; }
    let to = best ? best.o : G.o + Y.side * 3.4; for (const k of level().solid()) { const s = G.s + Y.run - G.run, dz = (-s - k.z) * G.f, o = k.x - roadX(s); if (k.tall && dz > 0 && dz < 8 && k.low < 1.6 && abs(to - o) < k.r + 1) to = o + (Y.o > o ? 1 : -1) * (k.r + 1.2); } const far = 5.2 + 1.6 * sin(G.time * 0.6); return [clamp((to - Y.o) * 0.7, -0.85, 0.85), clamp((far - dl) * 0.4, -0.8, 0.8) * 1];
  };
  function place(dt, t, vo, vs) { // move it, and move its legs
    const sky = act.sky(); tot.wear(sky.snow ? 0 : sky.wet ? 1 : -1); const s = G.s + Y.run - G.run, playing = G.mode !== 'title', river = playing && rivers(G).some((r) => abs(Y.run - r.at) < 4.6), busy = G.stage !== 'go' && playing; if (!playing) { const far = G.reach[0] > 7; Y.run = G.run + (far ? 9.8 : TITLE[0]); Y.o = far ? 1.5 : TITLE[1]; } /* out in front of the jumbo's nose */
    if (river !== Y.wet) { Y.wet = river; sound.splash(); act.drops(at.copy(spin.position).setY(0.2), 12, 3); } const deep = river && Y.h < 0.3 && Y.kart < 0.5 ? 1 : 0; Y.swim += (deep - Y.swim) * ease(10, dt); if (river && (Y.drip = (Y.drip || 0) - dt) < 0) { Y.drip = 0.06; act.drops(at.set(spin.position.x + (random() - 0.5) * 0.9, 0.12, spin.position.z + 0.4), 1, 1.4, true); }
    Y.fly += ((Y.up ? 1 : 0) - Y.fly) * ease(Y.up ? 8 : 6, dt); if (Y.fly < 0.02 && !Y.up) Y.fly = 0;
    if (Y.up) { Y.vh += (clamp((HIGH + (Y.duck || 0) + 0.18 * sin(t * 3.1) - Y.h) * 4.5, -5, 7.5) - Y.vh) * ease(7, dt); Y.h = max(0.03, Y.h + Y.vh * dt); Y.air += dt; } // flapping along, for as long as the button is held
    else if (Y.hops) { // boing, boing, boing. The spring squashes, and shoots it back up
      if (Y.vh > 0 && Y.h > 0.02) Y.dip = 0; if (Y.dip > 0) { Y.h = Y.vh = 0; if ((Y.dip -= dt) <= 0) { Y.dip = 0; sound.twang(Y.big ? 1.5 : 1 + 0.12 * (Y.kind % 3)); shoot(Y.big ? 10.4 : 8.6); Y.big = false; } } else { Y.vh -= 17 * dt; Y.h += Y.vh * dt; Y.air += dt; if (Y.h <= 0) { Y.h = Y.vh = 0; Y.air = 0; Y.dip = 0.17; sound.pat(); act.puffs(at.copy(spin.position), 2); } } }
    else if (Y.h > 0 || Y.vh > 0) { Y.vh -= 17 * (1 - 0.45 * Y.fly) * dt; Y.h += Y.vh * dt; Y.air += dt; if (Y.h <= 0) { const v = -Y.vh; Y.h = Y.vh = 0; Y.air = 0; tot.land(min(1, v / 7)); if (river) { act.drops(at.copy(spin.position).setY(0.2), 10, 2.8); sound.splash(); } else { sound.pat(); act.puffs(at.copy(spin.position), 3); } } }
    const x = roadX(s) + Y.o, slope = roadSlope(s), sp = hypot(vs, vo), glad = playing && (G.party > 0 || Y.happy > 0 || Y.ride > 0.9) && Y.h < 0.05 && !Y.hops; Y.po += clamp((Y.hops ? 1 : 0) - Y.po, -dt / 0.2, dt / 0.22); Y.happy -= dt; Y.eat -= dt; Y.chew -= dt; Y.twist = max(0, Y.twist - dt); if (tot.cap.visible) Y.capT += dt;
    const face = !playing ? 0.12 * sin(t * 0.8) : sp > 1.2 ? atan2(-(slope * vs + vo), vs) : busy || G.speed < 0.5 ? atan2(-(camera.position.x - x), -(camera.position.z + s)) : Y.yaw; Y.yaw += atan2(sin(face - Y.yaw), cos(face - Y.yaw)) * ease(sp > 1.2 ? 12 : 6, dt);
    const k = Y.air > 0 ? clamp(Y.air / Y.long, 0, 1) : 0, flip = Y.kind === 1 && k ? -2 * PI * smooth((k - 0.1) / 0.8) : 0, twirl = (Y.kind === 2 && k ? 2 * PI * smooth((k - 0.05) / 0.85) : 0) + (Y.twist > 0 ? 2 * PI * smooth(1 - Y.twist / 0.5) : 0);
    spin.position.set(x, Y.h - 0.72 * Y.swim + 0.07 * Y.swim * sin(t * 5), -s); spin.rotation.set(0, Y.yaw + twirl - Y.slide * Y.kart + (Y.spun > 0 ? Y.way * 2 * PI * (1 - (Y.spun / 1.25) ** 2.2) : 0), 0); Y.out.set(-sin(Y.yaw), 0, -cos(Y.yaw)); const tip = flip - 0.42 * Y.fly * (Y.up ? 1 : Y.fly) + 0.05 * Y.fly * sin(t * 3.1); inner.position.y = 0.95 * (1 - cos(tip)); inner.position.z = -0.95 * sin(tip); inner.rotation.x = tip; inner.rotation.z = -(0.28 * Y.fly + 0.20 * Y.po) * clamp(vo / 8, -1, 1) * G.f + 0.10 * Y.kart * clamp(Y.slide, -0.6, 0.6); spin.visible = true;
    const dip = Y.dip > 0 ? 0.30 * sin(PI * (1 - Y.dip / 0.17)) : 0, po = grown(Y.po), kk = smooth(Y.kart); root.position.set(0, SEAT[0] * kk + PEG * min(1, po) - dip, SEAT[1] * kk); stick.visible = Y.po > 0.01; if (stick.visible) { stick.scale.setScalar(po); const [top, low] = stick.children; top.position.y = -dip / po; low.scale.y = 1 - dip / 0.52; } kart.visible = Y.kart > 0.01; if (kart.visible) { kart.scale.setScalar(grown(Y.kart)); kart.rotation.set(0.012 * sin(t * 23), 0, 0.016 * sin(t * 17)); }
    // when the ute goes for a ride on a wind turbine, the baby hops onto the bonnet and goes too
    const up1 = G.fly && G.fly.on ? 1 : 0; Y.ride += clamp(up1 - Y.ride, -dt / 0.5, dt / 0.35); if (Y.ride > 0) { p.set(...G.perch).applyMatrix4(ute.matrixWorld); const k = smooth(Y.ride); spin.position.lerp(p, k); spin.position.y += 1.6 * sin(k * PI); Y.h = 0; }
    // what it looks at: the next thing to eat, or its friends
    let near = null, bd = 9; if (playing && !busy) for (const c of coins) { if (c.gone || c.fly >= 0 || !ours(c) || c.kind === 'high') continue; const d = hypot(coinS(c) - s, c.o - Y.o); if (d < bd && (coinS(c) - s) * G.f > -0.5) { bd = d; near = c; } }
    let round = 0.5 * sin(t * 0.9) * max(0, sin(t * 0.31)), up = 0; if (near) { p.set(coinX(near) - x, 0, s - coinS(near)); const a = atan2(-p.x, -p.z) - Y.yaw; round = atan2(sin(a), cos(a)); up = near.kind === 'loon' ? 0.35 : 0; } if (!playing) { round = -0.75 + 0.2 * sin(t * 0.7); up = 0.05; }
    const beat = tot.step(dt, t, { fly: Y.fly, hold: Y.po, sit: Y.kart, speed: sp * (1 - max(Y.po, Y.kart)), up: Y.h, rise: Y.vh, swim: Y.swim, want: Y.eat > 0 ? 0.72 : near && bd < (Y.chew > 0 ? 2.4 : 4) ? 0.5 : Y.chew > 0 ? 0.3 * abs(sin(Y.chew * 15)) : 0, /* open wide, then munch munch */ look: [round, up], glad, steer: clamp(vo / 9, -1, 1) * G.f, eating: Y.eat > 0 || (!!near && bd < 2.3) }); if (beat && playing) { if (beat === 'flap') sound.flap(); else sound.patter(Y.foot = !Y.foot); }
    const high = max(0, Y.h); shade.visible = Y.swim < 0.4 && Y.ride < 0.3; shade.position.set(x + LX * high, 0.056, -s + LZ * high); shade.rotation.y = Y.yaw; shade.scale.setScalar(clamp(1 - high * 0.10, 0.6, 1) * (1 + 0.42 * Y.kart));
  }
  // Beside a jumbo jet it flies on its own little wings, wherever it likes: round in front, out over a wing tip, or up and over the top. A press is a loop or a roll, and R1 takes it higher. There's nothing up there to walk into
  function soar(dt, t) {
    const { k: K, wide: W, tot: S } = G.sky, back = G.back ? -1 : 1, mine = Y.player && Y.idle < REST, go = G.stage === 'go', won = G.stage === 'chest' || G.stage === 'open' || G.stage === 'end', dl = (Y.run - G.run) * G.f, dx = Y.o - G.o, sky = act.sky(); let sx = 0, sy = 0; tot.wear(sky.snow ? 0 : sky.wet ? 1 : -1);
    if (Y.leapt || G.stage === 'leap' || G.stage === 'gone') { dive(dt, t); return; }
    if (mine && go) { sx = Y.x * back; sy = -Y.y * back * G.f; } else if (go) { // by itself it goes after the coins at the sides
      let best = null, bd = 1e9; for (const c of coins) { if (c.gone || c.fly >= 0 || c.pay >= 0 || c.drop < 1 || !ours(c) || c.kind === 'high' || (c.kind === 'loon' && !c.low)) continue; const d = ahead(c) - dl; if (d < 0 || d > 80) continue; const q = d + (c.baby ? 0 : 30) + abs(c.o - Y.o) * 3; if (q < bd) { bd = q; best = c; } }
      sx = clamp(((best ? best.o : G.o + Y.side * 5) - Y.o) * 0.7, -1, 1); sy = clamp((18 + 4 * sin(t * 0.5) - dl) * 0.1, -1, 1);
    }
    const along = G.f * G.speed * (G.turn > 0 ? cos(G.spin) * G.f : 1), far = go ? clamp(dl, -9, 33) : 19, side = won ? 0 : clamp(Y.o, -9.2, 9.2); let vs = along + sy * 22 * G.f, vo = sx * 8; if (far !== dl) vs = along + G.f * clamp((far - dl) * 2, -30, 34); if (won || side !== Y.o) vo = clamp((side - Y.o) * 3, -9, 9);
    Y.vs += (vs - Y.vs) * ease(6, dt); Y.vo += (vo - Y.vo) * ease(6, dt); Y.run += Y.vs * dt; Y.o += Y.vo * dt; if (abs(dx) > 1.5) Y.side = sign(dx);
    const body = smooth((4.6 - abs(dx)) / 1.6) * smooth((dl + 26) / 5) * smooth((25 - dl) / 5), wing = smooth((13 - abs(dl)) / 4) * smooth((10.5 - abs(dx)) / 1.5), tip = max(0, -dx * W * G.f * sin(ute.rotation.z + G.lean * 3.2)), to = won ? K * 3.5 : max(K * 2.05, body * K * 5.4, wing * (K * 1.75 + tip)) + (mine && Y.wing && go ? 8 : 0) + 0.7 * sin(t * 1.9); // over the top of whatever is underneath it
    const was = Y.h; Y.h += (to - Y.h) * ease(3.6, dt); Y.vh = (Y.h - was) / max(dt, 0.001); Y.fly = min(1, Y.fly + dt * 3); Y.loop = max(0, (Y.loop || 0) - dt); Y.happy -= dt; Y.eat -= dt; Y.chew -= dt; if (tot.cap.visible && (Y.capT += dt) > 2) popCap();
    const s = G.s + Y.run - G.run, x = roadX(s) + Y.o * W, sp = Y.vs, face = won ? atan2(-(camera.position.x - x), -(camera.position.z + s)) : abs(sp) > 2 ? atan2(-(roadSlope(s) * sp + Y.vo * 1.2), sp) : Y.yaw; Y.yaw += atan2(sin(face - Y.yaw), cos(face - Y.yaw)) * ease(6, dt);
    const u = Y.loop > 0 ? smooth(1 - Y.loop / 1.1) : 0, over = Y.kind % 2 ? -2 * PI * u : 0, roll = Y.kind % 2 ? 0 : 2 * PI * u * (Y.kind ? 1 : -1), lean = -0.42 * (won ? 0.2 : 1) + over + clamp(Y.vh * 0.012, -0.2, 0.2);
    spin.scale.setScalar(S); spin.visible = true; spin.position.set(x, G.alt + Y.h + (u ? 3 * sin(u * PI) : 0), -s); spin.rotation.set(0, Y.yaw, 0); Y.out.set(-sin(Y.yaw), 0, -cos(Y.yaw)); inner.rotation.set(lean, 0, roll - 0.45 * clamp(Y.vo / 8, -1, 1) * G.f); inner.position.set(0.95 * sin(inner.rotation.z), 0.95 * (1 - cos(lean) * cos(inner.rotation.z)), -0.95 * sin(lean));
    let near = null, bd = 26; if (go) for (const c of coins) { if (c.gone || c.fly >= 0 || !ours(c) || c.kind === 'high') continue; const d = hypot(coinS(c) - s, (c.o - Y.o) * W); if (d < bd && (coinS(c) - s) * G.f > -1) { bd = d; near = c; } }
    let round = 0.4 * sin(t * 0.9), up = 0.1; if (near) { const a = atan2(-(coinX(near) - x), coinS(near) - s) - Y.yaw; round = atan2(sin(a), cos(a)); }
    if (tot.step(dt, t, { fly: smooth(Y.fly), speed: 0, up: 2, rise: clamp(Y.vh * 0.3, -3, 5), want: Y.eat > 0 ? 0.72 : near && bd < 14 ? 0.5 : Y.chew > 0 ? 0.3 * abs(sin(Y.chew * 15)) : 0, look: [round, up], steer: clamp(Y.vo / 9, -1, 1) * G.f, eating: Y.eat > 0 || (!!near && bd < 9) }) === 'flap' && go && mine) sound.flap();
    const down = G.alt + Y.h; shade.visible = true; shade.position.set(x + LX / 0.6 * 1.41 * down, 0.056, -s + LZ / 0.6 * 1.41 * down); shade.rotation.y = Y.yaw; shade.scale.setScalar(S * 1.2);
  }
  function dive(dt, t) { // down into the enormous treasure chest, ahead of the jumbo
    const { wide: W, tot: S } = G.sky; if (!Y.leapt) Y.leapt = { t: 0, o: Y.o, run: Y.run, y: G.alt + Y.h }; const l = Y.leapt, was = l.t; l.t += dt; const k = clamp((l.t - 0.05) / 1.35, 0, 1); if (!was) sound.squeak(2); if (k >= 1) { spin.visible = shade.visible = false; return; }
    Y.run = mix(l.run, END - 0.5, smooth(k * 1.15)); Y.o = mix(l.o, 0, smooth(k * 1.15)); const s = G.s + Y.run - G.run; spin.scale.setScalar(S); spin.position.set(roadX(s) + Y.o * W, k < 0.5 ? mix(l.y, l.y + 7, sin(k * PI)) : mix(l.y + 7, G.high - 2, ((k - 0.5) / 0.5) ** 2), -s); spin.rotation.set(0, atan2(l.o * W, max(3, END - l.run)), 0);
    inner.rotation.set(-2 * PI * smooth((k - 0.15) / 0.6), 0, 0); inner.position.set(0, 0.95 * (1 - cos(inner.rotation.x)), -0.95 * sin(inner.rotation.x)); shade.visible = false; tot.step(dt, t, { fly: 1 - smooth((k - 0.5) * 3), speed: 0, up: 2, rise: 2, want: 0.6 });
  }
  let LX = 0, LZ = 0; Y.light = (L) => { LX = -L[0] * 0.6; LZ = -L[2] * 0.6; }; const TITLE = [5.3, -0.5], SPOT = [4.6, 3.9]; // where it stands on the start screen, and at the treasure
  function popCap() { tot.cap.visible = false; const b = bits[0]; tot.cap.getWorldPosition(b.m.position); Object.assign(b, { t: 0, k: 0.74 }); b.v.set(Y.side * 2.4, 5.5, -G.speed * G.f * 0.9); b.r.set(5, 2, -4); b.m.rotation.set(0, 0, 0); b.m.visible = true; }
  function fly(b, dt) { if (b.t > 2.4) { b.m.visible = false; return; } b.t += dt; b.v.y -= 15 * dt; b.m.position.addScaledVector(b.v, dt); if (b.m.position.y < 0.1 && b.v.y < 0) { b.m.position.y = 0.1; b.v.set(b.v.x * 0.6, -b.v.y * 0.4, b.v.z * 0.55); b.r.multiplyScalar(0.5); } b.m.rotation.x += b.r.x * dt; b.m.rotation.y += b.r.y * dt; b.m.rotation.z += b.r.z * dt; b.m.scale.setScalar(b.k * clamp((2.4 - b.t) * 2.5, 0.001, 1)); }
  function hatching(dt, t, dl) { // the egg rolls along beside the ute, wobbles, and out it pops. Below 0 it's still falling out of the sky
    const was = Y.hatch; Y.hatch += dt; const a = Y.hatch, BIG = 1.12, sp = G.speed * G.f; Y.run += (sp + clamp(5.5 - dl, -3, 3) * G.f) * dt; const s = G.s + Y.run - G.run, x = roadX(s) + Y.o, drop = a < 0 ? 40 * a * a : 0, hop = a > 0 && a < 0.3 ? 0.7 * sin(a / 0.3 * PI) : 0; if (was < 0 && a >= 0) { sound.thud(); act.puffs(at.set(x, 0, -s), 5); }
    Y.roll = (Y.roll || 0) - sp * dt / 0.9; const shake = a > 0.35 ? 0.22 * sin(a * 38) : 0; egg.visible = true; egg.scale.setScalar(BIG); egg.rotation.set(0, roadSlope(s) * -1, shake); const up = 0.8 * BIG; egg.rotation.x = a < 1.0 ? Y.roll % (2 * PI) : 0; egg.position.set(x, drop + hop + up - up * cos(egg.rotation.x) , -s - up * sin(egg.rotation.x)); spin.visible = false; shade.visible = a > -0.1; shade.position.set(x, 0.056, -s); shade.scale.setScalar(0.72); shade.rotation.y = 0;
    if (a > 1.25) { egg.visible = false; Y.hatch = -1; Y.idle = Y.player ? 0 : 99; Y.vs = sp; Y.happy = 1.2; Y.vh = 7.4; Y.h = 0.1; Y.air = 0.001; Y.long = 0.87; Y.kind = 0; Y.yaw = roadSlope(s) * -1; const b = bits[1]; b.m.position.set(x, 0.2, -s); Object.assign(b, { t: 0, k: BIG }); b.v.set(-Y.side * 1.6, 3.2, -sp * 0.7); b.r.set(-3, 1, 3); b.m.rotation.set(0, 0, 0); b.m.visible = true; tot.cap.visible = true; Y.capT = 0; sound.crack(); sound.squeak(0); act.burst(at.set(x, 1.2, -s), 12, 5); act.count('hatch'); }
  }
  function plunge(dt, t) { // into the treasure chest, just ahead of the ute
    if (!Y.leapt) Y.leapt = { t: 0, o: Y.o, run: Y.run }; const l = Y.leapt, was = l.t; l.t += dt; const k = clamp((l.t - 0.05) / 0.85, 0, 1); if (!was) sound.squeak(2); if (k >= 1) { spin.visible = shade.visible = false; return; }
    const run = mix(l.run, END - 0.1, smooth(k)), o = mix(l.o, 0, smooth(k)); Y.run = run; Y.o = o; const s = G.s + run - G.run; Y.h = 0; const y = k < 0.55 ? (G.high + 4.6) * sin(k / 0.55 * PI / 2) : mix(G.high + 4.6, G.high + 0.4, ((k - 0.55) / 0.45) ** 2);
    spin.position.set(roadX(s) + o, y, -s); spin.rotation.set(0, atan2(-(0 - l.o), max(0.5, END - l.run)), 0); inner.rotation.x = -2 * PI * smooth((k - 0.15) / 0.7); inner.position.set(0, 0.95 * (1 - cos(inner.rotation.x)), -0.95 * sin(inner.rotation.x)); shade.visible = false; tot.step(dt, t, { speed: 0, up: 2, rise: 2, want: 0.6, sit: Y.kart });
  }
  return Y;
}
