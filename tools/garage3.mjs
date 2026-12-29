// The very big and the very wet end of the garage. All our own shapes, with no badges. They face -Z, with the driver on the right. Where the people go is in src/cars.js, and what moves is in src/garage.js.
import { egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, squash } from './sdf.mjs';

const { min, max, abs, hypot, PI } = Math;
export const GARAGE3_CLAY = { jetWhite: '#fbf8f2', jetGreen: '#1f8a5b', jetGold: '#ffc528', jetGrey: '#cfd9e0', jetWindow: '#33506c', jetFan: '#e9eef2', jetInk: '#3a4350' };

export function garage3({ part, mir, plump, loft }) {
  // a wing: a shape seen from above, [x, z], rolled out flat. y: how high it is at its root. up: how much it rises for every metre outwards. thick: half its thickness at the root and at the tip
  const foil = (pts, [t0, t1], y, up, r = 0.07) => {
    const n = pts.length, xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), x0 = min(...xs), x1 = max(...xs), flat = (x, z) => { let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const ex = pts[j][0] - pts[i][0], ez = pts[j][1] - pts[i][1], wx = x - pts[i][0], wz = z - pts[i][1], t = min(1, max(0, (wx * ex + wz * ez) / (ex * ex + ez * ez))); d = min(d, hypot(wx - ex * t, wz - ez * t)); const a = z >= pts[i][1], b = z < pts[j][1], c = ex * wz > ez * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } return d * s; };
    return { b: [x0, y - t0 + min(0, up * x1), min(...zs), x1, y + t0 + max(0, up * x1), max(...zs)], f: (x, q, z) => { const k = min(1, max(0, (x - x0) / (x1 - x0))), th = t0 + (t1 - t0) * k, e = min(r, th * 0.9), a = flat(x, z) + e, h = abs(q - y - up * (x - x0)) - th + e; return (hypot(max(a, 0), max(h, 0)) + min(max(a, h), 0) - e) * 0.96; } };
  };

  // ---------- a jumbo jet: two decks, four engines, and golden wattle on its tail ----------
  // It is made about as big as a bus is long, twice over, and shown much bigger than that (see k in src/cars.js), or it would be all fine detail that nobody could see
  const tube = () => squash(path([[0, 1.36, -7.02], [0, 1.54, -6.42], [0, 1.68, -5.60], [0, 1.75, -4.30], [0, 1.75, 2.10], [0, 2.06, 4.80], [0, 2.46, 7.05]], [0.46, 0.86, 1.18, 1.35, 1.35, 0.94, 0.32], 0.34), 1.17), HATCH = [-0.24, -3.55];
  const rows = (y, z0, z1, step, h, w, skip) => ({ b: [-1.4, y - h, z0 - w, 1.4, y + h, z1 + w], f: (a, b, c) => { let i = Math.round((c - z0) / step); i = min(Math.round((z1 - z0) / step), max(0, i)); if (skip.includes(i)) return 0.3; const u = hypot((b - y) / h, (c - z0 - i * step) / w); return (u - 1) * min(h, w) * 0.9; } });
  const tailPlane = foil([[0.10, 5.15], [2.95, 6.85], [2.95, 7.55], [0.10, 6.95]], [0.13, 0.07], 2.62, 0.10), fin = loft([[4.30, 2.70], [6.55, 5.12], [7.55, 5.12], [7.20, 2.60]], 0.165, 0.12, 0.018, 2.7);
  const flip = (s) => ({ b: [-s.b[3], s.b[1], s.b[2], -s.b[0], s.b[4], s.b[5]], f: (x, y, z) => s.f(-x, y, z) });
  const plane = () => {
    const body = tube(), [hx, hz] = HATCH, holes = [only(plump(body, -0.17), box([0, 1.98, -5.60], [1.2, 0.70, 0.92], 0.10)), ...mir(0.37).map((x) => turn(box([x, 2.20, -6.75], [0.285, 0.265, 0.80], 0.11), 1, x * -0.35, [x, 2.20, -6.3])), ...mir(1.0).map((x) => box([x, 2.22, -5.42], [0.6, 0.235, 0.34], 0.11)), drum(1, [hx, 2.76, hz], 0.45, 0.54, 0.04)];
    const shell = carve(body, 0.05, ...holes), skinned = (d) => carve(plump(body, d), 0.02, ...holes), doors = (s) => join(...[[-4.42, 1.40], [0.62, 1.40], [4.04, 1.66]].map(([z, y]) => box([s * 1.0, y, z], [0.6, 0.40, 0.20], 0.10)));
    const sprig = (s) => [[6.02, 3.62, 0.21], [6.42, 3.94, 0.23], [6.62, 4.36, 0.20], [6.92, 4.70, 0.16], [6.86, 3.62, 0.19], [6.98, 4.10, 0.17], [6.40, 4.52, 0.13], [6.02, 4.02, 0.13]].map(([z, y, r]) => egg([s * 0.15, y, z], [0.10, r, r]));
    return [
      part('jetWhite', lumpy(shell, 0.018, 1.5), 0.066, 0.012, { care: 4 }), part('jetGreen', lumpy(only(skinned(0.026), box([0, 0.42, -0.6], [2, 0.56, 9], 0.02)), 0.018, 1.5), 0.058, 0.010, { care: 3 }), part('jetGold', lumpy(only(skinned(0.046), box([0, 1.02, -0.6], [2, 0.062, 9], 0.04)), 0.018, 1.5), 0.040, 0.008, { care: 3 }),
      part('jetGold', lumpy(only(plump(body, 0.036), box([0, 1.52, -8.20], [2, 2, 1.0], 0.05)), 0.018, 1.5), 0.046, 0.009, { care: 3 }), // the tip of its nose
      part('jetWindow', lumpy(only(plump(body, 0.024), join(rows(1.60, -4.02, 3.62, 0.382, 0.125, 0.096, [11, 12, 13]), rows(2.30, -4.40, 3.24, 0.382, 0.115, 0.090, [2]))), 0.003, 5), 0.034, 0.006, { care: 3 }),
      part('jetGrey', lumpy(only(plump(body, 0.030), join(doors(-1), doors(1))), 0.005, 4), 0.040, 0.007, { care: 3 }), part('jetWindow', lumpy(only(plump(body, 0.046), join(...mir(1).flatMap((s) => [[-4.42, 1.54], [0.62, 1.54], [4.04, 1.80]].map(([z, y]) => egg([s * 1.0, y, z], [0.6, 0.090, 0.075]))))), 0.003, 5), 0.030, 0.005, { care: 3 }),
      part('jetGreen', lumpy(blend(0.05, fin, box([0, 2.80, 5.62], [0.17, 0.20, 1.30], 0.14)), 0.014, 2), 0.056, 0.010), part('jetGold', lumpy(join(...sprig(-1), ...sprig(1)), 0.034, 9), 0.040, 0.008), part('wattleLeaf', lumpy(join(...mir(0.15).flatMap((x) => [turn(egg([x, 3.42, 6.42], [0.055, 0.085, 0.34]), 0, 0.5, [x, 3.42, 6.42]), turn(egg([x, 4.88, 6.62], [0.055, 0.075, 0.26]), 0, 0.9, [x, 4.88, 6.62])])), 0.006, 5), 0.034, 0.006),
      part('jetWhite', lumpy(join(tailPlane, flip(tailPlane)), 0.010, 2), 0.054, 0.010), part('jetGreen', lumpy(join(...mir(2.86).map((x) => box([x, 2.90, 7.16], [0.10, 0.085, 0.36], 0.08))), 0.006, 3), 0.040, 0.008),
      part('jetGreen', lumpy(carve(drum(1, [hx, 2.86, hz], 0.515, 0.24, 0.05), 0.04, drum(1, [hx, 2.86, hz], 0.425, 0.5, 0.02)), 0.008, 3), 0.038, 0.008), part('jetInk', join(drum(1, [hx, 2.22, hz], 0.47, 0.035, 0.02), box([0, 1.29, -5.45], [0.74, 0.04, 0.66], 0.03), box([0, 1.86, -6.12], [0.62, 0.10, 0.14], 0.07), turn(ring(2, [0.38, 1.98, -5.90], 0.17, 0.032), 0, -0.45, [0.38, 1.98, -5.90])), 0.044, 0.009),
      part('seat', join(...mir(0.38).map((x) => join(box([x, 1.72, -5.08], [0.26, 0.34, 0.08], 0.07), box([x, 1.44, -5.38], [0.26, 0.09, 0.26], 0.07)))), 0.05, 0.012), part('red', lumpy(join(egg([0, 3.10, 2.70], [0.10, 0.10, 0.12]), egg([0, 0.40, 0.60], [0.10, 0.09, 0.12]), egg([0, 5.12, 7.10], [0.075, 0.08, 0.13])), 0.004, 5), 0.030, 0.006), part('jetGrey', lumpy(join(limb([0, 2.46, 7.18], [0, 2.50, 7.44], 0.20, 0.15), box([0, 3.16, -1.4], [0.035, 0.16, 0.12], 0.03), box([0, 3.16, 1.9], [0.035, 0.14, 0.10], 0.03)), 0.006, 4), 0.036, 0.007),
    ];
  };
  // One wing, the right one (the left is the same one, the other way round). It hinges where it meets the body, because it has to fold up to fit in the treasure chest
  const WING = foil([[-0.35, -2.10], [0.10, -1.98], [6.85, 2.30], [6.85, 3.22], [2.10, 1.62], [-0.35, 1.62]], [0.205, 0.085], 0, 0.085), PODS = [[1.95, -0.50, -1.70, 0.53], [4.15, -0.24, -0.22, 0.46]]; // the engines: x, y and z of the fan, and how fat
  const wing = () => {
    const pods = PODS.map(([x, y, z, r]) => ({ x, y, z, r, cowl: carve(blend(0.10, limb([x, y, z + 0.16], [x, y, z + 0.86], r, r * 0.88), limb([x, y, z + 0.86], [x, y, z + 1.42], r * 0.88, r * 0.62)), 0.03, box([x, y, z - 1.0], [2, 2, 1.0], 0.02), drum(2, [x, y, z], r * 0.80, 0.24, 0.05), box([x, y, z + 2.44], [2, 2, 0.8], 0.02), drum(2, [x, y, z + 1.6], r * 0.52, 0.30, 0.04)) }));
    return [
      part('jetWhite', lumpy(WING, 0.012, 1.8), 0.060, 0.011), part('jetWhite', lumpy(join(...pods.map((p) => blend(0.05, box([p.x, p.y + p.r + 0.02, p.z + 0.92], [0.085, 0.20, 0.62], 0.07), box([p.x, p.y + p.r * 0.86, p.z + 0.9], [0.13, 0.08, 0.40], 0.07)))), 0.006, 3), 0.044, 0.009),
      part('jetGreen', lumpy(join(...pods.map((p) => p.cowl)), 0.010, 2.4), 0.046, 0.009), part('jetGold', lumpy(join(...pods.map((p) => ring(2, [p.x, p.y, p.z + 0.03], p.r * 0.90, p.r * 0.125))), 0.006, 3), 0.038, 0.007), part('jetInk', join(...pods.flatMap((p) => [drum(2, [p.x, p.y, p.z + 0.22], p.r * 0.80, 0.03, 0.02), limb([p.x, p.y, p.z + 1.36], [p.x, p.y, p.z + 1.76], p.r * 0.36, p.r * 0.12)])), 0.042, 0.009),
      part('jetGreen', lumpy(move(loft([[2.36, 0.56], [2.98, 1.34], [3.36, 1.34], [3.26, 0.56]], 0.075, 0.06), [6.86, 0, 0]), 0.006, 3), 0.040, 0.008), // the tip turns up
      part('jetWhite', lumpy(only(plump(WING, 0.026), join(...[[[0.30, 1.02], [2.06, 1.04], [2.06, 1.44], [0.30, 1.44]], [[2.40, 1.16], [5.90, 2.38], [5.90, 2.70], [2.40, 1.54]]].map((p) => foil(p, [0.6, 0.6], p[0][0] * 0.085, 0.085)))), 0.012, 1.8), 0.044, 0.008), // the flaps: two strips pressed on along the back edge
    ];
  };
  const fan = () => { const r = 0.42, blade = (i) => turn(turn(box([0, r * 0.54, 0], [0.080, r * 0.44, 0.022], 0.020), 1, 0.55, [0, 0, 0]), 2, i / 9 * 2 * PI, [0, 0, 0]); return [part('jetFan', join(...Array.from({ length: 9 }, (_, i) => blade(i))), 0.030, 0.006), part('jetGold', lumpy(egg([0, 0, -0.03], [0.125, 0.125, 0.15]), 0.004, 6), 0.030, 0.006), part('jetInk', egg([0.055, 0.045, -0.125], [0.042, 0.042, 0.045]), 0.022, 0.005)]; };
  const legsDown = () => { const pair = (x, z, r) => [limb([x, r, z], [x, 0.62, z + 0.03], 0.060), ...mir(0.12).map((d) => drum(0, [x + d, r, z], r, 0.075, 0.05))], all = [...pair(0, -5.72, 0.20), ...mir(0.58).flatMap((x) => [...pair(x, 0.30, 0.215), ...pair(x, 0.80, 0.215)])]; return [part('jetGrey', join(...all.filter((_, i) => i % 3 === 0)), 0.040, 0.009), part('tyre', lumpy(join(...all.filter((_, i) => i % 3)), 0.006, 4), 0.036, 0.007), part('hub', join(...[[0, -5.72, 0.20], ...mir(0.58).flatMap((x) => [[x, 0.30, 0.215], [x, 0.80, 0.215]])].map(([x, z, r]) => drum(0, [x, r, z], r * 0.45, 0.205, 0.03))), 0.034, 0.008)]; };

  const ROOT = [0.92, 1.16, 0]; // where the right wing is fixed on. The same as in src/garage.js
  const spread = () => { const w = move(WING, ROOT); return [w, flip(w), ...mir(1).flatMap((s) => PODS.map(([x, y, z, r]) => limb([s * (ROOT[0] + x), ROOT[1] + y, z + 0.2], [s * (ROOT[0] + x), ROOT[1] + y, z + 1.3], r, r * 0.7)))]; };
  return { sculptures: { plane }, pieces: { plane: [['Wing', wing], ['Fan', fan], ['Gear', legsDown]] }, plain: {}, moving: { plane: spread() }, rooms: { plane: [-3.4, -0.2, -8, 3.4, 5.6, 8] } };
}
