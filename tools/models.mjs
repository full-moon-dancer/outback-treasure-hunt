// Every clay model in the game. Forward is -Z, right is +X, one unit is a metre.
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, mirrorX, noise } from './sdf.mjs';

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const C = {
  teal: '#189a93', alloy: '#c3c3d2', dark: '#2f2a48', tyre: '#37303a', hub: '#e9e4ec', red: '#ea2a20', cream: '#f6ecdd',
  seat: '#8a5a3c', shirt: '#dd2f26', navy: '#2c2f5c', skin: '#f3b48e', cheek: '#ee8a76', hair: '#5d3520', hat: '#a96a35', band: '#4a2c1c',
  yellow: '#f4bd1e', gold: '#f7bb1c', goldDeep: '#d98f0c', black: '#1d1820', bark: '#f0dcc0', barkPink: '#d9a583', leaf: '#7f9f4c', leafCool: '#8aa86a',
  spin: '#cdb552', spinTip: '#e6d58a', rock: '#efb888', rockRed: '#cf6a43', mound: '#c9592f', hill: '#e0704a', hillFar: '#df7f58', cloud: '#fbe0cc', orange: '#f58a1f',
};
const c3 = (c) => (typeof c === 'string' ? hex(C[c] || c) : c);
const part = (color, shape, res = 0.04, err = 0.006, o = {}) => ({ color: c3(color), shape, res, err, ...o });
const mir = (x) => [-x, x];

// ---------- the ute ----------
const wheelAt = [[-0.93, 0.52, -1.78], [0.93, 0.52, -1.78], [-0.93, 0.52, 1.28], [0.93, 0.52, 1.28]];
export const WHEELS = wheelAt;
export const TRAY_SPOT = [-0.42, 1.06, 1.3];
const arches = (r) => [drum(0, [0, 0.52, -1.78], r, 2, 0.02)];

