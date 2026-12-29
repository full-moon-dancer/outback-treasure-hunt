// Now and then the two of them ride a little long-necked dinosaur instead of the ute. It sits inside the ute's group,
// so it steers, hops and dives into the chest in just the same way.
import * as THREE from 'three';
import { clay } from './clay.js';
import { makeCoat, coated } from './coat.js';
import { carOf } from './cars.js';

const { sin, cos, max, min, abs, exp, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), ease = (r, dt) => 1 - exp(-r * dt), mix = (a, b, t) => a + (b - a) * t;
export const SIZE = 0.55, SEATS = { mate: [0, 2.76, 0.86], driver: [0, 2.66, -0.22] }; // the collector stands behind, the driver holds the reins
const HIPS = [[-1.0, -0.9], [1.0, -0.9], [-1.0, 2.0], [1.0, 2.0]], BEAT = [0, 0.5, 0.55, 0.05]; // opposite legs move together

export function makeRide(kit) {
  const root = new THREE.Group(), dino = new THREE.Group(), body = new THREE.Group(), deck = new THREE.Group(), bend = [V(), V(), V(), V()];
  const { coat: painted } = carOf('dino'), coat = makeCoat({ front: 3.4, back: 3.2, low: 1.2, high: 1.6 }), SKIN = { lump: 0.5, freq: 0.2 }, FINE = { lump: 0.4, freq: 0.6 };
  const dab = (name, o, to, at = [0, 0, 0]) => { const m = new THREE.Mesh(coated(kit.get(name), painted), coat.mat(o, at.map((v) => v * SIZE), SIZE)); m.frustumCulled = false; to.add(m); return m; }, add = (name, mat, to) => { const m = new THREE.Mesh(kit.get(name), mat); m.frustumCulled = false; to.add(m); return m; };
  root.add(dino, deck); dino.scale.setScalar(SIZE); dino.add(body); dab('rideBody', SKIN, body); dab('dinoNeck', { ...SKIN, neck: bend }, body, [0, 2, -3]);
  const head = new THREE.Group(); head.rotation.order = 'YXZ'; body.add(head); dab('dinoHead', FINE, head, [0, 8.3, -4.9]); const jaw = add('dinoJaw', clay({ ...FINE, round: true }), head); jaw.position.y = -0.08;
  const legs = HIPS.map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 3.0, z); dab('rideLeg', SKIN, g, [x, 3, z]); dino.add(g); return g; });
  const saddle = add('saddle', clay({ lump: 0.4, freq: 0.5, round: true }), deck), at = V(0, 8.3, -4.9); let phase = 0, open = 0, turn = 0; root.visible = false;
  return {
    root, deck, head, coat, hide(M) { const a = M.rideBody, b = M.saddle, n = a.pos.length / 3; return { pos: new Float32Array([...a.pos.map((v) => v * SIZE), ...b.pos]), idx: new Uint32Array([...a.idx, ...[...b.idx].map((i) => i + n)]) }; }, // its back and its saddle, to put presents on
   
    colour(c) { saddle.geometry = kit.get('saddle', { blanket: c }); }, // the blanket is the colour of your ute
    // steer: which way it's turning. look: where a friend is, if there's one about. dive: 0 to 1, into the treasure chest. low: neck down, clear of the title. Returns true when feet land
    step(dt, t, { speed, steer, up, brace, shock, party, look, dive = 0, low = false }) {
      const run = brace ? 0 : min(1, speed / 9), rate = speed > 0.4 && !brace ? 0.9 + run * 1.75 : 0, was = Math.floor(phase * 2); phase += rate * dt; const swing = 0.12 + 0.46 * run, air = up > 0.4 && !brace;
      legs.forEach((g, i) => { const a = (phase + BEAT[i]) * 2 * PI, to = brace ? (i < 2 ? 0.10 : -0.10) + 0.03 * sin(t * 2.3 + (i % 2) * PI) : air ? (i < 2 ? mix(0.75, 1.5, dive) : -0.75) : rate ? sin(a) * swing : 0; g.rotation.x += (to - g.rotation.x) * ease(air ? 9 : 30, dt); g.position.y = 3.0 + (air || !rate ? 0 : max(0, cos(a)) * 0.42 * run); });
      const bounce = rate ? abs(sin(phase * 2 * PI + 0.6)) : 0, y = bounce * 0.34 * run + 0.05 * sin(t * 2.1); body.position.y = y; body.rotation.set(rate ? 0.035 * run * sin(phase * 4 * PI) : 0, 0, 0.03 * run * sin(phase * 2 * PI)); deck.position.y = y * SIZE; deck.rotation.set(body.rotation.x * 0.8, 0, body.rotation.z * 0.8);
      // the head leans into the turn, nods along, and has a look round now and then
      const idle = 0.55 * sin(t * 0.7) * max(0, sin(t * 0.23)), yaw = look !== null ? look : -steer * 1.5 + idle; turn += (yaw - turn) * ease(4, dt);
      at.x += (-sin(turn) * 2.6 - at.x) * ease(5, dt); at.y += ((shock ? 9.0 : (low ? 6.6 : 8.3) + 0.35 * sin(phase * 4 * PI) * run + 0.15 * sin(t * 1.4)) - at.y) * ease(8, dt); at.z = mix(low ? -5.3 : -4.9, -4.2, abs(sin(turn))); if (dive) { at.x *= 1 - dive; at.y = mix(at.y, 3.7, dive); at.z = mix(at.z, -7.2, dive); turn *= 1 - dive; } // into the chest nose first, neck stretched out
      head.position.copy(at); const rx = shock ? 0.35 : -0.12 + 0.10 * sin(phase * 4 * PI + 1) * run; head.rotation.set(rx, turn * 0.9, 0.06 * sin(t * 1.9)); open += ((shock || party ? 0.55 + 0.2 * sin(t * 14) : 0.10 + 0.05 * sin(t * 2.4)) - open) * ease(14, dt); jaw.rotation.x = -open;
      bend[0].set(0, 3.55, 0.1); bend[3].copy(at); bend[2].set(at.x + sin(turn) * 1.9, at.y + 0.7 * (1 - dive), at.z + cos(turn) * 2.2); bend[1].set(at.x * 0.12, mix(low ? 5.9 : 6.6, 3.7, dive), -2.7);
      return rate && !air && Math.floor(phase * 2) !== was;
    },
  };
}
