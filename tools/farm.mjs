// The sheep farm: green hills, wind turbines, a shearing shed and an awful lot of sheep. Same measurements as models.mjs: one unit is a metre, and the ute is five long.
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, noise } from './sdf.mjs';

export const FARM_CLAY = { // extra clay colours
  fleece: '#fbf3e2', fleeceShade: '#e9dcc4', face: '#4b3b47', faceLight: '#6a5563', hoof: '#33283a', white2: '#f7f5f0', steel2: '#cfd8e2', tin: '#c9523a', tinPale: '#dc6f50', timber: '#b98250', timberDark: '#8c5a35', rail: '#cfa878', railDark: '#a67c50', straw: '#eac25a', strawDark: '#cf9e3c',
  pine: '#2f7d4d', pinePale: '#4fa35f', down: '#7dbb45', downPale: '#a5d160', downGold: '#dccb5a', downDark: '#5da041', creamWall: '#f4e6c8', hero2: '#4b79b8', tray2: '#f2efe6',
};
const { cos, sin, hypot, min, max, abs, PI, sqrt } = Math;

export function farm({ part, mir, c3, patches }) {
  const mixed = (a, b, f) => (x, y, z) => { const t = min(1, max(0, f(x, y, z))), p = c3(a), q = c3(b); return p.map((v, i) => v + (q[i] - v) * t); };
  const curls = (c, r, n, k) => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, q = sqrt(1 - y * y), a = i * 2.39996; return ball([c[0] + cos(a) * q * r[0], c[1] + y * r[1], c[2] + sin(a) * q * r[2]], k * (1 + 0.10 * sin(i * 2.7))); }); // little balls of wool, pressed on all over
  const wool = mixed('fleece', 'fleeceShade', (x, y, z) => 0.25 + 0.9 * noise(x * 1.5, y * 1.5, z * 1.5));

  // ---------- sheep ---------- they look along -Z
  const legs = (h, r, w, l) => mir(w).flatMap((x) => [-l, l].map((z) => limb([x, h, z], [x, 0.08, z], r, r * 1.12)));
  const face = (y, z, k, tip) => blend(0.05, egg([0, y, z], [0.20 * k, 0.235 * k, 0.22 * k]), egg([0, y - 0.13 * k, z - (0.17 + tip) * k], [0.15 * k, 0.145 * k, 0.17 * k]));
  const ears = (y, z, k) => mir(1).map((s) => turn(egg([s * 0.33 * k, y + 0.05 * k, z + 0.04 * k], [0.19 * k, 0.085 * k, 0.11 * k]), 2, s * -0.25, [s * 0.2 * k, y, z]));
  const lookers = (y, z, k) => [part('petalWhite', join(...mir(0.115 * k).map((x) => egg([x, y + 0.055 * k, z - 0.185 * k], [0.075 * k, 0.085 * k, 0.05 * k]))), 0.035, 0.010, { floats: true }), part('ink', join(...mir(0.11 * k).map((x) => ball([x, y + 0.055 * k, z - 0.228 * k], 0.042 * k))), 0.025, 0.007, { floats: true })];
  const body = (y) => blend(0.06, egg([0, y, 0.05], [0.46, 0.42, 0.72]), ...curls([0, y + 0.01, 0.05], [0.42, 0.37, 0.70], 30, 0.185), ball([0, y + 0.06, 0.86], 0.15));
  const sheep = () => [part(wool, lumpy(join(body(0.95), blend(0.05, ball([0, 1.52, -0.76], 0.17), ball([0.13, 1.47, -0.70], 0.14), ball([-0.13, 1.47, -0.70], 0.14))), 0.012, 3), 0.075, 0.022, { care: 2.6 }),
    part('face', lumpy(join(face(1.28, -0.86, 1.05, 0), ...ears(1.30, -0.84, 1.05), limb([0, 1.15, -0.72], [0, 1.02, -0.5], 0.2, 0.24), ...legs(0.7, 0.095, 0.25, 0.40)), 0.008, 3), 0.055, 0.018, { care: 2.2 }), ...lookers(1.28, -0.86, 1.05)];
  const graze = () => [part(wool, lumpy(join(body(0.95), blend(0.05, ball([0, 0.78, -0.98], 0.17), ball([0.12, 0.72, -0.94], 0.13), ball([-0.12, 0.72, -0.94], 0.13))), 0.012, 3), 0.075, 0.022, { care: 2.6 }),
    part('face', lumpy(join(move(turn(join(face(0, 0, 1.05, 0), ...ears(0.02, 0.02, 1.05)), 0, -0.75), [0, 0.46, -1.10]), limb([0, 0.62, -0.98], [0, 0.92, -0.62], 0.19, 0.25), ...legs(0.7, 0.095, 0.25, 0.40)), 0.008, 3), 0.055, 0.018, { care: 2.2 })];
  const doze = () => [part(wool, lumpy(only(join(body(0.44), blend(0.05, ball([0, 1.02, -0.76], 0.17), ball([0.13, 0.97, -0.70], 0.14), ball([-0.13, 0.97, -0.70], 0.14))), box([0, 1, 0], [2, 1.0, 2], 0.01)), 0.012, 3), 0.075, 0.022, { care: 2.6 }),
    part('face', lumpy(join(face(0.78, -0.86, 1.05, 0), ...ears(0.80, -0.84, 1.05), ...mir(0.2).map((x) => limb([x, 0.10, -0.62], [x * 1.1, 0.09, -0.95], 0.10, 0.10))), 0.008, 3), 0.055, 0.018, { care: 2.2 }),
    part('ink', join(...mir(0.11).map((x) => path([-1, 0, 1].map((k) => [x + k * 0.065, 0.83 - 0.035 * (1 - k * k), -1.085 + 0.012 * k * k]), 0.02, 0.01))), 0.02, 0.006, { floats: true })];

  // ---------- a sheep as big as a hill ---------- it stands right across the road, with its head out over the left-hand side. You drive under its tummy
  const BIG = [0, 12.4, 0], bigBody = () => [
    part(mixed('fleece', 'fleeceShade', (x, y, z) => 0.2 + 1.1 * noise(x * 0.35, y * 0.35, z * 0.35) + (y < 9 ? 0.25 : 0)), lumpy(blend(0.5, egg(BIG, [9.2, 4.1, 4.9]), ...curls(BIG, [8.9, 3.9, 4.7], 74, 1.62), limb([-7.6, 13.2, 0], [-9.6, 14.2, 0], 3.0, 2.5)), 0.10, 0.6), 0.36, 0.055, { care: 3, reach: 5, far: 22 }),
    part('face', lumpy(join(...mir(6.9).flatMap((x) => mir(2.35).map((z) => limb([x, 9.4, z], [x, 1.2, z * 1.06], 1.12, 1.02)))), 0.07, 0.5), 0.26, 0.050, { care: 3, reach: 4, far: 22 }),
    part('hoof', lumpy(join(...mir(6.9).flatMap((x) => mir(2.5).map((z) => blend(0.2, ...mir(0.42).map((d) => egg([x + d, 0.55, z], [0.82, 0.92, 1.2])))))), 0.05, 0.8), 0.22, 0.045, { care: 3, reach: 3, far: 22 })];
  // its head, looking along +Z, towards you. The neck is behind it
  const bigHead = () => [
    part(mixed('face', 'faceLight', (x, y, z) => 0.15 + 0.9 * noise(x * 0.5, y * 0.5, z * 0.5) + (z > 2.2 ? 0.3 : 0)), lumpy(blend(0.6, egg([0, 0, 0], [2.15, 2.5, 2.2]), egg([0, -1.15, 1.75], [1.65, 1.45, 1.75])), 0.06, 0.6), 0.20, 0.030, { care: 3, reach: 3, floats: true }),
    part('face', lumpy(join(...mir(1).map((s) => turn(egg([s * 3.35, 0.45, -0.2], [1.75, 0.55, 0.95]), 2, s * -0.38, [s * 1.9, 0.4, 0]))), 0.05, 0.7), 0.20, 0.034, { care: 3, floats: true }), part('petal', join(...mir(1).map((s) => turn(egg([s * 3.45, 0.45, 0.42], [1.25, 0.30, 0.50]), 2, s * -0.38, [s * 1.9, 0.4, 0]))), 0.16, 0.030, { floats: true }),
    part(wool, lumpy(blend(0.35, ...[[0, 2.75, -0.2, 1.35], [1.25, 2.35, -0.3, 1.05], [-1.25, 2.35, -0.3, 1.05], [0, 2.15, 0.9, 0.95], [0.9, 2.9, -1.0, 1.05], [-0.9, 2.9, -1.0, 1.05]].map(([x, y, z, r]) => ball([x, y, z], r))), 0.06, 0.9), 0.20, 0.036, { care: 2.8, floats: true }),
    part('hoof', join(...mir(0.48).map((x) => egg([x, -0.72, 3.30], [0.26, 0.18, 0.16])), path([-1, -0.6, 0, 0.6, 1].map((k) => [k * 0.95, -1.72 + 0.30 * k * k, 3.22 - 0.28 * k * k]), 0.13, 0.05)), 0.10, 0.018, { floats: true })];
  const bigEyes = () => [part('petalWhite', join(...mir(0.95).map((x) => egg([x, 0.62, 1.78], [0.62, 0.72, 0.42]))), 0.11, 0.018, { floats: true }), part('ink', join(...mir(0.88).map((x) => egg([x, 0.55, 2.10], [0.32, 0.40, 0.22]))), 0.08, 0.014, { floats: true }), part('petalWhite', join(...mir(0.88).map((x) => ball([x + 0.12, 0.75, 2.27], 0.10))), 0.05, 0.010, { floats: true })];
  const bigLids = () => [part('face', join(...mir(0.95).map((x) => egg([x, 0.62, 1.76], [0.67, 0.76, 0.46]))), 0.12, 0.020, { floats: true }), part('ink', join(...mir(0.95).map((x) => path([-1, -0.5, 0, 0.5, 1].map((k) => [x + k * 0.5, 0.52 - 0.22 * (1 - k * k), 2.20 - 0.12 * k * k]), 0.075, 0.03))), 0.06, 0.010, { floats: true })];
  const bigTail = () => [part(wool, lumpy(blend(0.3, limb([0, 0, 0], [0.3, -2.6, 0], 0.95, 1.0), ...curls([0.2, -1.6, 0], [0.8, 1.7, 0.8], 12, 0.62)), 0.05, 1.0), 0.22, 0.040, { care: 2.6, floats: true })];

  // ---------- wind turbines ---------- the hub is 15 up, and the blades go round in front of it, on the +Z side
  const HUB = 15, tower = (nose) => () => [
    part(mixed('white2', 'steel2', (x, y) => (4 - y) * 0.08), lumpy(blend(0.35, limb([0, 0.3, 0], [0, HUB, 0], 1.42, 0.78), egg([0, 0.1, 0], [2.1, 0.8, 2.1])), 0.05, 0.5), 0.26, 0.034, { care: 3.4, reach: 2.5, far: 20 }),
    part('white2', lumpy(blend(0.3, box([0, HUB + 0.35, nose / 2 - 1.0], [1.12, 1.12, nose / 2 + 1.0], 0.9), ball([0, HUB + 1.45, -0.9], 0.42)), 0.04, 0.7), 0.20, 0.034, { care: 3.2, floats: true }),
    part('tin', lumpy(join(ring(1, [0, HUB - 1.6, 0], 0.86, 0.22), only(egg([0, 0.95, 1.5], [0.72, 1.35, 0.42]), box([0, 3, 1.5], [2, 3, 2], 0.01))), 0.02, 1), 0.14, 0.026, { care: 2.4, floats: true })]; // a red stripe, and a little door
  const blade = (L, a, tip) => turn(blend(0.2, limb([0, 0.6, 0], [0, L * 0.30, 0], 0.42, 0.62), { b: [-1.4, 0.6, -0.5, 1.4, L + 0.1, 0.5], f: (x, y, z) => { const t = min(1, max(0, (y - 1.2) / (L - 1.2))), w = (0.62 + 0.55 * sin(min(1, t * 1.6) * PI * 0.5)) * (1 - 0.42 * t), h = 0.34 - 0.12 * t, q = 0.2, u = abs(x + 0.12 * t) - w + q, v = abs(z) - h + q, k = max(y - L + 0.5 + q, 1.0 - y); return min(max(u, v, k), 0) + hypot(max(u, 0), max(v, 0), max(k, 0)) - q; } }, tip ? ball([0, L, 0], 0.55) : limb([0, L - 0.6, 0], [0, L - 0.35, 0], 0.40, 0.34)), 2, a);
  const rotor = (L, tip) => () => [part(mixed('white2', 'steel2', (x, y) => 0.2 + 0.5 * noise(x * 0.4, y * 0.4, 1)), lumpy(join(...[0, 1, 2].map((i) => blade(L, i * 2 * PI / 3, tip))), 0.035, 0.6), 0.19, 0.034, { care: 3, floats: true }), part('tin', lumpy(blend(0.2, ball([0, 0, 0.05], 1.02), limb([0, 0, 0], [0, 0, 1.15], 0.8, 0.5)), 0.03, 1), 0.16, 0.026, { care: 3, floats: true })];
  const dish = () => [part('tray2', lumpy(carve(drum(1, [0, -0.02, 0], 2.55, 0.30, 0.22), 0.12, drum(1, [0, 0.42, 0], 2.25, 0.30, 0.2)), 0.03, 0.9), 0.15, 0.024, { care: 3, floats: true }), part('tin', lumpy(ring(1, [0, 0.24, 0], 2.42, 0.17), 0.02, 1.1), 0.12, 0.024, { care: 2.6, floats: true })]; // what the ute rides on

  // ---------- the shearing shed ---------- you drive in at one end and out at the other. It's 13 long, and 11 across inside
  const W = 6.35, EAVE = 5.4, TOP = 9.2, LONG = 6.4;
  const roofAt = (x) => TOP - (TOP - EAVE) * abs(x) / W, slab = (from, thick, over) => ({ b: [-W - over, EAVE - 1.6, -LONG - over, W + over, TOP + 0.7, LONG + over], f: (x, y, z) => { const n = hypot(1, (TOP - EAVE) / W), d = (y - roofAt(x) - from + 0.055 * sin(z * 5.2)) / n, q = 0.12, u = abs(d) - thick + q, v = abs(z) - LONG - over + q, w = abs(x) - W - over + q; return (min(max(u, v, w), 0) + hypot(max(u, 0), max(v, 0), max(w, 0)) - q) * 0.85; } });
  const planks = (z) => (x, y) => (sin(y * 6.6 + 0.5 * sin(z * 0.7 + x)) > 0.86 ? 1 : 0.35 * (0.5 + 0.5 * sin(Math.floor(y * 1.05) * 2.4)));
  const shed = () => [
    part(mixed('timber', 'timberDark', (x, y, z) => planks(z)(x, y)), lumpy(join(...mir(W - 0.15).map((x) => box([x, EAVE / 2 - 0.1, 0], [0.22, EAVE / 2 + 0.1, LONG - 0.1], 0.1)), ...mir(LONG - 0.25).map((z) => only(box([0, 7.4, z], [W - 0.1, 1.95, 0.2], 0.1), { b: [-W, 0, z - 1, W, TOP, z + 1], f: (x, y) => (y - roofAt(x) + 0.1) * 0.85 }))), 0.03, 0.8), 0.17, 0.038, { care: 3, reach: 3, far: 18 }),
    part('timberDark', lumpy(join(...mir(W - 0.35).flatMap((x) => [-LONG + 0.1, 0, LONG - 0.1].map((z) => limb([x, 0, z], [x, EAVE, z], 0.36, 0.30))), ...mir(LONG - 0.1).map((z) => limb([-W + 0.2, EAVE + 0.05, z], [W - 0.2, EAVE + 0.05, z], 0.30))), 0.03, 0.9), 0.17, 0.038, { care: 3, reach: 3, far: 18 }),
    part(mixed('tin', 'tinPale', (x, y, z) => 0.5 + 0.5 * sin(z * 5.2 + PI)), lumpy(slab(0.18, 0.20, 0.55), 0.03, 0.7), 0.19, 0.045, { care: 3, reach: 3, far: 18, floats: true }),
    part('straw', lumpy(join(...mir(1).flatMap((s) => [[4.95, 0.62, -4.4], [4.95, 0.62, -2.6], [5.0, 1.75, -3.5], [4.95, 0.62, 3.2]].map(([x, y, z]) => box([s * x, y, z], [0.62, 0.55, 0.82], 0.2)))), 0.05, 1.3), 0.17, 0.040, { care: 2.6, reach: 2 }),
    part(wool, lumpy(join(...mir(1).map((d) => blend(0.1, ...curls([0, 7.15, d * (LONG + 0.12)], [1.28, 1.05, 0.30], 20, 0.46), egg([0, 7.15, d * (LONG + 0.12)], [1.25, 1.0, 0.45]))), ...mir(1).map((s) => blend(0.1, ...curls([s * 4.9, 0.5, 4.9], [0.55, 0.45, 0.6], 9, 0.34)))), 0.02, 1.4), 0.15, 0.036, { care: 2.4, floats: true }), // a woolly sign over each door
    part('face', lumpy(join(...mir(1).map((d) => blend(0.1, egg([0, 7.0, d * (LONG + 0.62)], [0.55, 0.68, 0.32]), ...mir(1).map((s) => egg([s * 0.92, 7.35, d * (LONG + 0.5)], [0.46, 0.20, 0.18]))))), 0.02, 1.4), 0.11, 0.026, { care: 2.4, floats: true }),
    part('petalWhite', join(...mir(1).flatMap((d) => mir(0.24).map((x) => egg([x, 7.18, d * (LONG + 0.90)], [0.17, 0.20, 0.10])))), 0.07, 0.016, { floats: true }), part('ink', join(...mir(1).flatMap((d) => mir(0.23).map((x) => ball([x, 7.16, d * (LONG + 0.985)], 0.085)))), 0.05, 0.012, { floats: true })];

  // ---------- the signpost where the road splits ---------- windmill to the left, sheep to the right. It faces +Z
  const arrow = (s, y) => { const at = (x) => s * x; return { b: [s > 0 ? 0.1 : -4.7, y - 1.15, -0.05, s > 0 ? 4.7 : -0.1, y + 1.15, 0.45], f: (X, Y, z) => { const x = s * X, u = max(0.2 - x, x - 4.6), v = abs(Y - y) - (x > 3.3 ? 1.05 * (4.6 - x) / 1.3 + 0.0 : 0.86), w = abs(z - 0.2) - 0.17, q = 0.13; return (min(max(u, v * 0.8, w) + q, 0) + hypot(max(u + q, 0), max(v * 0.8 + q, 0), max(w + q, 0)) - q); } }; };
  const signpost = () => [
    part(mixed('timber', 'timberDark', (x, y) => 0.3 + 0.5 * sin(y * 3)), lumpy(blend(0.1, limb([0, 0, 0], [0.05, 6.5, 0], 0.36, 0.28), egg([0, 0.05, 0], [0.75, 0.3, 0.75])), 0.03, 1.2), 0.13, 0.026, { care: 3 }),
    part('creamWall', lumpy(join(arrow(-1, 5.35), arrow(1, 3.3)), 0.02, 0.9), 0.12, 0.028, { care: 3, floats: true }),
    part('ink', lumpy(join(...[[-1, 5.35], [1, 3.3]].map(([s, y]) => path([[s * 0.35, y + 0.70, 0.36], [s * 3.4, y + 0.70, 0.36], [s * 4.35, y, 0.36], [s * 3.4, y - 0.70, 0.36], [s * 0.35, y - 0.70, 0.36], [s * 0.35, y + 0.70, 0.36]], 0.075, 0.02))), 0.01, 2), 0.09, 0.020, { floats: true }),
    part('hero2', join(...[0, 1, 2].map((i) => { const a = i * 2 * PI / 3 + 0.35; return limb([-1.95, 5.42, 0.44], [-1.95 + 0.66 * sin(a), 5.42 + 0.60 * cos(a), 0.44], 0.17, 0.10); }), limb([-1.95, 5.42, 0.40], [-1.95, 4.68, 0.40], 0.085, 0.11), limb([-3.0, 5.35, 0.40], [-3.7, 5.35, 0.40], 0.02)), 0.07, 0.014, { floats: true }),
    part('tin', ball([-1.95, 5.42, 0.52], 0.17), 0.06, 0.012, { floats: true }),
    part('fleece', lumpy(blend(0.06, egg([1.85, 3.38, 0.44], [0.72, 0.42, 0.18]), ...Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 2 * PI; return ball([1.85 + 0.62 * cos(a), 3.38 + 0.33 * sin(a), 0.42], 0.19); })), 0.01, 2), 0.075, 0.016, { floats: true }),
    part('face', join(egg([2.72, 3.48, 0.52], [0.27, 0.23, 0.17]), egg([2.50, 3.66, 0.5], [0.08, 0.17, 0.08]), ...[1.45, 1.70, 2.05, 2.30].map((x) => limb([x, 3.0, 0.42], [x, 2.74, 0.42], 0.075, 0.08))), 0.07, 0.014, { floats: true })];

  // ---------- bits and pieces ----------
  const fence = () => [part(mixed('rail', 'railDark', (x, y, z) => 0.35 + 1.2 * noise(x * 0.9, y * 2, z * 2)), lumpy(join(limb([-3, 0, 0], [-3, 1.5, 0], 0.20, 0.17), limb([0, 0, 0], [0.03, 1.42, 0], 0.17, 0.15), ...[0.55, 1.12].map((y, i) => path([[-3.05, y, 0], [-1, y - 0.05 + 0.04 * i, 0.04], [1.2, y + 0.03, -0.03], [3.05, y, 0]], 0.095, 0.05))), 0.02, 1.4), 0.10, 0.036, { care: 2.2 })];
  const bale = () => [part(mixed('straw', 'strawDark', (x, y, z) => { const r = hypot(y - 1.02, z), a = Math.atan2(z, y - 1.02); return abs(x) > 0.62 ? 0.5 + 0.9 * sin(r * 13 + a) : 0.3 + 0.5 * noise(x * 3, y * 3, z * 3); }), lumpy(drum(0, [0, 1.02, 0], 1.05, 0.80, 0.22), 0.04, 1.6), 0.13, 0.030, { care: 3 })]; // rolled up like a snail
  const pine = () => [part('timberDark', lumpy(blend(0.1, limb([0, 0, 0], [0, 2.2, 0], 0.46, 0.36), egg([0, 0.05, 0], [0.8, 0.3, 0.8])), 0.03, 1), 0.15, 0.036, { care: 2.4 }),
    part(mixed('pine', 'pinePale', (x, y, z) => 0.35 + 1.4 * noise(x * 0.6, y * 0.5, z * 0.6)), lumpy(blend(0.12, ...[[1.9, 2.35, 1.5], [3.7, 2.05, 1.4], [5.4, 1.65, 1.3], [7.0, 1.2, 1.2], [8.3, 0.75, 1.0]].map(([y, r, h]) => ({ b: [-r - 0.3, y - 0.5, -r - 0.3, r + 0.3, y + h * 1.7, r + 0.3], f: (x, Y, z) => { const a = Math.atan2(z, x), q = hypot(x, z), t = (Y - y) / (h * 1.7), R = r * (1 - 0.82 * min(1, max(0, t))) * (1 + 0.07 * sin(a * 7 + y * 3)), k = 0.22; const u = (q - R) * 0.78 + k, v = max(y - Y, Y - y - h * 1.7) + k; return min(max(u, v), 0) + hypot(max(u, 0), max(v, 0)) - k; } }))), 0.05, 1.1), 0.18, 0.046, { care: 2.6, reach: 2 })];
  const homestead = () => [
    part('creamWall', lumpy(box([0, 1.5, 0], [3.4, 1.5, 2.3], 0.12), 0.03, 0.8), 0.16, 0.036, { care: 3, reach: 2 }),
    part(mixed('tin', 'tinPale', (x) => 0.5 + 0.5 * sin(x * 6)), lumpy(blend(0.15, { b: [-4.6, 2.3, -3.6, 4.6, 5.4, 3.6], f: (x, y, z) => { const n = max(abs(z) * 0.62 + (y - 4.85), abs(x) * 0.62 + (y - 5.75)) * 0.82, q = 0.12, v = max(2.55 - y, abs(x) - 4.4, abs(z) - 3.45); return max(n, v) - 0.05; } }), 0.03, 0.8), 0.19, 0.045, { care: 3, reach: 2, floats: true }),
    part('timber', join(...[-4.0, -1.4, 1.4, 4.0].map((x) => limb([x, 0, 3.15], [x, 2.65, 3.15], 0.15, 0.13)), limb([1.9, 4.2, -0.7], [1.9, 6.0, -0.7], 0.42, 0.40)), 0.14, 0.034, { care: 2.4 }),
    part('teal', join(box([0, 1.15, 2.32], [0.55, 1.12, 0.10], 0.06), ...mir(2.15).map((x) => box([x, 1.75, 2.32], [0.62, 0.55, 0.09], 0.06))), 0.10, 0.024, { floats: true }),
    part('steel2', lumpy(drum(1, [5.7, 1.35, -0.6], 1.35, 1.35, 0.14), 0.04, 1.4), 0.17, 0.038, { care: 2.6 })]; // a farmhouse with a tin roof and a rainwater tank
  const cog = () => [part('gold', lumpy(carve(blend(0.06, drum(2, [0, 0, 0], 0.62, 0.17, 0.08), ...Array.from({ length: 8 }, (_, i) => { const a = i * PI / 4; return limb([0.55 * cos(a), 0.55 * sin(a), 0], [0.80 * cos(a), 0.80 * sin(a), 0], 0.17, 0.14); })), 0.05, drum(2, [0, 0, 0], 0.24, 0.5, 0.05)), 0.012, 2), 0.055, 0.016, { care: 2.8, floats: true })];

  // far away: rolling hills, in a patchwork of paddocks, with rows of pines along the top
  const downs = (seed, w, h) => () => { const lump = blend(5, egg([0, -h * 0.3, 0], [w, h * 1.25, 16]), egg([w * 0.5, -h * 0.35, 5], [w * 0.62, h * 0.95, 15]), egg([-w * 0.52, -h * 0.35, 6], [w * 0.6, h * 0.85, 14])), top = (x) => { let a = h * 1.4, b = -2; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (lump.f(x, m, 3) > 0) a = m; else b = m; } return a; }; return [
    part((x, y, z) => { const u = x * 0.075 + 0.6 * noise(x * 0.03, y * 0.05, seed) + seed, v = y * 0.16 + 0.05 * x * 0.4 + 0.5 * noise(x * 0.04, 3, y * 0.05), k = Math.floor(u) * 7 + Math.floor(v) * 13 + seed, c = c3(['down', 'downPale', 'downDark', 'down', 'downGold', 'downPale', 'downDark'][((k % 7) + 7) % 7]), e = min(abs(u - Math.round(u)) / 0.075, abs(v - Math.round(v)) / 0.16); return c.map((q) => q * (0.80 + 0.20 * min(1, e / 0.9))); }, only(lumpy(lump, 0.5, 0.10, seed), box([0, 40, 12], [w * 1.7, 44, 24], 1)), 1.5, 0.13, { care: 3, reach: 9, far: 60 }),
    part('pine', lumpy(join(...Array.from({ length: 9 }, (_, i) => { const x = (seed % 2 ? 1 : -1) * w * 0.35 + (i - 4) * 3.1, y = top(x); return blend(0.6, egg([x, y + 2.0, 3], [1.7, 2.9 + 0.7 * sin(i * 2.3 + seed), 1.7]), egg([x, y + 0.6, 3], [1.9, 1.5, 1.8])); })), 0.15, 0.4), 0.8, 0.12, { care: 2.4, floats: true })]; };

  // ---------- what the ute wears after the shearing shed ---------- wool all over, apart from the windows, lights and wheels. And ears
  const coat = () => { const spots = []; const row = (list, r) => list.forEach((p) => spots.push([...p, r]));
    for (const x of [-0.72, -0.24, 0.24, 0.72]) { row([-1.12, -0.66, -0.2].map((z) => [x, 2.40, z]), 0.33); row([-2.50, -2.06, -1.64].map((z) => [x * 1.06, 1.52 + 0.04 * sin(x * 9), z]), 0.31); }
    for (const s of [-1, 1]) { row([-2.45, -1.95, -1.45].map((z) => [s * 1.03, 1.28, z]), 0.27); row([-1.02, -0.58, -0.14].flatMap((z) => [[s * 1.05, 1.18, z], [s * 1.05, 0.86, z]]), 0.26); row([0.36, 0.78, 1.20, 1.62, 2.04, 2.46].flatMap((z) => [[s * 1.29, 1.22, z], [s * 1.25, 1.60, z + 0.1]]), 0.27); row([[s * 0.98, 2.36, -0.2], [s * 0.98, 2.36, -1.0]], 0.22); }
    row([-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((x) => [x, 1.38, 2.80]), 0.27); row([-0.8, -0.4, 0, 0.4, 0.8].map((x) => [x, 1.62, 2.72]), 0.23); row([[0, 1.42, 3.12], [0.16, 1.28, 3.34], [-0.1, 1.50, 3.36]], 0.25); row([[0, 2.72, -1.05], [0.3, 2.66, -0.9], [-0.3, 2.66, -0.9]], 0.27); return spots; };
  const woolly = () => [part(wool, lumpy(blend(0.05, ...coat().map(([x, y, z, r], i) => ball([x, y, z], r * (1 + 0.10 * sin(i * 2.3))))), 0.018, 2.4), 0.085, 0.024, { care: 2.4, floats: true }),
    part('face', lumpy(join(...mir(1).map((s) => turn(egg([s * 1.38, 2.52, -0.95], [0.46, 0.17, 0.27]), 2, s * -0.35, [s * 0.95, 2.5, -0.95]))), 0.01, 2), 0.075, 0.018, { floats: true }), part('petal', join(...mir(1).map((s) => turn(egg([s * 1.42, 2.55, -0.80], [0.32, 0.10, 0.16]), 2, s * -0.35, [s * 0.95, 2.5, -0.95]))), 0.06, 0.016, { floats: true })];
  const tuftOfWool = () => [part(wool, lumpy(blend(0.05, ...curls([0, 0, 0], [0.30, 0.24, 0.30], 7, 0.24)), 0.015, 2.4), 0.10, 0.030, { care: 2, floats: true })];

  const g = {
    sheep: { parts: sheep, floor: true }, graze: { parts: graze, floor: true }, doze: { parts: doze, floor: true }, turbine: { parts: tower(2.4), floor: true }, shed: { parts: shed, floor: true }, fence: { parts: fence, floor: true }, bale: { parts: bale, floor: true }, pine: { parts: pine, floor: true }, homestead: { parts: homestead, floor: true }, signpost: { parts: signpost, floor: true },
    bigBody: { parts: bigBody, floor: true }, bigHead: { parts: bigHead, evenSun: true }, bigEyes: { parts: bigEyes, evenSun: true }, bigLids: { parts: bigLids, evenSun: true }, bigTail: { parts: bigTail, evenSun: true },
    swing: { parts: tower(6.0), floor: true }, rotor: { parts: rotor(10.4, false), evenSun: true }, bigRotor: { parts: rotor(14.6, true), evenSun: true }, dish: { parts: dish, evenSun: true }, cog: { parts: cog, evenSun: true }, down1: { parts: downs(1, 52, 15), floor: true }, down2: { parts: downs(4, 40, 20), floor: true }, woolly: { parts: woolly, evenSun: true }, woolTuft: { parts: tuftOfWool, evenSun: true },
  };
  // lighter copies for further off, and for the far distance
  for (const [n, k] of Object.entries({ sheep: 2.6, graze: 2.6, doze: 2.6, turbine: 2.6, shed: 2.4, fence: 2.2, bale: 2.6, pine: 2.8, homestead: 2.4, rotor: 2.6 })) { const plain = g[n].parts; g[n + 'Far'] = { ...g[n], parts: () => plain().map((p) => ({ ...p, res: p.res * 1.2, err: p.err * k, care: 1.8 })) }; if (n !== 'rotor') g[n + 'Dot'] = { ...g[n], parts: () => plain().filter((p, i) => i < 5).map((p) => ({ ...p, res: p.res * 1.5, err: p.err * k * 2.6, care: 1.2 })) }; }
  g.bigBodyFar = { ...g.bigBody, parts: () => bigBody().map((p) => ({ ...p, err: p.err * 4, care: 1.6 })) };
  return { models: g };
}
export const FARM_SHADOWS = { sheep: 2.4, graze: 2.4, doze: 2.0, turbine: 20, shed: 15, fence: 4.6, bale: 2.8, pine: 12, homestead: 10, signpost: 9, bigBody: 26, swing: 20 };