function ute() {
  const cab = carve(box([0, 1.52, -0.64], [0.96, 0.84, 0.68], 0.15), 0.05,
    box([0, 1.6, -0.64], [0.85, 0.7, 0.57], 0.1),
    box([0, 1.88, 0], [0.7, 0.27, 0.4], 0.08),                      // back window
    box([0, 1.88, -1.3], [0.76, 0.28, 0.4], 0.08),                  // windscreen
    box([0, 1.88, -0.62], [1.5, 0.27, 0.42], 0.08));                // side windows
  const doors = join(...mir(1).map((s) => join(box([s * 0.955, 1.2, -0.64], [0.03, 0.36, 0.5], 0.03), box([s * 0.985, 1.4, -0.3], [0.03, 0.03, 0.09], 0.025))));
  const nose = carve(blend(0.06,
    box([0, 1.16, -2.0], [0.8, 0.36, 0.76], 0.13),
    box([0, 1.5, -1.95], [0.4, 0.06, 0.6], 0.06),
    ...mir(0.9).map((x) => box([x, 1.14, -1.85], [0.22, 0.24, 0.84], 0.1))), 0.04, ...arches(0.68));
  const sideRibs = [], tailRibs = [];
  for (let z = 0.34; z < 2.5; z += 0.36) for (const s of mir(1)) sideRibs.push(box([s * 1.17, 1.3, z], [0.05, 0.25, 0.045], 0.04));
  for (let x = -0.96; x < 1; x += 0.32) tailRibs.push(box([x, 1.3, 2.68], [0.045, 0.25, 0.05], 0.04));
  const tray = blend(0.025,
    box([0, 1.0, 1.39], [1.15, 0.075, 1.29], 0.05),
    ...mir(1.13).map((x) => box([x, 1.29, 1.39], [0.055, 0.25, 1.29], 0.05)),
    box([0, 1.29, 2.65], [1.15, 0.25, 0.055], 0.05),
    box([0, 1.29, 0.13], [1.15, 0.25, 0.055], 0.05),
    ...sideRibs, ...tailRibs,
    ...mir(1.15).flatMap((x) => [box([x, 1.32, 2.66], [0.085, 0.3, 0.085], 0.06)]));
  const rack = blend(0.03,
    ...mir(1.0).map((x) => box([x, 1.85, 0.14], [0.065, 0.66, 0.06], 0.05)),
    box([0, 2.46, 0.14], [1.06, 0.065, 0.065], 0.05), box([0, 1.58, 0.14], [1.0, 0.05, 0.05], 0.045),
    box([0, 2.0, 0.14], [0.045, 0.45, 0.045], 0.04));
  const bar = blend(0.05,
    box([0, 0.8, -2.98], [1.02, 0.15, 0.09], 0.07),
    path([[-0.7, 0.85, -2.98], [-0.62, 1.56, -2.94], [0.62, 1.56, -2.94], [0.7, 0.85, -2.98]], 0.06, 0.05),
    ...mir(1).map((s) => path([[s * 0.66, 1.34, -2.95], [s * 1.02, 1.3, -2.84], [s * 1.04, 0.85, -2.9]], 0.05, 0.05)),
    ...mir(0.25).map((x) => limb([x, 0.85, -2.98], [x, 1.56, -2.94], 0.045)));
  const snorkel = blend(0.05,
    limb([0.98, 1.36, -1.75], [1.04, 1.5, -1.36], 0.075), limb([1.04, 1.5, -1.36], [1.02, 2.45, -1.2], 0.075),
    box([1.02, 2.56, -1.22], [0.1, 0.15, 0.12], 0.06));
  const under = join(box([0, 0.76, 0.1], [0.5, 0.13, 2.5], 0.05), box([0, 0.86, 2.66], [0.98, 0.1, 0.06], 0.04),
    ...mir(1.0).map((x) => limb([x, 0.58, -1.0], [x, 0.58, 0.25], 0.07)),
    drum(0, [0, 0.52, -1.78], 0.09, 0.85), drum(0, [0, 0.52, 1.28], 0.12, 0.85),
    ...mir(0.93).map((x) => lumpy(box([x, 0.6, 2.05], [0.24, 0.34, 0.04], 0.03), 0.01, 4, x)));
  const dx = 0.44; // the driver sits on the right
  const driverHead = [dx, 1.93, -0.52];
  return [
    part('teal', lumpy(cab, 0.012, 3.5), 0.045, 0.009),
    part('teal', lumpy(nose, 0.012, 3.5, 4), 0.045, 0.009),
    part('teal', lumpy(doors, 0.006, 4, 2), 0.035, 0.007),
    part('alloy', lumpy(tray, 0.009, 4, 7), 0.036, 0.009),
    part('alloy', lumpy(rack, 0.008, 5, 9), 0.034, 0.009),
    part('alloy', lumpy(bar, 0.008, 5, 1), 0.034, 0.009),
    part('dark', lumpy(snorkel, 0.008, 5), 0.034, 0.006),
    part('dark', under, 0.045, 0.01),
    part('dark', join(box([0, 1.45, -1.08], [0.82, 0.1, 0.1], 0.06), ...mir(1.17).map((x) => box([x, 1.72, -1.12], [0.11, 0.13, 0.05], 0.05)), ...mir(1.05).map((x) => limb([x - Math.sign(x) * .1, 1.6, -1.14], [x + Math.sign(x) * .05, 1.68, -1.12], 0.025)), box([0, 1.18, -2.77], [0.44, 0.17, 0.05], 0.04)), 0.04, 0.008),
    part('hub', join(...[-0.12, 0, 0.12].map((y) => box([0, 1.18 + y, -2.82], [0.4, 0.025, 0.02], 0.02))), 0.025, 0.006),
    part('cream', join(...mir(0.62).map((x) => egg([x, 1.18, -2.77], [0.15, 0.15, 0.09])), ...[-0.45, 0.2].map((x) => ball([x, 2.6, 0.02], 0.12))), 0.034, 0.005),
    part('dark', join(...[-0.45, 0.2].map((x) => limb([x, 2.46, 0.08], [x, 2.52, 0.06], 0.06))), 0.03, 0.006),
    part('orange', join(...mir(0.88).map((x) => egg([x, 1.2, -2.72], [0.08, 0.09, 0.06])), ...mir(0.6).map((x) => box([x, 0.87, 2.72], [0.09, 0.08, 0.04], 0.035))), 0.03, 0.005),
    part('red', lumpy(join(...mir(0.86).map((x) => box([x, 0.87, 2.73], [0.17, 0.11, 0.06], 0.05))), 0.006, 6), 0.03, 0.005),
    part('cream', lumpy(box([0, 0.87, 2.73], [0.33, 0.11, 0.04], 0.04), 0.006, 6), 0.03, 0.005),
    part('seat', join(...mir(dx).map((x) => join(box([x, 1.27, -0.22], [0.3, 0.26, 0.08], 0.07), box([x, 1.06, -0.5], [0.3, 0.1, 0.3], 0.08)))), 0.045, 0.01),
    // driver: always faces the road (-Z), hands on the wheel
    part('dark', turn(ring(2, [dx, 1.56, -0.96], 0.2, 0.032), 0, -0.35, [dx, 1.56, -0.96]), 0.028, 0.005),
    part('yellow', lumpy(blend(0.08, egg([dx, 1.42, -0.5], [0.29, 0.36, 0.22]), ...mir(1).map((s) => limb([dx + s * 0.24, 1.58, -0.5], [dx + s * 0.22, 1.5, -0.78], 0.085))), 0.01, 5), 0.035, 0.006),
    part('skin', lumpy(blend(0.03, egg(driverHead, [0.28, 0.27, 0.26]), ball([dx, 1.9, -0.79], 0.045), ...mir(1).map((s) => ball([dx + s * 0.29, 1.9, -0.5], 0.075)), ...mir(1).map((s) => ball([dx + s * 0.19, 1.55, -0.92], 0.08))), 0.006, 5), 0.03, 0.005),
    part('hair', lumpy(only(egg([dx, 1.94, -0.49], [0.3, 0.27, 0.285]), box([dx, 1.84, -0.24], [0.5, 0.13, 0.24], 0.03)), 0.015, 9), 0.03, 0.006),
    part('yellow', lumpy(blend(0.06, only(egg([dx, 1.97, -0.5], [0.315, 0.25, 0.3]), box([dx, 2.2, -0.5], [0.5, 0.22, 0.5], 0.03)), drum(1, [dx, 1.99, -0.5], 0.36, 0.035, 0.03)), 0.012, 5), 0.032, 0.006),
    part('red', only(egg([dx, 1.97, -0.5], [0.332, 0.262, 0.317]), box([dx, 2.055, -0.5], [0.5, 0.032, 0.5], 0.02)), 0.026, 0.005),
    part('black', join(...mir(0.1).map((x) => ball([dx + x, 1.97, -0.765], 0.032))), 0.018, 0.004),
    part('cheek', join(...mir(0.16).map((x) => egg([dx + x, 1.86, -0.735], [0.05, 0.04, 0.025]))), 0.018, 0.004),
  ];
}

