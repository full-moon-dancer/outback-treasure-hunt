// The presents from the coin jar: things that decorate the ute.
import * as THREE from 'three';
import { clay } from './clay.js';
import { TOYS } from './people.js';

const { sin, exp, max, min, PI } = Math;
export function makeToys(kit, front, back) { // front and back: the two halves of the ute, because of the shark
  const mat = clay({ lump: 0.4, freq: 0.7, round: true }), all = {}, mesh = (name, to, at = [0, 0, 0]) => { const m = new THREE.Mesh(kit.get(name), mat); m.position.set(...at); m.frustumCulled = false; to.add(m); return m; };
  const make = (id, half, at = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...at); g.visible = false; half.add(g); all[id] = { g, at, t: 9 }; return g; };
  mesh('toySurf', make('surf', front)); mesh('toyDuck', make('duck', front)); mesh('toyTeddy', make('teddy', front)); mesh('toyHorns', make('horns', front)); mesh('toyPuss', make('cat', front)); mesh('toySunnies', make('sunnies', front)); mesh('toyGarland', make('flowers', back));
  const dog = make('dog', back, [0.5, 1.07, 1.72]), dogBody = mesh('pup', dog), dogHead = mesh('pupHead', dog, [0, 0.78, -0.06]), dogTail = mesh('pupTail', dog, [0, 0.2, 0.33]); dog.rotation.y = -0.25;
  const flag = make('flag', back, [-1.0, 2.44, 0.14]); mesh('toyFlag', flag); const bunch = make('balloons', back, [-1.08, 1.5, 2.5]); mesh('balloons', bunch);
  const pin = make('pinwheel', back, [0.96, 2.44, 0.14]); mesh('pinStick', pin); const wheel = mesh('pinWheel', pin, [0, 0.9, 0.07]);
  const rockets = make('rockets', back); mesh('toyRockets', rockets); const flames = [-1.36, 1.36].map((x) => mesh('flame', rockets, [x, 1.18, 2.1]));
  return {
    show(list) { for (const { id } of TOYS) all[id].g.visible = list.includes(id); },
    pop(id) { const a = all[id]; a.g.visible = true; a.t = 0; }, // springs into place
    step(dt, t, speed, turn, look) { // look: which way the coin is
      const go = min(1, speed / 9), k = 0.2 + 0.8 * go; for (const { id } of TOYS) { const a = all[id]; if (a.t > 1.2) continue; a.t += dt; const s = a.t > 1.2 ? 1 : max(0.01, 1 - exp(-a.t * 6) * Math.cos(a.t * 15) * 1.0); a.g.scale.setScalar(s); a.g.position.set(a.at[0], a.at[1] + (a.at[1] ? 0 : (1 - s) * 1.5), a.at[2]); } // the ones sculpted in place grow from about the middle of the ute
      if (dog.visible) { dogHead.rotation.set(0.10 * sin(t * 2.3), look * 0.8, 0.10 * sin(t * 1.3)); dogTail.rotation.z = 0.7 * sin(t * 13); dogBody.rotation.z = -turn * 0.25; dog.position.y = all.dog.at[1] + 0.03 * Math.abs(sin(t * 9)) * go; }
      if (flag.visible) flag.rotation.set(0.10 * k + 0.05 * sin(t * 7), 0.35 * sin(t * 6) * k, 0.07 * sin(t * 5) - turn * 0.4);
      if (bunch.visible) bunch.rotation.set(0.32 * k + 0.08 * sin(t * 2.7), 0, 0.12 * sin(t * 2.1) - turn * 0.6 + 0.12);
      if (pin.visible) wheel.rotation.z -= dt * (1.2 + speed * 1.1);
      if (rockets.visible) flames.forEach((f, i) => { f.scale.set(1, 1, 0.45 + 0.75 * go + 0.18 * sin(t * 31 + i * 2)); f.rotation.z = Math.floor(t * 12 + i) * 1.3 % (PI * 2); });
    },
  };
}
