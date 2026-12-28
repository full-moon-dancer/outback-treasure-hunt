// The ute's big secret: wound up with a golden key, it stands up and turns into a friendly robot. The pieces are the ute's own (see tools/robot.mjs):
// the cab, with the driver still in it, is the chest, the tray splits into two legs, and the four wheels become roller skates. The collector rides on its shoulder.
import * as THREE from 'three';
import { WHEELS, TRAY_SPOT } from './baked.js';
import { cutClay } from './people.js';

const { sin, cos, max, min, abs, exp, PI } = Math, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), mix = (a, b, t) => a + (b - a) * t, ease = (r, dt) => 1 - exp(-r * dt);
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, over = (t) => { t = clamp(t, 0, 1) - 1; return 1 + 2.4 * t * t * t + 1.4 * t * t; }; // over: goes a little too far and comes back, like something springy
const LOW = 0.53, HIP = 3.4, SIDE = 0.72, BACK = -0.3; // LOW and HIP: where the bottom of the chest is, as a ute and standing up
export const BOT_SIZE = 0.88, KEY_AT = [0, 1.36, 2.66], KEY_SIZE = 0.78; // where the key goes into the tailgate
export function makeRobot(kit, M, paint, skin, fine) {
  const root = new THREE.Group(), torso = new THREE.Group(), seat = [...TRAY_SPOT]; root.visible = false; root.add(torso);
  const add = (geo, mat, to) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; to.add(m); return m; }, group = (to) => { const g = new THREE.Group(); to.add(g); return g; };
  const cuts = {}, clad = (name, clay, to, mat = skin) => { const [a, b] = cuts[name] || (cuts[name] = cutClay(kit, M, name, clay)); add(a, paint.mats[clay === 'teal' ? 0 : 1], to); add(b, mat, to); return to; }; // the painted clay is the colour of the ute
  const cab = clad('botCab', 'teal', group(torso)), nose = clad('botNose', 'teal', group(torso)), hips = add(kit.get('botHips'), skin, torso), head = clad('botHead', 'teal', group(torso), fine); head.rotation.order = 'YXZ';
  const arms = [-1, 1].map((s) => { const g = clad('botArm', 'teal', group(torso), fine), fore = group(g); add(cuts.botFore ? cuts.botFore[0] : (cuts.botFore = cutClay(kit, M, 'botFore', 'tray'))[0], paint.mats[1], fore); const rest = cuts.botCuff || (cuts.botCuff = cutClay(kit, M, 'botFore', 'teal', cuts.botFore[1])); add(rest[0], paint.mats[0], fore); add(rest[1], fine, fore); fore.position.y = -1.02; return { g, fore, s, x: 0, z: 0.2, b: 0.5 }; });
  const legs = [-1, 1].map((s, i) => { const g = group(root), tray = clad(i ? 'botLegR' : 'botLegL', 'tray', group(g)), boot = clad('botBoot', 'teal', group(g)), wheels = [i, i + 2].map((j) => ({ m: add(kit.get('wheel'), fine, g), from: WHEELS[j], z: j < 2 ? -0.6 : 0.6 })); return { g, tray, boot, wheels, s, x: 0, z: 0 }; });
  const key = add(kit.get('key'), fine, torso); let phase = 0, squash = 0, yaw = 0, air0 = 0;
  return {
    root, torso, head, seat, key,
    land(v) { squash = min(1, v); },
    // k: 0 is a ute, 1 is a robot. five: a hand held out to the left (-1) or the right (1). face: how far it has turned round to look at somebody. Returns true at every push of a skate
    step(dt, t, { k, speed, steer = 0, lean = 0, up = 0, party = false, five = 0, face = 0, look = 0, spin = 0, roll = 0, still = false }) {
      const p = (a, b) => smooth((k - a) / (b - a)), rise = over(p(0.08, 0.66)), fold = p(0.10, 0.60), boots = p(0.30, 0.66), out = over((k - 0.48) / 0.34), pop = over((k - 0.70) / 0.30), go = min(1, speed / 9) * p(0.8, 1), was = Math.floor(phase * 2);
      phase += dt * (speed > 0.5 ? 0.55 + 0.35 * go : 0); const s = sin(phase * 2 * PI) * go, flying = up > 0.5 && k > 0.8 ? 1 : 0; squash *= exp(-5 * dt); air0 += (flying - air0) * ease(12, dt); const sq = squash * cos(squash * 9) * 0.16;
      root.scale.set(mix(1, BOT_SIZE, rise) * (1 + sq * 0.4), mix(1, BOT_SIZE, rise) * (1 - sq), mix(1, BOT_SIZE, rise) * (1 + sq * 0.4)); yaw += (face - yaw) * ease(5, dt); root.rotation.set(0, yaw, 0); root.position.x = 0.24 * s * p(0.8, 1);
      const bob = still ? 0.05 * abs(sin(t * 5.2)) + (party ? 0.22 * abs(sin(t * 7)) : 0) : 0.10 * abs(s), O = mix(LOW, HIP, rise); torso.position.set(0, O + (bob - 0.16 * p(0, 0.1) * (1 - p(0.1, 0.3))) * (k < 1 ? k : 1), BACK);
      torso.rotation.set((0.10 * go - 0.16 * air0) * p(0.7, 1), -0.16 * s, (-lean * 1.4 - 0.10 * s + (still ? (party ? 0.10 : 0.03) * sin(t * (party ? 7 : 2.1)) : 0)) * p(0.6, 1), 'YXZ');
      cab.position.set(0, -LOW, -BACK); nose.position.set(0, -LOW, -BACK + 0.95 * p(0.34, 0.74)); hips.scale.setScalar(max(0.01, boots));
      head.position.set(0, mix(0.9, 1.77, pop), -0.34); head.scale.setScalar(max(0.01, pop)); head.rotation.set(-0.10 * go + 0.05 * sin(t * 2.3) + 0.12 * air0, clamp(look - steer * 1.2, -1, 1), 0.07 * sin(t * 1.7) + 0.10 * s);
      arms.forEach((a) => { // they swing as it skates, fly up when it leaps, and wave when it's happy
        const w = a.s * s; let x = 0.75 * w, z = 0.30 + 0.12 * go, b = 0.75 + 0.35 * w; if (air0 > 0.5) { x = -0.2; z = 2.35 + 0.18 * sin(t * 17 + a.s); b = 0.25; } else if (five === a.s) { x = 0.55; z = 1.75 + 0.10 * sin(t * 9); b = 0.35; } else if (party) { x = 0.2; z = a.s > 0 ? 2.45 + 0.35 * sin(t * 9) : 1.5 + 0.35 * sin(t * 7); b = a.s > 0 ? 0.35 + 0.3 * sin(t * 9) : 0.9; } else if (still) { x = 0.08 * sin(t * 2.1); z = 0.28 + 0.05 * sin(t * 2.1 + a.s); b = 0.45; }
        const e = ease(11, dt); a.x += (x - a.x) * e; a.z += (z - a.z) * e; a.b += (b - a.b) * e; a.g.position.set(a.s * mix(0.5, 1.42, out), mix(0.9, 1.47, out), mix(0, -0.25, out)); a.g.scale.setScalar(max(0.01, out)); a.g.rotation.set(a.x, 0, a.s * a.z * p(0.5, 0.95)); a.fore.rotation.set(a.b, 0, 0); });
      legs.forEach((l) => {
        const push = max(0, -l.s * s), hold = max(0, l.s * s), split = air0 * l.s; let x = -0.42 * push + 0.16 * hold, z = 0.26 * push; if (air0 > 0.01) { x = mix(x, 0.75 * split, air0); z = mix(z, 0.10, air0); } if (still && party) { x = 0; z = 0.10 * max(0, l.s * sin(t * 7)); } const e = ease(flying ? 10 : 16, dt), on = p(0.7, 1); l.x += (x - l.x) * e; l.z += (z - l.z) * e;
        l.g.position.set(l.s * SIDE, O, BACK); l.g.rotation.set(l.x * on, -l.s * 0.30 * push * on, l.s * l.z * on);
        l.tray.position.set(-l.s * mix(SIDE, 0.6, fold), mix(-LOW, 0.1, fold), mix(-BACK, -1.05, fold)); l.tray.rotation.x = PI / 2 * fold; l.tray.scale.z = mix(1, 0.77, fold);
        l.boot.position.set(0, -HIP, -0.05); l.boot.scale.setScalar(max(0.01, boots)); if (boots < 1) l.boot.position.y = mix(-O + 0.5, -HIP, boots);
        l.wheels.forEach((w) => { const f = p(0.12, 0.60); w.m.position.set(mix(w.from[0] - l.s * SIDE, 0, f), mix(w.from[1] - O, 0.52 - HIP, f) + 0.5 * sin(f * PI), mix(w.from[2] - BACK, w.z - 0.05, f)); w.m.rotation.x = roll; });
      });
      const f = p(0.20, 0.62); key.position.set(0, mix(KEY_AT[1] - LOW, 0.70, f) + 0.6 * sin(f * PI), mix(KEY_AT[2] - BACK, 0.52, f)); key.rotation.z = spin; key.scale.setScalar(mix(KEY_SIZE, 1.15, f));
      const h = p(0.18, 0.78); seat[0] = mix(TRAY_SPOT[0], -1.42, h); seat[1] = mix(TRAY_SPOT[1] - LOW, 1.84, h) + 1.3 * sin(h * PI); seat[2] = mix(TRAY_SPOT[2] - BACK, -0.25, h); // up onto its shoulder
      return go > 0.2 && !flying && Math.floor(phase * 2) !== was;
    },
  };
}