const wheel = () => {
  const tread = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; tread.push(turn(box([0, 0.5, 0], [0.19, 0.035, 0.05], 0.03), 0, a)); }
  return [
    part('tyre', lumpy(blend(0.03, carve(drum(0, [0, 0, 0], 0.5, 0.19, 0.1), 0.04, ...mir(0.2).map((x) => drum(0, [x, 0, 0], 0.27, 0.06, 0.02))), ...tread), 0.008, 5), 0.04, 0.009, { care: 4 }),
    part('hub', lumpy(join(drum(0, [0, 0, 0], 0.26, 0.17, 0.05), ...mir(0.17).map((x) => egg([x, 0, 0], [0.05, 0.09, 0.09])), ...mir(0.17).flatMap((x) => [0, 1, 2, 3, 4].map((i) => ball([x, Math.cos(i * 1.2566) * 0.165, Math.sin(i * 1.2566) * 0.165], 0.03)))), 0.005, 6), 0.034, 0.008, { care: 4 }),
  ];
};

// ---------- the collector, in snap-together pieces ----------
const legs = () => [
  part('navy', lumpy(blend(0.06, box([0, 0.36, 0], [0.24, 0.12, 0.17], 0.1), ...mir(0.135).map((x) => limb([x, 0.12, 0], [x, 0.34, 0], 0.13))), 0.01, 6), 0.03, 0.005),
  part('band', lumpy(join(...mir(0.145).map((x) => egg([x, 0.07, -0.05], [0.13, 0.1, 0.2]))), 0.008, 6), 0.03, 0.005),
];
const body = () => [part('shirt', lumpy(blend(0.12, egg([0, 0.62, 0], [0.31, 0.27, 0.26]), egg([0, 0.84, 0], [0.24, 0.2, 0.2]), ...mir(0.2).map((x) => ball([x, 0.9, 0], 0.09))), 0.014, 5, 3), 0.03, 0.005)];
const head = () => { // pivot at the neck
  const h = [0, 0.3, 0];
  const wob = (x, z) => 0.035 * noise(x * 3.1 + 4, z * 3.1, 2.2);
  const brim = egg([0, 0, 0], [0.62, 0.045, 0.6]);
  return [
    part('skin', lumpy(blend(0.03, egg(h, [0.34, 0.32, 0.32]), ball([0, 0.27, -0.335], 0.055), ...mir(0.34).map((x) => ball([x, 0.27, 0.01], 0.075))), 0.009, 4.5), 0.03, 0.005),
    part('hair', lumpy(only(egg([0, 0.34, 0.025], [0.37, 0.34, 0.355]), turn(box([0, 0.42, 0.45], [0.6, 0.62, 0.5], 0.05), 0, 0.35, [0, 0.3, 0])), 0.025, 9), 0.032, 0.006),
    part('black', join(...mir(0.125).map((x) => egg([x, 0.33, -0.31], [0.04, 0.05, 0.03]))), 0.016, 0.003),
    part('cream', join(...mir(0.125).map((x) => ball([x + 0.014, 0.35, -0.338], 0.011))), 0.008, 0.002),
    part('cheek', join(...mir(0.21).map((x) => egg([x, 0.22, -0.265], [0.06, 0.045, 0.03]))), 0.018, 0.004),
    part('#b8402f', path([[-0.1, 0.185, -0.305], [-0.055, 0.14, -0.313], [0, 0.124, -0.316], [0.055, 0.14, -0.313], [0.1, 0.185, -0.305]], 0.013, 0.01), 0.011, 0.002),
    part('hat', lumpy(blend(0.07, { f: (x, y, z) => brim.f(x, y - 0.52 - wob(x, z) - 0.05 * x * x / 0.3, z), b: [-0.64, 0.4, -0.62, 0.64, 0.72, 0.62] },
      carve(egg([0, 0.56, 0], [0.31, 0.29, 0.33]), 0.1, limb([0, 0.96, -0.3], [0, 0.96, 0.3], 0.13))), 0.01, 5), 0.032, 0.005),
    part('band', lumpy(only(egg([0, 0.565, 0], [0.33, 0.3, 0.35]), box([0, 0.61, 0], [0.5, 0.04, 0.5], 0.03)), 0.006, 6), 0.026, 0.005),
  ];
};
const arm = () => [ // pivot at the shoulder, hanging down
  part('shirt', lumpy(limb([0, 0, 0], [0, -0.27, 0], 0.1, 0.105), 0.012, 6), 0.028, 0.005),
  part('skin', lumpy(blend(0.05, limb([0, -0.27, 0], [0, -0.42, 0], 0.07), egg([0, -0.5, 0], [0.105, 0.11, 0.1]), limb([0.05, -0.47, -0.06], [0.1, -0.44, -0.1], 0.04)), 0.006, 6), 0.026, 0.004),
];

// ---------- things to collect ----------
// Turned like pottery on a wheel, so every edge is a clean circle.
const coinBody = blend(0.02, carve(drum(2, [0, 0, 0], 0.6, 0.13, 0.055), 0.025, drum(2, [0, 0, 0.135], 0.445, 0.065, 0.012), drum(2, [0, 0, -0.135], 0.445, 0.065, 0.012)));
const turned = () => { // [radius, height, colour, direction it faces: outwards, up]
  const A = c3('gold'), B = c3('goldDeep'), D = c3('#b8730a');
  const rows = [...[0.02, 0.09, 0.13, 0.17, 0.215, 0.26, 0.31, 0.36, 0.405].map((r) => [r, 0.071, B, 0, 1]), [0.436, 0.071, D, -0.3, 1], [0.445, 0.082, D, -1, 0.35], [0.446, 0.084, A, -1, 0.35], [0.452, 0.112, A, -1, 0.45], [0.474, 0.129, A, -0.5, 1], [0.51, 0.132, A, 0, 1], [0.548, 0.13, A, 0.15, 1], [0.58, 0.112, A, 0.75, 1], [0.597, 0.078, A, 1, 0.3], [0.602, 0, A, 1, 0]];
  const all = [...rows, ...rows.slice(0, -1).reverse().map(([r, z, c, n, u]) => [r, -z, c, n, -u])], K = 40, P = [], N = [], C = [], I = [];
  all.forEach(([r, z, c, n, u], j) => { for (let i = 0; i <= K; i++) {
    const a = i / K * Math.PI * 2, q = 1 + 0.014 * noise(Math.cos(a) * 1.7 + 3, Math.sin(a) * 1.7, 5) * (r > 0.44 ? 1 : 0), l = Math.hypot(n, u), x = Math.cos(a), y = Math.sin(a);
    P.push(x * r * q, y * r * q, z + 0.006 * noise(x * r * 5, y * r * 5, z > 0 ? 2 : 7)); N.push(x * n / l, y * n / l, u / l); C.push(...c);
    if (j < all.length - 1 && i < K) { const p = j * (K + 1) + i, s = p + K + 1; I.push(p, s, p + 1, p + 1, s, s + 1); }
  } });
  return { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), I: new Uint32Array(I) };
};
const coin = () => [
  { ...part('gold', coinBody), made: turned },
  ...[1, -1].map((s) => part('gold', only(lumpy(limb([0, -0.19, s * 0.055], [0, 0.19, s * 0.055], 0.105), 0.006, 5), box([0, 0, s * 0.3], [1, 1, 0.24], 0.01)), 0.021, 0.0025, { care: 4 })),
];

// ---------- the desert ----------
function gum(seed, trunk, forks, clumps, cool) {
  const wood = blend(0.18, path(trunk.map((t) => t.slice(0, 3)), trunk.map((t) => t[3]), 0.12),
    ...forks.map((f) => path(f.map((t) => t.slice(0, 3)), f.map((t) => t[3]), 0.08)),
    ...[0, 1, 2, 3].map((i) => limb([0, 0.18, 0], [Math.cos(i * 1.6 + seed) * 0.5, -0.02, Math.sin(i * 1.6 + seed) * 0.5], 0.16, 0.07)));
  const leaf = blend(0.35, ...clumps.map(([x, y, z, r]) => egg([x, y, z], [r, r * 0.74, r * 0.94])));
  const a = c3('bark'), b = c3('barkPink');
  return [
    part((x, y, z) => { const n = noise(x * 2.2 + seed, y * 1.1, z * 2.2) + 0.35 * noise(x * 6, y * 3, z * 6); const t = Math.min(1, Math.max(0, (n - 0.12) * 6)) * 0.85; return a.map((v, i) => v + (b[i] - v) * t); },
      lumpy(wood, 0.03, 2.6, seed), 0.075, 0.03, { care: 4 }),
    part((x, y, z) => { const t = Math.min(1, Math.max(0, 0.5 + 0.7 * noise(x * 0.9 + seed, y * 0.9, z * 0.9))); const p = c3('leaf'), q = c3(cool ? 'leafCool' : 'leaf'); return p.map((v, i) => (v + (q[i] - v) * t) * (0.93 + 0.12 * t)); },
      lumpy(lumpy(leaf, 0.12, 2.1, seed), 0.04, 5, seed), 0.13, 0.05, { care: 4 }),
  ];
}
const gum1 = () => gum(1, [[0, 0, 0, 0.3], [0.12, 1.5, 0.05, 0.23], [-0.1, 2.9, 0, 0.19]],
  [[[-0.1, 2.9, 0, 0.18], [-1.0, 4.0, 0.2, 0.12], [-1.5, 5.0, 0.2, 0.08]], [[-0.1, 2.9, 0, 0.17], [0.7, 4.2, -0.2, 0.12], [1.3, 5.3, -0.2, 0.08]], [[0.3, 3.7, -0.1, 0.12], [0.1, 5.4, -0.4, 0.08]]],
  [[-1.7, 5.3, 0.2, 1.05], [-0.9, 5.9, -0.3, 0.85], [1.5, 5.7, -0.2, 1.15], [0.9, 6.5, 0.2, 0.8], [0.1, 6.6, -0.4, 0.95], [2.3, 5.1, 0.1, 0.65], [-2.3, 4.7, 0.3, 0.6]], true);
const gum2 = () => gum(5, [[0, 0, 0, 0.26], [-0.2, 1.8, 0, 0.2], [0.15, 3.6, 0.1, 0.17], [0.05, 5.0, 0, 0.12]],
  [[[0.1, 3.4, 0.1, 0.14], [1.0, 4.5, 0.3, 0.1], [1.4, 5.2, 0.3, 0.07]], [[-0.1, 2.6, 0, 0.12], [-0.9, 3.7, -0.3, 0.09], [-1.3, 4.3, -0.4, 0.07]], [[0.05, 5.0, 0, 0.12], [-0.3, 6.4, 0, 0.08]]],
  [[1.6, 5.5, 0.3, 0.9], [-1.4, 4.7, -0.4, 0.85], [-0.3, 7.0, 0, 1.1], [0.5, 6.4, 0.3, 0.8], [-0.9, 6.3, -0.2, 0.75]], false);
const gum3 = () => gum(9, [[0, 0, 0, 0.27], [0.25, 1.1, 0, 0.21]],
  [[[0.25, 1.1, 0, 0.2], [-0.5, 2.4, 0.1, 0.13], [-0.9, 3.5, 0.1, 0.09]], [[0.25, 1.1, 0, 0.2], [0.9, 2.5, -0.1, 0.14], [1.2, 3.9, -0.2, 0.09]]],
  [[-1.1, 3.9, 0.1, 0.95], [-0.5, 4.5, -0.2, 0.7], [1.3, 4.4, -0.2, 1.05], [0.6, 4.9, 0.2, 0.75], [1.95, 3.8, 0, 0.6]], true);

const spinifex = () => {
  const s = [egg([0, 0.05, 0], [0.42, 0.34, 0.42])];
  for (let i = 0; i < 30; i++) { const u = (i + 0.5) / 30, a = i * 2.39996, y = 1 - u * 0.97, r = Math.sqrt(1 - y * y), l = 0.78 + 0.14 * noise(i * 3.3, 1, 2); s.push(limb([0, 0.05, 0], [Math.cos(a) * r * l, 0.05 + y * l * 0.86, Math.sin(a) * r * l], 0.15, 0.03)); }
  const p = c3('spin'), q = c3('spinTip');
  return [part((x, y, z) => { const t = Math.min(1, Math.max(0, (Math.hypot(x, y, z) - 0.4) * 2.6)); return p.map((v, i) => v + (q[i] - v) * t); }, only(blend(0.05, ...s), box([0, 1, 0], [2, 1.03, 2], 0.01)), 0.055, 0.05)];
};
const rock = (seed, col) => () => [part(col, lumpy(blend(0.12, egg([0, 0.26, 0], [0.6, 0.42, 0.5]), egg([0.62, 0.16, 0.22], [0.34, 0.27, 0.32]), ...(seed > 1 ? [egg([-0.5, 0.14, 0.35], [0.28, 0.22, 0.26])] : [])), 0.06, 2.2, seed), 0.06, 0.012)];
const mound = () => [part('mound', lumpy(blend(0.2, limb([0, 0, 0], [0.05, 1.5, 0], 0.5, 0.16), limb([0.4, 0, 0.1], [0.42, 0.95, 0.1], 0.3, 0.12), limb([-0.4, 0, -0.1], [-0.36, 0.7, -0.05], 0.28, 0.11)), 0.07, 3), 0.07, 0.018)];
const hill = (seed, w, h, d) => () => [part((x, y, z) => { const p = c3('hill'), q = c3('mound'), t = Math.min(1, Math.max(0, 0.25 + 0.5 * noise(x * 0.08, y * 0.35, z * 0.08 + seed))); return p.map((v, i) => v + (q[i] - v) * t * 0.5); },
  lumpy(lumpy(blend(5, egg([0, 0, 0], [w, h, d]), egg([w * 0.62, 0, d * 0.3], [w * 0.55, h * 0.62, d * 0.6]), egg([-w * 0.66, 0, -d * 0.1], [w * 0.5, h * 0.5, d * 0.6])), 1.6, 0.09, seed), 0.5, 0.3, seed), 2.4, 1.6, { care: 1.6, reach: 14, start: 0.5, far: 60 })];
const cloud = (seed) => () => [part('cloud', lumpy(blend(1.2, egg([0, 0, 0], [5, 3, 2.6]), egg([4.4, 1.2, 0], [3.6, 3.4, 2.5]), egg([-4.2, -0.4, 0], [3.2, 2.2, 2.2]), ...(seed > 1 ? [egg([8, -0.3, 0], [2.6, 2, 2])] : [])), 0.35, 0.5, seed), 0.55, 0.1, { reach: 6, start: 0.2, far: 14, floats: true })];
const puff = () => [part('#ffffff', blend(0.1, ball([0, 0, 0], 0.55), ball([0.46, 0.1, 0.12], 0.4), ball([-0.42, 0.16, -0.14], 0.42), ball([0.05, -0.12, 0.45], 0.36), ball([0.08, 0.42, 0.02], 0.38), ball([-0.12, 0.05, -0.5], 0.33)), 0.11, 0.03, { care: 2 })];
const crumb = () => [part('#ffffff', lumpy(ball([0, 0, 0], 0.5), 0.12, 2), 0.17, 0.05, { floats: true })];

// ---------- pictures for the buttons ----------
const slab = (color) => () => [part(color, lumpy(lumpy(box([0, 0, -0.5], [2.6, 1.72, 0.42], 0.4), 0.07, 0.9, color.length), 0.025, 3), 0.06, 0.004, { floats: true })];
const bigWheel = () => [
  part('dark', lumpy(blend(0.12, ring(2, [0, 0, 0.25], 0.82, 0.17), limb([-0.8, 0.08, 0.2], [0.8, 0.08, 0.2], 0.11), limb([0, 0, 0.2], [0, -0.8, 0.2], 0.12)), 0.03, 3), 0.045, 0.004, { floats: true }),
  part('alloy', lumpy(egg([0, 0.04, 0.32], [0.3, 0.27, 0.16]), 0.015, 4), 0.035, 0.004, { floats: true }),
];
const bigHand = () => [part('skin', lumpy(blend(0.14, egg([0, -0.1, 0], [0.42, 0.44, 0.24]), limb([-0.26, 0.15, 0], [-0.36, 0.72, 0.02], 0.13, 0.12), limb([-0.06, 0.2, 0], [-0.08, 0.86, 0.02], 0.135, 0.125), limb([0.16, 0.18, 0], [0.22, 0.76, 0.02], 0.13, 0.12), limb([0.3, -0.1, 0.05], [0.68, 0.22, 0.14], 0.14, 0.125)), 0.02, 3.5), 0.045, 0.004, { floats: true }),
  part('shirt', lumpy(drum(1, [0, -0.72, 0], 0.36, 0.22, 0.12), 0.03, 4), 0.045, 0.004, { floats: true })];
const house = () => [part('cream', lumpy(join(box([0, -0.35, 0.2], [0.85, 0.65, 0.25], 0.14)), 0.03, 3), 0.05, 0.004, { floats: true }),
  part('red', lumpy(blend(0.1, limb([-1.15, 0.2, 0.25], [0, 1.1, 0.25], 0.2), limb([1.15, 0.2, 0.25], [0, 1.1, 0.25], 0.2), only(turn(box([0, 0.3, 0.2], [0.72, 0.72, 0.2], 0.05), 2, Math.PI / 4, [0, 0.3, 0.2]), box([0, 1, 0.2], [2, 0.8, 0.5], 0.02))), 0.03, 3), 0.05, 0.004, { floats: true }),
  part('teal', lumpy(box([0, -0.62, 0.42], [0.26, 0.4, 0.14], 0.1), 0.02, 4), 0.045, 0.004, { floats: true })];

// a chunky controller of our own design: one stick, one big button
const padBody = (color) => () => [
  part(color, lumpy(lumpy(blend(0.35, box([0, 0.28, 0], [1.25, 0.52, 0.3], 0.28), limb([-1.02, 0.3, 0], [-1.42, -0.78, 0.02], 0.55, 0.4), limb([1.02, 0.3, 0], [1.42, -0.78, 0.02], 0.55, 0.4)), 0.04, 1.3, color.length), 0.018, 3.5), 0.055, 0.004, { floats: true }),
  part('dark', lumpy(join(ring(2, [-0.86, 0.32, 0.56], 0.42, 0.085), ring(2, [0.86, 0.32, 0.56], 0.4, 0.085)), 0.012, 4), 0.034, 0.004, { floats: true }),
  part('dark', join(drum(2, [-0.86, 0.32, 0.3], 0.41, 0.27, 0.02), drum(2, [0.86, 0.32, 0.3], 0.39, 0.27, 0.02)), 0.045, 0.004, { floats: true }),
];
const padStick = () => [part('hub', lumpy(carve(drum(2, [0, 0, 0], 0.32, 0.14, 0.1), 0.08, egg([0, 0, 0.2], [0.21, 0.21, 0.13])), 0.012, 4), 0.034, 0.003, { floats: true })];
const padButton = () => [part('gold', lumpy(egg([0, 0, 0], [0.3, 0.3, 0.2]), 0.016, 4), 0.034, 0.003, { floats: true })];

const at = (parts, t) => parts.map((p) => move(p.shape, t));

// name -> how to make it, and what else is around it to cast soft shading on it
export const MODELS = {
  ute: { parts: ute, near: () => [...shadowPerson().filter((_, i) => i !== 3 && i !== 4), ...wheelAt.flatMap((w) => at(wheel(), w))], sink: 0 },
  wheel: { parts: wheel, near: () => [], lift: 0.52, evenSun: true, extra: () => [box([0.0, 0.75, 0], [0.2, 0.0, 0.0], 0)] },
  legs: { parts: legs, near: () => body().map((p) => p.shape), floor: true },
  body: { parts: body, near: () => [...legs().map((p) => p.shape), ...at(head(), [0, 0.98, 0])], floor: true },
  head: { parts: head, near: () => [move(body()[0].shape, [0, -0.98, 0])] },
  arm: { parts: arm, near: () => [], evenSun: true },
  coin: { parts: coin, near: () => [], evenSun: true },
  gum1: { parts: gum1, floor: true }, gum2: { parts: gum2, floor: true }, gum3: { parts: gum3, floor: true },
  spinifex: { parts: spinifex, floor: true, o: { reach: 0.6 } },
  rock1: { parts: rock(1, 'rock'), floor: true }, rock2: { parts: rock(2, 'rockRed'), floor: true },
  mound: { parts: mound, floor: true },
  hill1: { parts: hill(1, 38, 24, 22), floor: true }, hill2: { parts: hill(2, 52, 15, 24), floor: true },
  cloud1: { parts: cloud(1) }, cloud2: { parts: cloud(2) },
  puff: { parts: puff, evenSun: true }, crumb: { parts: crumb, evenSun: true },
};
export const ICONS = {
  slabTeal: { parts: slab('#1fa39b') }, slabRed: { parts: slab('#e2543a') }, slabCream: { parts: slab('#f3dfc4') },
  bigWheel: { parts: bigWheel }, bigHand: { parts: bigHand }, house: { parts: house }, padTeal: { parts: padBody('#1fa39b') }, padRed: { parts: padBody('#e2543a') }, padStick: { parts: padStick }, padButton: { parts: padButton }, coin: { parts: coin },
};
// soft shadows on the ground: name -> [half width, half length] of the patch
export const SHADOWS = { ute: 5.2, gum1: 11, gum2: 11, gum3: 8, spinifex: 1.7, rock1: 1.9, rock2: 1.9, mound: 3.4 };
const shadowPerson = () => [drum(1, [0, 1.52, 0], 0.56, 0.05, 0.04), ball([0, 1.3, 0], 0.33), limb([0, 0.5, 0], [0, 0.9, 0], 0.3, 0.22), ...mir(0.14).map((x) => limb([x, 0.1, 0], [x, 0.4, 0], 0.14)), limb([0.25, 0.9, 0], [0.6, 1.15, -0.3], 0.09), limb([-0.25, 0.9, 0], [-0.65, 0.65, 0], 0.09)].map((s) => move(s, TRAY_SPOT));
export const uteShadowCasters = () => [...ute().map((p) => p.shape), ...shadowPerson(), ...wheelAt.flatMap((w) => at(wheel(), w))];
