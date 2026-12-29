// Every clay model in the game. Forward is -Z, right is +X, one unit is a metre.
import { signs, SIGN_SHADOW } from './signs.mjs';
import { WEAR, wardrobe, BACKS } from './wardrobe.mjs';
import { EXTRA, extras } from './extras.mjs';
import { GARDEN_CLAY, garden } from './garden.mjs';
import { JUNGLE_CLAY, jungle } from './jungle.mjs';
import { FARM_CLAY, farm } from './farm.mjs';
import { robot } from './robot.mjs';
import { baby } from './baby.mjs';
import { GARAGE_CLAY, garage } from './garage.mjs';
import { readFileSync } from 'fs';
import { LETTERS } from './words.mjs';
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, mirrorX, squash, noise } from './sdf.mjs';

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const C = {
  teal: '#189a93', alloy: '#c3c3d2', dark: '#2f2a48', tyre: '#37303a', hub: '#e9e4ec', red: '#ea2a20', cream: '#f6ecdd',
  seat: '#8a5a3c', shirt: '#dd2f26', navy: '#2c2f5c', skin: '#f3b48e', cheek: '#ee8a76', hair: '#5d3520', hat: '#a96a35', band: '#4a2c1c',
  yellow: '#f4bd1e', gold: '#f7bb1c', goldDeep: '#d98f0c', black: '#1d1820', bark: '#f0dcc0', barkPink: '#d9a583', leaf: '#7f9f4c', leafCool: '#8aa86a',
  dino: '#6fae45', dinoDark: '#4b8f3a', dinoBelly: '#a9cf6d', shark: '#74808f', wood: '#9a5a2c', woodDark: '#7c4522', pink: '#f27fb2', purple: '#9b6bd3', blue: '#4b9be0', tongue: '#ec7f8c', spin: '#cdb552', spinTip: '#e6d58a', rock: '#efb888', rockRed: '#cf6a43', mound: '#c9592f', hill: '#e0704a', hillFar: '#df7f58', hillPale: '#ec8d5e', sand: '#ff9d5c', sandDeep: '#f58c4e', cloud: '#fbe0cc', orange: '#f58a1f',
  cape: '#ff9a1c', tray: '#c3c3d1', ...WEAR, ...EXTRA, ...GARDEN_CLAY, ...JUNGLE_CLAY, ...FARM_CLAY, ...GARAGE_CLAY,
};
const c3 = (c) => (typeof c === 'string' ? hex(C[c] || c) : c);
const part = (color, shape, res = 0.04, err = 0.006, o = {}) => ({ color: c3(color), shape, res, err, ...o });
const mir = (x) => [-x, x];

// ---------- the ute ----------
const BACK = { half: 'back' };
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
  const underFront = join(box([0, 0.76, -1.17], [0.5, 0.13, 1.23], 0.05), ...mir(1.0).map((x) => limb([x, 0.58, -1.0], [x, 0.58, -0.05], 0.07)), drum(0, [0, 0.52, -1.78], 0.09, 0.85));
  const under = join(box([0, 0.76, 1.34], [0.5, 0.13, 1.26], 0.05), box([0, 0.86, 2.66], [0.98, 0.1, 0.06], 0.04),
    drum(0, [0, 0.52, 1.28], 0.12, 0.85),
    ...mir(0.93).map((x) => lumpy(box([x, 0.6, 2.05], [0.24, 0.34, 0.04], 0.03), 0.01, 4, x)));
  const dx = 0.44; // the driver sits on the right
  return [
    part('teal', lumpy(cab, 0.016, 2.4), 0.045, 0.009),
    part('teal', lumpy(nose, 0.028, 2.2, 4), 0.045, 0.009),
    part('teal', lumpy(doors, 0.012, 4, 2), 0.035, 0.007),
    part('tray', lumpy(tray, 0.013, 3, 7), 0.036, 0.009, BACK),
    part('alloy', lumpy(rack, 0.02, 3.4, 9), 0.034, 0.009, BACK),
    part('alloy', lumpy(bar, 0.02, 3.4, 1), 0.034, 0.009),
    part('dark', lumpy(snorkel, 0.018, 3.6), 0.034, 0.006),
    part('dark', underFront, 0.045, 0.01),
    part('dark', under, 0.045, 0.01, BACK),
    part('dark', join(box([0, 1.45, -1.08], [0.82, 0.1, 0.1], 0.06), ...mir(1.17).map((x) => box([x, 1.72, -1.12], [0.11, 0.13, 0.05], 0.05)), ...mir(1.05).map((x) => limb([x - Math.sign(x) * .1, 1.6, -1.14], [x + Math.sign(x) * .05, 1.68, -1.12], 0.025)), box([0, 1.18, -2.77], [0.44, 0.17, 0.05], 0.04)), 0.04, 0.008),
    part('hub', join(...[-0.12, 0, 0.12].map((y) => box([0, 1.18 + y, -2.82], [0.4, 0.025, 0.02], 0.02))), 0.025, 0.006),
    part('cream', lumpy(join(...mir(0.62).map((x) => egg([x, 1.18, -2.77], [0.15, 0.15, 0.09]))), 0.014, 5), 0.034, 0.005),
    part('cream', lumpy(join(...[-0.45, 0.2].map((x) => ball([x, 2.6, 0.02], 0.12))), 0.022, 4.5), 0.034, 0.005, BACK),
    part('dark', join(...[-0.45, 0.2].map((x) => limb([x, 2.46, 0.08], [x, 2.52, 0.06], 0.06))), 0.03, 0.006, BACK),
    part('orange', join(...mir(0.88).map((x) => egg([x, 1.2, -2.72], [0.08, 0.09, 0.06]))), 0.03, 0.005),
    part('orange', join(...mir(0.6).map((x) => box([x, 0.87, 2.72], [0.09, 0.08, 0.04], 0.035))), 0.03, 0.005, BACK),
    part('red', lumpy(join(...mir(0.86).map((x) => box([x, 0.87, 2.73], [0.17, 0.11, 0.06], 0.05))), 0.006, 6), 0.03, 0.005, BACK),
    part('cream', lumpy(box([0, 0.87, 2.73], [0.33, 0.11, 0.04], 0.04), 0.006, 6), 0.03, 0.005, BACK),
    part('seat', join(...mir(dx).map((x) => join(box([x, 1.27, -0.22], [0.3, 0.26, 0.08], 0.07), box([x, 1.06, -0.5], [0.3, 0.1, 0.3], 0.08)))), 0.045, 0.01),
    // the steering wheel; the driver is a separate character
    part('dark', turn(ring(2, [dx, 1.56, -0.96], 0.2, 0.032), 0, -0.35, [dx, 1.56, -0.96]), 0.028, 0.005),
  ];
}

// Things turned like pottery on a wheel, so every edge is a clean circle.
// rows: [radius, height, which way it faces: outwards, up, colour]; colours can also change around the wheel, in sharp-edged slices
function pottery({ rows, axis = 1, K = 32, slices = 1, paint, at = [0, 0, 0], stretch = [1, 1], wob = 0, amp = 0, wave, join: seam }) {
  const P = [], N = [], C = [], I = [], o = [[1, 2, 0], [0, 2, 1], [0, 1, 2]][axis], per = Math.round(K / slices), flip = axis === 1 ? 1 : 0;
  for (let s = 0; s < slices; s++) rows.forEach(([r, h, n, u, c], j) => { for (let i = 0; i <= per; i++) {
    const a = (s + i / per) / slices * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), l = Math.hypot(n, u), q = 1 + wob * noise(x * 1.7 + 3, y * 1.7, 5) + (wave ? wave[0] * Math.min(1, j / 3) * Math.cos(a * wave[1]) : 0), p = [0, 0, 0], g = [0, 0, 0];
    p[o[0]] = x * r * q * stretch[0]; p[o[1]] = y * r * q * stretch[1]; p[o[2]] = h; const e = 0.02, bump = (a) => amp * noise(a[0] * 5, a[1] * 5, a[2] * 5 + 3), d = bump(p) - (seam && r > seam[1] ? seam[2] * Math.exp(-(((a - seam[0]) / 0.09) ** 2)) : 0); g[o[0]] = x * n / l; g[o[1]] = y * n / l; g[o[2]] = u / l;
    if (amp) { const s = p.map((v, k) => { const w = p.slice(); w[k] += e; return (bump(w) - bump(p)) / e; }), t = s[0] * g[0] + s[1] * g[1] + s[2] * g[2], q3 = g.map((v, k) => v - 1.6 * (s[k] - t * v)), m = Math.hypot(...q3); q3.forEach((v, k) => { g[k] = v / m; }); }
    P.push(...p.map((v, k) => v + g[k] * d + at[k])); N.push(...g); C.push(...(paint ? paint(s) : c));
    if (j < rows.length - 1 && i < per) { const b = P.length / 3 - 1, t = b + per + 1; I.push(...(flip ? [b, b + 1, t, b + 1, t + 1, t] : [b, t, b + 1, b + 1, t, t + 1])); }
  } });
  return { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), I: new Uint32Array(I) };
}
const bothSides = (rows) => [...rows, ...rows.slice().reverse().map(([r, h, n, u, c]) => [r, -h, n, -u, c])];

const wheel = () => {
  const tread = [], H = c3('hub'), D = c3('#b9b0c4');
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; tread.push(turn(box([0, 0.5, 0], [0.19, 0.035, 0.05], 0.03), 0, a)); }
  const rim = bothSides([[0.01, 0.142, 0, 1, H], [0.1, 0.142, 0, 1, H], [0.19, 0.142, 0, 1, H], [0.212, 0.143, -0.3, 1, D], [0.222, 0.152, -1, 0.4, D], [0.224, 0.154, -1, 0.5, H], [0.234, 0.17, -0.5, 1, H], [0.25, 0.174, 0.1, 1, H], [0.266, 0.166, 0.8, 0.8, H], [0.276, 0.13, 1, 0.1, H]]);
  return [
    part('tyre', lumpy(blend(0.03, carve(drum(0, [0, 0, 0], 0.5, 0.19, 0.1), 0.04, ...mir(0.2).map((x) => drum(0, [x, 0, 0], 0.27, 0.1, 0.02))), ...tread), 0.018, 3.6), 0.04, 0.013, { care: 4 }),
    { ...part('hub', carve(drum(0, [0, 0, 0], 0.27, 0.172, 0.03), 0.01, ...mir(0.172).map((x) => drum(0, [x, 0, 0], 0.22, 0.03, 0.01)))), made: () => pottery({ rows: rim, axis: 0, K: 26, wob: 0.05, amp: 0.012 }) },
    ...mir(1).map((s) => part('alloy', only(join(egg([s * 0.142, 0, 0], [0.05, 0.075, 0.075]), ...[0, 1, 2, 3, 4].map((i) => ball([s * 0.142, Math.cos(i * 1.2566) * 0.142, Math.sin(i * 1.2566) * 0.142], 0.03))), box([s * 0.24, 0, 0], [0.102, 1, 1], 0.001)), 0.02, 0.005, { care: 2 })),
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
  return [
    part('skin', lumpy(blend(0.03, egg(h, [0.34, 0.32, 0.32]), ball([0, 0.27, -0.335], 0.055), ...mir(0.34).map((x) => ball([x, 0.27, 0.01], 0.075))), 0.009, 4.5), 0.03, 0.005),
    part('black', join(...mir(0.125).map((x) => egg([x, 0.33, -0.31], [0.04, 0.05, 0.03]))), 0.016, 0.003),
    part('cream', join(...mir(0.125).map((x) => ball([x + 0.014, 0.35, -0.338], 0.011))), 0.008, 0.002),
    part('cheek', join(...mir(0.21).map((x) => egg([x, 0.22, -0.265], [0.06, 0.045, 0.03]))), 0.018, 0.004),
    part('#b8402f', path([-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1].map((k) => { const x = k * 0.105, y = 0.128 + 0.056 * k * k; return [x, y, -0.32 * Math.sqrt(1 - (x / 0.34) ** 2 - ((y - 0.3) / 0.32) ** 2) - 0.012]; }), [0.009, 0.011, 0.013, 0.014, 0.014, 0.014, 0.013, 0.011, 0.009], 0.01), 0.0075, 0.0011, { care: 3 }),
  ];
};
const hatBush = () => {
  const y0 = (x, z) => 0.52 + 0.035 * noise(x * 3.1 + 4, z * 3.1, 2.2) + 0.16 * x * x, th = 0.027;
  const brim = { f: (x, y, z) => (Math.hypot(Math.max((Math.hypot(x / 0.62, z / 0.6) - 1) * 0.6 + th, 0), y - y0(x, z)) - th) * 0.85, b: [-0.66, 0.4, -0.64, 0.66, 0.72, 0.64] };
  return [
    part('hat', lumpy(blend(0.07, brim,
      carve(egg([0, 0.56, 0], [0.31, 0.29, 0.33]), 0.1, limb([0, 0.96, -0.3], [0, 0.96, 0.3], 0.13))), 0.01, 5), 0.032, 0.005),
    part('band', lumpy(only(egg([0, 0.565, 0], [0.33, 0.3, 0.35]), box([0, 0.61, 0], [0.5, 0.04, 0.5], 0.03)), 0.006, 6), 0.026, 0.005),
  ];
};
const hatCap = () => { // a silly propeller cap
  const c = [c3('red'), c3('yellow'), c3('blue')], rows = [];
  for (let i = 0; i <= 11; i++) { const a = 0.03 + i / 11 * 1.6, r = Math.sin(a), h = Math.cos(a); rows.push([r, 0.5 + 0.36 * h, r, h * 1.1]); } rows.push([0.93, 0.478, 0, -1], [0.3, 0.478, 0, -1]);
  return [
    { ...part('red', only(egg([0, 0.5, 0], [0.4, 0.36, 0.41]), box([0, 0.9, 0], [0.6, 0.42, 0.6], 0.04))), made: () => pottery({ rows, K: 48, slices: 6, paint: (s) => c[s % 3], stretch: [0.4, 0.41], amp: 0.007 }) },
    part('red', lumpy(only(egg([0, 0.5, -0.3], [0.33, 0.045, 0.36]), box([0, 0.5, -0.6], [0.5, 0.2, 0.42], 0.03)), 0.006, 5), 0.03, 0.005),
    part('yellow', lumpy(join(limb([0, 0.84, 0], [0, 0.96, 0], 0.035), egg([0.17, 0.97, 0], [0.17, 0.03, 0.07]), egg([-0.17, 0.97, 0], [0.17, 0.03, 0.07])), 0.004, 6), 0.022, 0.004),
  ];
};
const hatPink = () => [ // a floppy pink hat with a flower
  part('pink', lumpy(blend(0.08, drum(1, [0, 0.52, 0], 0.55, 0.045, 0.04), only(egg([0, 0.52, 0], [0.36, 0.34, 0.37]), box([0, 0.9, 0], [0.6, 0.42, 0.6], 0.05))), 0.022, 4), 0.034, 0.005),
  part('purple', lumpy(only(egg([0, 0.52, 0], [0.385, 0.355, 0.395]), box([0, 0.6, 0], [0.6, 0.04, 0.6], 0.03)), 0.006, 6), 0.028, 0.005),
  part('cream', lumpy(join(...[0, 1, 2, 3, 4].map((i) => ball([0.2 + Math.cos(i * 1.2566) * 0.075, 0.68 + Math.sin(i * 1.2566) * 0.075, -0.31], 0.052))), 0.004, 6), 0.022, 0.004),
  part('yellow', ball([0.2, 0.68, -0.35], 0.045), 0.02, 0.004),
];
const arm = () => [ // pivot at the shoulder, hanging down
  part('shirt', lumpy(limb([0, 0, 0], [0, -0.27, 0], 0.1, 0.105), 0.012, 6), 0.028, 0.005),
  part('skin', lumpy(blend(0.05, limb([0, -0.27, 0], [0, -0.42, 0], 0.07), egg([0, -0.5, 0], [0.105, 0.11, 0.1]), limb([0.05, -0.47, -0.06], [0.1, -0.44, -0.1], 0.04)), 0.006, 6), 0.026, 0.004),
];

// ---------- things to collect ----------
const coinBody = blend(0.02, carve(drum(2, [0, 0, 0], 0.6, 0.13, 0.055), 0.025, drum(2, [0, 0, 0.135], 0.445, 0.065, 0.012), drum(2, [0, 0, -0.135], 0.445, 0.065, 0.012)));
const turned = () => {
  const A = c3('gold'), B = c3('goldDeep'), D = c3('#b8730a');
  const rows = [...[0.02, 0.12, 0.2, 0.27, 0.34, 0.405].map((r) => [r, 0.071, 0, 1, B]), [0.436, 0.071, -0.3, 1, D], [0.445, 0.082, -1, 0.35, D], [0.446, 0.084, -1, 0.35, A], [0.452, 0.112, -1, 0.45, A], [0.474, 0.129, -0.5, 1, A], [0.51, 0.132, 0, 1, A], [0.548, 0.13, 0.15, 1, A], [0.58, 0.112, 0.75, 1, A], [0.597, 0.078, 1, 0.3, A], [0.602, 0.02, 1, 0, A]];
  return pottery({ rows: bothSides(rows), axis: 2, K: 56, wob: 0.045, amp: 0.016, join: [2.3, 0.45, 0.03] });
};
const coinFar = () => { const A = c3('gold'), B = c3('goldDeep'); return [ // the same coin with far fewer triangles, for further down the road
  { ...part('gold', coinBody), made: () => pottery({ rows: bothSides([[0.02, 0.071, 0, 1, B], [0.42, 0.071, 0, 1, B], [0.446, 0.084, -1, 0.5, A], [0.48, 0.129, -0.4, 1, A], [0.55, 0.129, 0.2, 1, A], [0.602, 0.03, 1, 0.1, A]]), axis: 2, K: 22, wob: 0.045, amp: 0.016 }) },
  ...[1, -1].map((s) => part('gold', only(limb([0, -0.19, s * 0.055], [0, 0.19, s * 0.055], 0.105), box([0, 0, s * 0.3], [1, 1, 0.24], 0.01)), 0.035, 0.016, { care: 2 })),
]; };
const coinTiny = () => { const A = c3('gold'), B = c3('goldDeep'); return [ // and with hardly any, for when it's only a few dots across
  { ...part('gold', coinBody), made: () => pottery({ rows: bothSides([[0.02, 0.071, 0, 1, B], [0.44, 0.075, -0.3, 0.8, B], [0.49, 0.129, -0.2, 1, A], [0.6, 0.06, 0.9, 0.5, A]]), axis: 2, K: 14, wob: 0.045, amp: 0.016 }) },
  ...[1, -1].map((s) => part('gold', only(limb([0, -0.19, s * 0.055], [0, 0.19, s * 0.055], 0.105), box([0, 0, s * 0.3], [1, 1, 0.24], 0.01)), 0.07, 0.03, { care: 1 })),
]; };
const coinNear = () => { const [body, ...ones] = coin(), A = c3('gold'), B = c3('goldDeep'); return [{ ...body, made: () => pottery({ rows: bothSides([[0.02, 0.071, 0, 1, B], [0.27, 0.071, 0, 1, B], [0.405, 0.071, 0, 1, B], [0.436, 0.071, -0.3, 1, c3('#b8730a')], [0.446, 0.084, -1, 0.35, A], [0.474, 0.129, -0.5, 1, A], [0.51, 0.132, 0, 1, A], [0.565, 0.124, 0.3, 1, A], [0.597, 0.078, 1, 0.3, A], [0.602, 0.02, 1, 0, A]]), axis: 2, K: 40, wob: 0.045, amp: 0.016, join: [2.3, 0.45, 0.03] }) }, ...ones.map((p) => ({ ...p, err: 0.006, care: 3 }))]; }; // the ones on the road: the same coin again, made to be drawn ten at a time
const coin = () => [
  { ...part('gold', coinBody), made: turned },
  ...[1, -1].map((s) => part('gold', only(lumpy(limb([0.01, -0.19, s * 0.055], [-0.015, 0.19, s * 0.055], 0.112, 0.098), 0.02, 4.2), box([0, 0, s * 0.3], [1, 1, 0.24], 0.01)), 0.021, 0.0025, { care: 4 })),
];

// ---------- the desert ----------
// Fat trunks rolled between two hands, and treetops of squashed balls, each a slightly different green.
// Kept smooth: the thumb dents are pressed in by the shader, and small lumps here would only turn into flat facets.
function gum(seed, trunk, forks, clumps, cool) {
  const fat = 1.5, wood = blend(0.34, path(trunk.map((t) => t.slice(0, 3)), trunk.map((t) => t[3] * fat), 0.2),
    ...forks.map((f) => path(f.map((t) => t.slice(0, 3)), f.map((t) => t[3] * 1.65), 0.16)),
    ...[0, 1, 2, 3].map((i) => limb([0, 0.24, 0], [Math.cos(i * 1.6 + seed) * 0.62, 0.02, Math.sin(i * 1.6 + seed) * 0.62], 0.26, 0.13)));
  const balls = clumps.map(([x, y, z, r], i) => egg([x, y, z], [r * 1.12, r * (0.78 + 0.07 * Math.sin(i * 2.1 + seed)), r * 1.05])), leaf = blend(0.16, ...balls);
  const a = c3('bark'), b = c3('barkPink'), p = c3('leaf'), q = c3(cool ? 'leafCool' : 'leaf');
  return [
    part((x, y, z) => { const n = noise(x * 1.5 + seed, y * 0.9, z * 1.5); const t = Math.min(1, Math.max(0, (n - 0.12) * 5)) * 0.85; return a.map((v, i) => v + (b[i] - v) * t); },
      lumpy(wood, 0.05, 1.1, seed), 0.075, 0.016, { care: 3.4 }),
    part((x, y, z) => { let near = 1e9, k = 0; balls.forEach((s, i) => { const d = s.f(x, y, z); if (d < near) { near = d; k = i; } }); const t = 0.5 + 0.5 * Math.sin(k * 2.4 + seed), l = 0.90 + 0.2 * (0.5 + 0.5 * Math.sin(k * 4.1 + seed * 2)); return p.map((v, i) => (v + (q[i] - v) * t) * l); },
      lumpy(leaf, 0.09, 0.9, seed), 0.12, 0.024, { care: 3.4 }),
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

const spinifex = () => { // fat little cones pushed into a ball
  const s = [egg([0, 0.08, 0], [0.46, 0.38, 0.46])];
  for (let i = 0; i < 19; i++) { const u = (i + 0.5) / 19, a = i * 2.39996, y = 1 - u * 0.94, r = Math.sqrt(1 - y * y), l = 0.80 + 0.12 * noise(i * 3.3, 1, 2); s.push(limb([0, 0.08, 0], [Math.cos(a) * r * l, 0.08 + y * l * 0.86, Math.sin(a) * r * l], 0.23, 0.055)); }
  const p = c3('spin'), q = c3('spinTip');
  return [part((x, y, z) => { const t = Math.min(1, Math.max(0, (Math.hypot(x, y, z) - 0.42) * 2.4)); return p.map((v, i) => v + (q[i] - v) * t); }, only(blend(0.06, ...s), box([0, 1, 0], [2, 1.03, 2], 0.01)), 0.05, 0.03)];
};
const rock = (seed, col) => () => [part(col, lumpy(blend(0.05, egg([0, 0.3, 0], [0.62, 0.48, 0.52]), egg([0.72, 0.18, 0.26], [0.36, 0.31, 0.34]), ...(seed > 1 ? [egg([-0.62, 0.16, 0.36], [0.3, 0.25, 0.28])] : [egg([0.5, 0.12, -0.42], [0.24, 0.2, 0.22])])), 0.04, 1.3, seed), 0.05, 0.012, { care: 2.6 })];
const mound = () => [part('mound', lumpy(blend(0.16, limb([0, 0, 0], [0.05, 1.5, 0], 0.58, 0.24), limb([0.46, 0, 0.1], [0.47, 0.95, 0.1], 0.36, 0.19), limb([-0.46, 0, -0.1], [-0.42, 0.7, -0.05], 0.34, 0.18)), 0.05, 1.6), 0.07, 0.01, { care: 3 })];
// layers of clay in three oranges, rolled out and laid one on another
const layers = (y, x, z, tall, seed) => y / tall + 0.22 * noise(x / tall * 0.28 + seed, 3, z / tall * 0.28);
const hill = (seed, w, h, d) => () => { const tall = 4.6, tones = ['hill', 'mound', 'hillPale'].map(c3); return [part((x, y, z) => { const u = layers(y, x, z, tall, seed), i = Math.floor(u), f = Math.min(1, Math.max(0, (u - i - 0.78) / 0.22)), k = [0, 2, 0, 1, 0, 2, 1, 0], A = tones[k[((i % 8) + 8) % 8]], B = tones[k[(((i + 1) % 8) + 8) % 8]]; return A.map((v, n) => tones[0][n] * 0.35 + 0.65 * (v + (B[n] - v) * f)); },
  (() => { const s = lumpy(blend(5, egg([0, 0, 0], [w, h, d]), egg([w * 0.62, 0, d * 0.3], [w * 0.55, h * 0.62, d * 0.6]), egg([-w * 0.66, 0, -d * 0.1], [w * 0.5, h * 0.5, d * 0.6])), 1.3, 0.07, seed); return { b: s.b, f: (x, y, z) => { const u = layers(y, x, z, tall, seed), e = Math.abs(u - Math.round(u)); return s.f(x, y, z) + 0.55 * Math.exp(-e * e * 70); } }; })(), 1.4, 0.12, { care: 1.6, reach: 14, start: 0.5, far: 60 })]; };
const dune = () => [part((x, y, z) => { const p = c3('sand'), q = c3('sandDeep'), t = Math.min(1, Math.max(0, 0.35 + 0.6 * noise(x * 0.2, 1, z * 0.3))); return p.map((v, i) => v + (q[i] - v) * t); }, // a fat blob of clay sitting on the ground, bulging over its own edge
  lumpy(blend(1.1, egg([0, 0.25, 0], [7.6, 2.0, 3.9]), egg([5.4, 0.2, 1.5], [5.0, 1.4, 3.0]), egg([-5.6, 0.18, -0.7], [4.6, 1.15, 2.8])), 0.2, 0.34, 4), 0.42, 0.06, { reach: 4, start: 0.1, far: 14, care: 2 })];
// lightning: a hand-rolled forked strand, thick at the cloud and pointed at the ground, one unit tall
const strike = (seed, turns, forks) => () => { const at = (list, r0, r1) => list.slice(1).map((p, i) => limb([...list[i], 0], [...p, 0], r0 + (r1 - r0) * i / (list.length - 1), r0 + (r1 - r0) * (i + 1) / (list.length - 1))); return [part('#ffd84d', lumpy(blend(0.012, ...at(turns, 0.030, 0.011), ...forks.flatMap((f) => at(f, 0.017, 0.007))), 0.0035, 22, seed), 0.008, 0.0009, { floats: true })]; };
const bolt1 = strike(1, [[0.02, 1.02], [-0.05, 0.86], [0.035, 0.80], [-0.075, 0.60], [0.015, 0.53], [-0.06, 0.33], [0.02, 0.27], [-0.03, 0]], [[[0.035, 0.80], [0.13, 0.67], [0.10, 0.62], [0.20, 0.46], [0.18, 0.41], [0.235, 0.30]], [[-0.075, 0.60], [-0.16, 0.50], [-0.14, 0.45], [-0.215, 0.31]], [[0.015, 0.53], [0.075, 0.41], [0.06, 0.36], [0.10, 0.22]]]);
const bolt2 = strike(2, [[-0.03, 1.02], [0.06, 0.88], [-0.01, 0.80], [0.085, 0.64], [0.02, 0.57], [0.10, 0.36], [0.045, 0.30], [0.08, 0]], [[[-0.01, 0.80], [-0.10, 0.70], [-0.075, 0.64], [-0.18, 0.48], [-0.16, 0.42], [-0.23, 0.24]], [[0.085, 0.64], [0.17, 0.53], [0.15, 0.48], [0.21, 0.35]], [[-0.075, 0.64], [-0.045, 0.52], [-0.075, 0.42]]]);
const cloud = (seed) => () => [part('cloud', lumpy(blend(1.2, egg([0, 0, 0], [5, 3, 2.6]), egg([4.4, 1.2, 0], [3.6, 3.4, 2.5]), egg([-4.2, -0.4, 0], [3.2, 2.2, 2.2]), ...(seed > 1 ? [egg([8, -0.3, 0], [2.6, 2, 2])] : [])), 0.35, 0.5, seed), 0.55, 0.1, { reach: 6, start: 0.2, far: 14, floats: true })];
const puff = () => [part('#ffffff', lumpy(blend(0.06, ball([0, 0, 0], 0.55), ball([0.46, 0.1, 0.12], 0.4), ball([-0.42, 0.16, -0.14], 0.42), ball([0.05, -0.12, 0.45], 0.36), ball([0.08, 0.42, 0.02], 0.38), ball([-0.12, 0.05, -0.5], 0.33)), 0.03, 2.5), 0.11, 0.06, { care: 1.6 })];
// a ring of little foam balls, squashed together round the shark's fin
const foam = () => [part('#b9dcec', only(blend(0.05, ...Array.from({ length: 13 }, (_, i) => { const a = i / 13 * Math.PI * 2, k = 1 + 0.12 * Math.sin(i * 2.9); return egg([Math.cos(a) * 0.52 * k, 0.03, 0.1 + Math.sin(a) * 1.42 * k], [0.2 + 0.05 * Math.sin(i * 4.1), 0.17 + 0.06 * Math.sin(i * 2.3), 0.25]); })), box([0, 0.5, 0], [2, 0.54, 3], 0.01)), 0.07, 0.016, { care: 2.4 }),
  part('#8fcdea', only(join(...mir(1).map((s) => path([[s * 0.42, 0.0, 1.5], [s * 0.8, 0.02, 2.4], [s * 1.35, 0, 3.4]], [0.12, 0.15, 0.04], 0.05))), box([0, 0.5, 2], [2, 0.54, 3], 0.01)), 0.07, 0.016, { care: 2.4 })];
// a raindrop, squashed where it lands: a thin blob with uneven fat fingers
const splat = () => [part('#ffffff', only(lumpy(blend(0.12, egg([0, 0, 0], [0.66, 0.24, 0.6]), ...[[0.2, 0.68, 0.27], [1.45, 0.60, 0.22], [2.5, 0.74, 0.25], [3.8, 0.60, 0.29], [5.0, 0.70, 0.23]].flatMap(([a, l, r]) => [limb([0, 0.02, 0], [Math.cos(a) * l, 0.02, Math.sin(a) * l], 0.24, r * 0.85), egg([Math.cos(a) * l, 0.02, Math.sin(a) * l], [r, r * 0.8, r])])), 0.025, 3), box([0, 0.5, 0], [2, 0.5, 2], 0.01)), 0.085, 0.035, { floats: true, care: 2 })];
const crumb = () => [part('#ffffff', lumpy(egg([0, 0, 0], [0.54, 0.44, 0.5]), 0.06, 1.4), 0.12, 0.03, { floats: true })];
const bead = () => [{ ...part('#ffffff', ball([0, 0, 0], 0.5)), made: () => pottery({ rows: [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = 0.02 + i / 6 * 3.1; return [Math.sin(a) * 0.5, Math.cos(a) * 0.5, Math.sin(a), Math.cos(a), c3('#ffffff')]; }), K: 11, amp: 0.03 }) }];

// ---------- the long-necked dinosaur ---------- body, bendy neck, head and jaw
// Darker patches: thin scraps of clay pressed on here and there, a bit ragged at the edge. Each is [x, y, z, size]. None sit across the join between neck and body
const plump = (s, d) => ({ b: s.b.map((v, i) => (i < 3 ? v - d : v + d)), f: (x, y, z) => s.f(x, y, z) - d });
const patches = (on, spots) => only(plump(on, 0.05), lumpy(join(...spots.map(([x, y, z, r]) => ball([x, y, z], r))), 0.09, 1.7, 3), 0.05);
const skinned = (belly = -99) => (x, y, z) => { const k = Math.min(1, Math.max(0, (belly - y) * 1.6)); return c3('dino').map((v, i) => v + (c3('dinoBelly')[i] - v) * k); };
const BODY_SPOTS = [[0.75, 2.75, -1.9, 0.34], [-0.85, 3.05, -1.8, 0.42], [1.65, 3.3, -0.9, 0.4], [-1.75, 3.0, -0.6, 0.44], [1.35, 1.5, -1.6, 0.34], [1.7, 4.0, 0.9, 0.62], [-1.75, 4.1, 0.6, 0.66], [0.2, 5.1, 1.4, 0.7], [1.55, 4.3, 2.4, 0.5], [-1.4, 4.4, 2.3, 0.56], [0.1, 3.9, 4.0, 0.5], [0.3, 2.6, 5.7, 0.36], [1.9, 3.2, 0.0, 0.38], [-1.95, 3.1, 1.6, 0.42], [1.2, 1.9, 2.9, 0.4], [-1.4, 1.8, -1.6, 0.38]];
const NECK_SPOTS = [[0.85, 3.4, 0.3, 0.42], [-0.85, 3.7, 0.1, 0.46], [0.0, 3.6, -1.0, 0.36], [0.5, 4.6, -0.6, 0.34], [0.3, 4.7, 0.6, 0.42], [-0.45, 5.6, 0.4, 0.4], [0.6, 5.7, -0.1, 0.36], [0.1, 6.7, 0.5, 0.34], [-0.5, 7.2, 0.1, 0.27]];
const bodyShape = () => lumpy(blend(0.7, egg([0, 3.5, 0.6], [1.85, 1.6, 2.6]), limb([0, 3.7, -0.5], [0, 4.0, -1.15], 1.6, 1.36),
    ...mir(1.12).flatMap((x) => [limb([x, 3.0, -0.9], [x * 1.06, 0.5, -1.0], 0.78, 0.66), limb([x, 3.0, 2.0], [x * 1.06, 0.5, 2.2], 0.85, 0.68)]),
    path([[0, 3.5, 2.6], [0.1, 2.7, 4.6], [0.5, 1.7, 6.4], [1.3, 1.2, 7.8]], [1.15, 0.72, 0.4, 0.16], 0.3)), 0.09, 1.1);
const dinoBody = () => [
  part(skinned(2.55), bodyShape(), 0.17, 0.04, { care: 3, reach: 3 }), part('dinoDark', patches(bodyShape(), BODY_SPOTS), 0.1, 0.02, { care: 2, reach: 3 }),
  part('cream', join(...mir(1).flatMap((s) => [-1.0, 2.2].flatMap((z) => [-0.32, 0, 0.32].map((d) => egg([s * 1.19 + d, 0.17, z - 0.64 + Math.abs(d) * 0.35], [0.16, 0.17, 0.14]))))), 0.07, 0.015),
];
const NECK = 8;
const neckShape = () => lumpy(blend(0.8, limb([0, 0, 0], [0, NECK, 0], 0.98, 0.46), limb([0, 0, 0], [0, 3.5, 0], 1.78, 0.75)), 0.05, 1.2, 4);
const dinoNeck = () => [ // flares out at the bottom, so it flows out of the shoulders
  part(skinned(), neckShape(), 0.27, 0, { raw: true }), part('dinoDark', patches(neckShape(), NECK_SPOTS), 0.13, 0, { raw: true })];
const dinoHead = () => [ // joins the neck at the origin, looks along -Z
  part(skinned(), lumpy(blend(0.22, egg([0, 0.12, -0.45], [0.62, 0.56, 0.8]), only(egg([0, 0.02, -1.3], [0.52, 0.42, 0.68]), box([0, 0.4, -1.3], [1, 0.5, 1], 0.08)), ...mir(0.4).map((x) => ball([x, 0.46, -0.72], 0.2))), 0.03, 2.4), 0.075, 0.012),
  part('cream', join(...mir(0.4).map((x) => ball([x, 0.62, -0.82], 0.22)), ...mir(0.11).map((x) => box([x, -0.14, -1.82], [0.09, 0.12, 0.05], 0.045))), 0.045, 0.007),
  part('black', join(...mir(0.37).map((x) => ball([x, 0.66, -0.99], 0.105)), ...mir(0.17).map((x) => ball([x, 0.27, -1.84], 0.05))), 0.03, 0.006),
];
const dinoJaw = () => [ // hinge at the origin
  part('dinoBelly', lumpy(blend(0.1, egg([0, -0.1, -0.75], [0.45, 0.17, 0.82]), ball([0, -0.02, 0], 0.26)), 0.02, 3), 0.065, 0.012),
  part('tongue', lumpy(egg([0, 0.03, -0.75], [0.28, 0.08, 0.6]), 0.012, 3), 0.05, 0.01),
];

// ---------- the shark: its fin is a saw ----------
const shark = () => [
  part((x, y, z) => { const t = Math.min(1, Math.max(0, (-0.12 - y + 0.06 * z) * 9)); return c3('shark').map((v, i) => v + (c3('cream')[i] - v) * t); },
    lumpy(blend(0.3, egg([0, 0, 0], [0.98, 0.85, 2.2]), egg([0, 0.05, -1.75], [0.74, 0.6, 1.0]), limb([0, 0.05, 1.6], [0, 0.15, 3.1], 0.55, 0.2),
      squash(limb([0, 0.15, 3.0], [0, 1.15, 3.8], 0.42, 0.14), 2.6), squash(limb([0, 0.1, 3.0], [0, -0.55, 3.6], 0.36, 0.12), 2.6), ...mir(1).map((s) => limb([s * 0.7, -0.25, -0.5], [s * 1.7, -0.65, 0.35], 0.26, 0.08))), 0.03, 2), 0.09, 0.016),
  part('shark', lumpy(squash(blend(0.12, limb([0, 0.45, 0.05], [0, 2.75, 0.95], 0.98, 0.2), ...[0, 1, 2, 3, 4, 5].map((i) => ball([0, 1.12 + i * 0.3, -0.72 + i * 0.235], 0.17))), 3.4), 0.012, 3), 0.06, 0.012),
  part('cream', join(...mir(0.52).map((x) => ball([x, 0.36, -2.02], 0.17)), ...[-0.3, -0.1, 0.1, 0.3].map((x) => box([x, -0.13, -2.62 + Math.abs(x) * 0.55], [0.075, 0.09, 0.05], 0.04))), 0.036, 0.006),
  part('black', join(...mir(0.54).map((x) => ball([x, 0.39, -2.15], 0.085))), 0.026, 0.005),
  part('#b8402f', path([[-0.56, -0.02, -2.18], [-0.32, -0.14, -2.5], [0, -0.17, -2.66], [0.32, -0.14, -2.5], [0.56, -0.02, -2.18]], 0.045, 0.02), 0.03, 0.006),
];

// ---------- the treasure chest ---------- the front (with the latch) faces +Z
const planks = (x, y, z) => { const t = Math.abs(((y * 2.6 + 0.25) % 1 + 1) % 1 - 0.5) > 0.42 ? 1 : 0; return c3('wood').map((v, i) => v + (c3('woodDark')[i] - v) * t); };
const lighter = (parts, k = 4.5) => parts().map((p) => ({ ...p, err: (p.err || 0.004) * k, care: 1.4 })); // for when it's still a long way off
const chestBase = () => [
  part(planks, lumpy(carve(box([0, 0.7, 0], [1.55, 0.7, 1.0], 0.1), 0.05, box([0, 1.2, 0], [1.36, 1.0, 0.82], 0.08)), 0.018, 2.5), 0.05, 0.005),
  part('gold', lumpy(join(...mir(0.95).map((x) => carve(box([x, 0.7, 0], [0.15, 0.74, 1.07], 0.068), 0.03, box([x, 1.2, 0], [0.4, 1.02, 0.84], 0.05))), carve(box([0, 1.33, 0], [1.63, 0.105, 1.09], 0.075), 0.03, box([0, 1.3, 0], [1.38, 0.4, 0.84], 0.05)), box([0, 1.12, 1.08], [0.26, 0.24, 0.08], 0.075)), 0.008, 2.4), 0.032, 0.0025),
  part('dark', join(ball([0, 1.16, 1.15], 0.07), limb([0, 1.14, 1.15], [0, 1.02, 1.15], 0.04)), 0.02, 0.002),
];
const chestLid = () => [ // hinge along the back edge, at the origin; the lid reaches towards +Z
  part((x, y, z) => { const a = Math.atan2(y, z - 1.0) * 1.9, t = Math.abs((a % 1 + 1) % 1 - 0.5) > 0.42 ? 1 : 0; return c3('wood').map((v, i) => v + (c3('woodDark')[i] - v) * t); },
    lumpy(carve(only(drum(0, [0, 0, 1.0], 1.0, 1.55, 0.1), box([0, 1, 1.0], [2, 1.0, 2], 0.02)), 0.04, drum(0, [0, 0, 1.0], 0.82, 1.36, 0.05)), 0.016, 2.5), 0.05, 0.005),
  part('gold', lumpy(blend(0.02, only(carve(join(...mir(0.95).map((x) => drum(0, [x, 0, 1.0], 1.07, 0.15, 0.065)), ...mir(1.52).map((x) => drum(0, [x, 0, 1.0], 1.06, 0.095, 0.065))), 0.03, drum(0, [0, 0, 1.0], 0.84, 3, 0.02)), box([0, 1.05, 1.0], [2, 1.0, 2], 0.03)), ...mir(1.52).flatMap((x) => [-0.95, 0.95].map((z) => ball([x, 0.09, 1 + z], 0.095)))), 0.008, 2.4), 0.032, 0.0025),
];

// ---------- the hat stall ---------- the counter faces +Z
const stall = () => [
  part(planks, lumpy(join(box([0, 0.62, 0], [2.1, 0.62, 0.5], 0.08), ...mir(1.95).map((x) => limb([x, 0, -0.75], [x, 3.6, -0.75], 0.1)), ...mir(1.95).map((x) => limb([x, 0, 0.5], [x, 3.0, 0.5], 0.09))), 0.018, 2.5), 0.07, 0.012),
  part('cream', lumpy(box([0, 1.29, 0], [2.25, 0.08, 0.62], 0.06), 0.012, 3), 0.06, 0.01),
  ...['red', 'cream'].map((c, j) => part(c, lumpy(join(...[0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => i % 2 !== j).map((i) => { const x = (i - 4) * 0.52; return blend(0.05, turn(box([x, 3.35, -0.1], [0.262, 0.085, 1.05], 0.045), 0, 0.42, [0, 3.35, -0.1]), drum(2, [x, 2.87, 0.88], 0.264, 0.085, 0.05)); })), 0.008, 2.5), 0.055, 0.011, { care: 2.5 })),
];
const flower = (petal, big = false) => () => [ // big: for the pictures, with every little triangle kept so the shadow round the middle is soft
  part(petal, lumpy(blend(0.07, ...[0, 1, 2, 3, 4].map((i) => egg([Math.cos(i * 1.2566) * 0.42, Math.sin(i * 1.2566) * 0.42, 0], [0.33, 0.33, 0.15]))), 0.016, 3), big ? 0.017 : 0.04, 0.007, { floats: true, care: 2.5, raw: big }),
  part('yellow', lumpy(egg([0, 0, 0.05], [0.25, 0.25, 0.18]), 0.012, 3), big ? 0.017 : 0.032, 0.007, { floats: true, raw: big }),
];

// ---------- pictures for the buttons ----------
const slab = (color) => () => [part(color, lumpy(lumpy(box([0, 0, -0.5], [2.6, 1.72, 0.42], 0.4), 0.07, 0.9, color.length), 0.025, 3), 0.06, 0.004, { floats: true })];
const bigWheel = () => [
  part('dark', lumpy(blend(0.12, ring(2, [0, 0, 0.25], 0.82, 0.17), limb([-0.8, 0.08, 0.2], [0.8, 0.08, 0.2], 0.11), limb([0, 0, 0.2], [0, -0.8, 0.2], 0.12)), 0.03, 3), 0.045, 0.004, { floats: true }),
  part('alloy', lumpy(egg([0, 0.04, 0.32], [0.3, 0.27, 0.16]), 0.015, 4), 0.035, 0.004, { floats: true }),
];
const bigHand = () => [part('skin', lumpy(blend(0.14, egg([0, -0.1, 0], [0.42, 0.44, 0.24]), limb([-0.26, 0.15, 0], [-0.36, 0.72, 0.02], 0.13, 0.12), limb([-0.06, 0.2, 0], [-0.08, 0.86, 0.02], 0.135, 0.125), limb([0.16, 0.18, 0], [0.22, 0.76, 0.02], 0.13, 0.12), limb([0.3, -0.1, 0.05], [0.68, 0.22, 0.14], 0.14, 0.125)), 0.02, 3.5), 0.045, 0.004, { floats: true }),
  part('shirt', lumpy(drum(1, [0, -0.72, 0], 0.36, 0.22, 0.12), 0.03, 4), 0.045, 0.004, { floats: true })];
const tile = () => [part('#86c3cc', lumpy(lumpy(box([0, 0, -0.5], [1.92, 1.68, 0.36], 0.42), 0.06, 0.9, 3), 0.02, 3), 0.06, 0.004, { floats: true })];
const knob = () => [part('orange', lumpy(drum(2, [0, 0, 0], 1, 0.3, 0.26), 0.035, 1.6), 0.05, 0.004, { floats: true }), part('cream', lumpy(wedge([[-0.3, -0.48], [0.5, 0], [-0.3, 0.48]], 0.32, 0.15), 0.013, 2.4), 0.032, 0.0015, { floats: true })];
const turnKnob = () => { const y = 0.3; return [part('orange', lumpy(drum(2, [0, 0, 0], 1, 0.3, 0.26), 0.035, 1.6, 4), 0.05, 0.004, { floats: true }), part('cream', lumpy(join(path([[0.37, -0.50, y], ...Array.from({ length: 11 }, (_, i) => [0.03 + 0.34 * Math.cos(i / 10 * Math.PI), 0.12 + 0.36 * Math.sin(i / 10 * Math.PI), y]), [-0.31, -0.06, y]], 0.125, 0.06), wedge([[-0.62, -0.08], [0.0, -0.08], [-0.31, -0.52]], y, 0.12)), 0.014, 3), 0.032, 0.002, { floats: true })]; }; // turn round and go back
const tick = () => [part('cream', lumpy(path([[-0.85, 0.02, 0.2], [-0.25, -0.62, 0.2], [0.95, 0.72, 0.2]], [0.23, 0.26, 0.21], 0.06), 0.025, 3), 0.045, 0.004, { floats: true })];
const bars = () => [part('dark', lumpy(drum(2, [0, 0, 0], 0.62, 0.16, 0.13), 0.03, 2.4), 0.04, 0.003, { floats: true }), ...[-0.23, 0, 0.23].map((y, i) => part('cream', lumpy(limb([-0.3, y + 0.015, 0.2], [0.3, y - 0.015, 0.2], 0.078), 0.014, 5, i), 0.024, 0.002, { floats: true }))]; // the controller's button with three lines
const squares = () => [part('dark', lumpy(drum(2, [0, 0, 0], 0.62, 0.16, 0.13), 0.03, 2.4, 3), 0.04, 0.003, { floats: true }), part('cream', lumpy(box([0.09, 0.1, 0.16], [0.22, 0.17, 0.05], 0.05), 0.014, 5), 0.024, 0.002, { floats: true }), part('dark', lumpy(box([-0.09, -0.08, 0.21], [0.26, 0.21, 0.05], 0.05), 0.012, 5), 0.024, 0.002, { floats: true }), part('cream', lumpy(box([-0.09, -0.08, 0.26], [0.21, 0.16, 0.05], 0.05), 0.014, 5, 2), 0.024, 0.002, { floats: true })]; // and the one with two squares
const onward = () => [part('cream', lumpy(wedge([[-0.62, -0.92], [1.0, 0], [-0.62, 0.92]], 0.2, 0.26), 0.03, 1.8), 0.045, 0.003, { floats: true })]; // a big triangle: keep going
const stand = () => [{ ...part('red', drum(1, [0, -0.06, 0], 1, 0.06, 0.03)), made: () => pottery({ rows: [[0.01, 0, 0, 1, c3('cream')], [0.4, 0, 0, 1, c3('cream')], [0.78, 0, 0, 1, c3('cream')], [0.8, 0.004, -0.4, 1, c3('cream')], [0.81, 0.012, -0.5, 1, c3('red')], [0.86, 0.022, 0, 1, c3('red')], [0.95, 0.018, 0.4, 1, c3('red')], [0.995, -0.01, 1, 0.5, c3('red')], [1.0, -0.06, 1, 0, c3('red')], [0.97, -0.12, 1, -0.3, c3('red')]], K: 72, wob: 0.006, amp: 0.004 }) }]; // the turntable
// a big tin garage with its door rolled up, for the button that opens the garage
const shed = () => { const W = 2.0, T = 1.42, gable = (x) => T - 0.42 * Math.abs(x) / W, solid = (w, d, z) => ({ b: [-w - 0.1, -1.6, z - d - 0.1, w + 0.1, T + 0.1, z + d + 0.1], f: (x, y, q) => { const u = Math.abs(x) - w, v = Math.max(y - gable(x) + (W - w) * 0.6, -1.36 - y), k = Math.abs(q - z) - d, r = 0.08; return (Math.hypot(Math.max(u + r, 0), Math.max(v + r, 0), Math.max(k + r, 0)) + Math.min(Math.max(u, v, k) + r, 0) - r) * 0.9; } }), door = box([0, -0.42, 0.6], [1.62, 0.98, 0.7], 0.12);
  return [part((x, y) => { const k = 0.5 + 0.5 * Math.sin(x * 15); return c3('cream').map((v, i) => v * (0.80 + 0.20 * k)); }, lumpy(carve(solid(W, 0.34, 0.12), 0.05, door), 0.020, 2), 0.05, 0.004, { floats: true, care: 3 }), part('dark', lumpy(box([0, -0.40, -0.06], [1.72, 1.0, 0.12], 0.06), 0.012, 2), 0.07, 0.006, { floats: true }),
    part('red', lumpy(blend(0.04, ...mir(1).map((s) => limb([s * 2.22, T - 0.42, 0.18], [0, T + 0.10, 0.18], 0.17)), ...mir(1).map((s) => limb([s * 2.22, T - 0.42, 0.42], [0, T + 0.10, 0.42], 0.15))), 0.018, 2.4), 0.05, 0.004, { floats: true }), part('alloy', lumpy(join(drum(0, [0, 0.50, 0.42], 0.19, 1.62, 0.06), ...[0.36, 0.24].map((y) => box([0, y, 0.34], [1.60, 0.05, 0.05], 0.04))), 0.014, 3), 0.045, 0.004, { floats: true })]; };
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

// an arrow going round: play again
// a rounded triangle, and part of a ring, both exact so their edges come out clean
function wedge(p, z, r) { const E = p.map((a, i) => { const b = p[(i + 1) % 3]; return [a, [b[0] - a[0], b[1] - a[1]]]; }), turned = Math.sign(E[0][1][0] * E[1][1][1] - E[0][1][1] * E[1][1][0]);
  return { b: [Math.min(...p.map((v) => v[0])) - r, Math.min(...p.map((v) => v[1])) - r, z - r, Math.max(...p.map((v) => v[0])) + r, Math.max(...p.map((v) => v[1])) + r, z + r], f: (x, y, w) => { let d = 1e9, inside = true; for (const [a, e] of E) { const u = x - a[0], v = y - a[1], t = Math.min(1, Math.max(0, (u * e[0] + v * e[1]) / (e[0] ** 2 + e[1] ** 2))); d = Math.min(d, Math.hypot(u - e[0] * t, v - e[1] * t)); if ((e[0] * v - e[1] * u) * turned < 0) inside = false; } return Math.hypot(inside ? 0 : d, w - z) - r; } }; }
function arc(R, r, z, from, to) { const mid = (from + to) / 2, half = (to - from) / 2, ends = [from, to].map((a) => [Math.cos(a) * R, Math.sin(a) * R]);
  return { b: [-R - r, -R - r, z - r, R + r, R + r, z + r], f: (x, y, w) => { let a = Math.atan2(y, x) - mid; a -= Math.round(a / 6.283185307) * 6.283185307; return (Math.abs(a) < half ? Math.hypot(Math.hypot(x, y) - R, w - z) : Math.min(...ends.map((e) => Math.hypot(x - e[0], y - e[1], w - z)))) - r; } }; }
const again = () => [part('cream', lumpy(blend(0.08, arc(0.8, 0.185, 0.2, 1.25, 5.75), wedge([[1.0, 0.4], [0.14, -0.3], [1.26, -0.58]], 0.2, 0.12)), 0.014, 2.2), 0.03, 0.0015, { floats: true })];

// ---------- clay letters ----------
let glyphs; const G = () => (glyphs ||= JSON.parse(readFileSync('tools/.cache/glyphs.json')));
export const lineOf = (t) => G().lines[t];
// one letter, one metre tall for a full line of writing; thick is how far it stands out, grow makes it fatter
const letter = (ch, thick, grow = 0, z = 0, round = 0.05) => { const g = G().chars[ch], { nx, ny, N, d } = g, at = (i, j) => d[Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))] / 1000;
  const flat = (x, y) => { const u = (x - g.x0) * N, v = (g.top - y) * N - 0, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, out = Math.hypot(Math.max(0, -u, u - nx + 1), Math.max(0, -v, v - ny + 1)) / N; return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b + out - grow; };
  return { b: [g.x0 - grow, g.top - ny / N - grow, z - thick, g.x0 + nx / N + grow, g.top + grow, z + thick + 0.05], f: (x, y, w) => { const e = flat(x, y), dome = 0.035 * (1 - (1 - Math.min(1, Math.max(0, -e / 0.1))) ** 2), a = e + round, h = Math.abs(w - z) - thick + round - (w > z ? dome : 0); return Math.hypot(Math.max(a, 0), Math.max(h, 0)) + Math.min(Math.max(a, h), 0) - round; } }; };
const jig = (i, k) => noise(i * 7.31 + k, 3.7, k * 2.9); // every letter sits a little crooked, as if put down by hand
const word = (t, k, y, z) => { const l = lineOf(t); return [...t].flatMap((ch, i) => (ch === ' ' ? [] : [part('#fff3df', grown(lumpy(turn(move(letter(ch, 0.1), [0, 0.03 * jig(i, 2), 0]), 2, 0.07 * jig(i, 1), [0.35, 0.3, 0]), 0.007, 5, i), k, [(l.x[i] - l.w / 2) * k, y, z]), 0.02 * k, 0.0011, { floats: true, start: 0.015 })])); };
const board = (t, k, x, y, z, color) => { const l = lineOf(t); return [...t].flatMap((ch, i) => (ch === ' ' ? [] : [part(color, grown(lumpy(turn(move(letter(ch, 0.12), [0, 0.03 * jig(i, 2), 0]), 2, 0.06 * jig(i, 1), [0.35, 0.3, 0]), 0.007, 5, i), k, [x + (l.x[i] - l.w / 2) * k, y, z]), 0.036 * k, 0.0055 * k, { floats: true, care: 3 })])); }; // the same letters, for a sign out in the open
const grown = (a, k, t) => ({ f: (x, y, z) => a.f((x - t[0]) / k, (y - t[1]) / k, (z - t[2]) / k) * k, b: a.b.map((v, i) => v * k + t[i % 3]) });
const glyph = (ch) => () => [part('#fff3df', lumpy(letter(ch, 0.1, 0, 0.1), 0.007, 5, ch.charCodeAt(0)), 0.018, 0.001, { floats: true, start: 0.015 }), part('#9c3a20', lumpy(letter(ch, 0.1, 0.05, -0.08, 0.05), 0.006, 4, 3), 0.022, 0.0014, { floats: true, start: 0.015 })];
const pill = (color) => () => [part(color, lumpy({ f: (x, y, z) => (Math.hypot(Math.max(Math.abs(x) - 1.33, 0), y, (z + 0.3) * 2) - 0.62) * 0.7, b: [-1.95, -0.62, -0.62, 1.95, 0.62, 0.02] }, 0.022, 1.8, color.length), 0.035, 0.0015, { floats: true })];
const labelled = (color, t, k = 0.86, more) => { const parts = () => [...slab(color)(), ...word(t, k, -1.32, 0.05), ...(more ? more() : [])]; return { parts, light: [0.45, 0.62, 0.72], o: { reach: 0.6 } }; };


const at = (parts, t) => parts.map((p) => move(p.shape, t));

const uteNear = () => [...shadowPerson().filter((_, i) => i !== 3 && i !== 4), ...wheelAt.flatMap((w) => at(wheel(), w))];

export { BACKS };
const dressing = wardrobe({ part, mir, pottery, c3 });
const more = extras({ part, mir, c3, grown, dino: { plump, patches, skinned, BODY_SPOTS } });
const green = garden({ part, mir, c3, patches });
const wild = jungle({ part, mir, c3, patches }), country = farm({ part, mir, c3, patches, plump, board }), hello = signs({ part, mir, c3, patches, board });
green.models.signBee = { parts: hello.signBee, floor: true }; wild.models.signCroc = { parts: hello.signCroc, floor: true };
const bot = robot({ part, mir, ute }), tot = baby({ part, mir, c3, patches, plump });
export const RIDES = garage({ part, mir, c3, plump, patches, board, letter, grown, pottery, bothSides }); // everything in the garage, besides the ute and the dinosaur
export const GARDEN = green.models, JUNGLE = wild.models, FARM = country.models;
// name -> how to make it, and what else is around it to cast soft shading on it
export const MODELS = {
  uteFront: { parts: () => ute().filter((p) => p.half !== 'back'), near: () => [...uteNear(), ...ute().filter((p) => p.half === 'back').map((p) => p.shape)], sink: 0 },
  uteBack: { parts: () => ute().filter((p) => p.half === 'back'), near: () => [...uteNear(), ...ute().filter((p) => p.half !== 'back').map((p) => p.shape)], sink: 0 },
  wheel: { parts: wheel, near: () => [], lift: 0.52, evenSun: true, extra: () => [box([0.0, 0.75, 0], [0.2, 0.0, 0.0], 0)] },
  legs: { parts: legs, near: () => body().map((p) => p.shape), floor: true, evenSun: true },
  body: { parts: body, near: () => [...legs().map((p) => p.shape), ball([0, 1.28, 0], 0.33)], floor: true, evenSun: true },
  face: { parts: head, near: () => dressing.neck, evenSun: true },
  arm: { parts: arm, near: () => [], evenSun: true },
  hatBush: { parts: hatBush, near: () => [egg([0, 0.3, 0], [0.34, 0.32, 0.32])], evenSun: true }, hatCap: { parts: hatCap, evenSun: true }, hatPink: { parts: hatPink, evenSun: true },
  ...dressing.models, ...more.models, ...bot.models, ...tot.models, ...RIDES.people,
  dinoBody: { parts: dinoBody, floor: true, evenSun: true }, dinoNeck: { parts: dinoNeck, evenSun: true }, dinoHead: { parts: dinoHead }, dinoJaw: { parts: dinoJaw, evenSun: true },
  shark: { parts: shark }, chestBase: { parts: chestBase, floor: true }, chestLid: { parts: chestLid, evenSun: true }, chestBaseFar: { parts: () => lighter(chestBase), floor: true }, chestLidFar: { parts: () => lighter(chestLid), evenSun: true }, stall: { parts: stall, floor: true }, signDino: { parts: hello.signDino, floor: true },
  flowerPink: { parts: flower('pink'), evenSun: true }, flowerPurple: { parts: flower('purple'), evenSun: true }, flowerBlue: { parts: flower('blue'), evenSun: true },
  coin: { parts: coinNear, near: () => [], evenSun: true }, coinFar: { parts: coinFar, evenSun: true }, coinTiny: { parts: coinTiny, evenSun: true },
  gum1: { parts: gum1, floor: true }, gum2: { parts: gum2, floor: true }, gum3: { parts: gum3, floor: true },
  spinifex: { parts: spinifex, floor: true, o: { reach: 0.6 } },
  rock1: { parts: rock(1, 'rock'), floor: true }, rock2: { parts: rock(2, 'rockRed'), floor: true },
  mound: { parts: mound, floor: true },
  hill1: { parts: hill(1, 38, 24, 22), floor: true }, hill2: { parts: hill(2, 52, 15, 24), floor: true },
  cloud1: { parts: cloud(1) }, cloud2: { parts: cloud(2) }, bolt1: { parts: bolt1, evenSun: true }, bolt2: { parts: bolt2, evenSun: true }, dune: { parts: dune, floor: true },
  puff: { parts: puff, evenSun: true }, foam: { parts: foam, evenSun: true }, splat: { parts: splat, evenSun: true }, crumb: { parts: crumb, evenSun: true }, bead: { parts: bead, evenSun: true }, stand: { parts: stand, evenSun: true },
};
const swapping = () => [part('cream', lumpy(join(...[1, -1].map((s) => blend(0.06, limb([-1.0 * s, 0.36 * s, 0.2], [0.55 * s, 0.36 * s, 0.2], 0.17), wedge(s > 0 ? [[0.42, 0.84], [1.12, 0.36], [0.42, -0.12]] : [[-0.42, -0.84], [-1.12, -0.36], [-0.42, 0.12]], 0.2, 0.12)))), 0.014, 2.2), 0.03, 0.0015, { floats: true })]; // two arrows: change places
const dollop = (x, y, r, s) => lumpy(blend(0.10 * r, egg([x, y - 0.12 * r, 0.25], [r, r * 0.72, r * 0.62]), egg([x + 0.05 * r, y + 0.34 * r, 0.30], [r * 0.60, r * 0.42, r * 0.44]), limb([x + 0.08 * r, y + 0.60 * r, 0.32], [x + 0.26 * r * s, y + 0.98 * r, 0.32], r * 0.24, r * 0.09)), 0.02, 2.2); // a blob of clay, with a peak on top like whipped cream
const dollops = () => [['#e23a2c', -1.12, -0.32, 0.74, 1], ['#3a7fd8', 1.14, -0.32, 0.74, -1], ['#f6b91d', 0.0, 0.18, 0.86, 1], ['#8a5fd0', 0.02, -0.78, 0.50, -1]].map(([c, x, y, r, s]) => part(c, move(dollop(x, y, r, s), [0, 0, y < -0.7 ? 0.45 : y > 0 ? -0.1 : 0.1]), 0.05, 0.004, { floats: true }));
export const ICONS = {
  dollops: { parts: dollops, evenSun: true },
  swapping: { parts: swapping, evenSun: true },
  tile: { parts: tile, evenSun: true }, knob: { parts: knob, evenSun: true }, turnKnob: { parts: turnKnob, evenSun: true }, tick: { parts: tick, evenSun: true }, slabGreen: { parts: slab('#55ab45') }, slabGold: { parts: slab('#f2a42b') },
  slabDrive: labelled('#1fa39b', 'Drive'), slabBuild: labelled('#f2a42b', 'Build'), slabCollect: labelled('#e2543a', 'Collect'), slabTogether: labelled('#8d63c9 ', 'Together', 0.73),
  slabNextGreen: labelled('#55ab45', 'Next'), slabNextPurple: labelled('#8d63c9', 'Next'), slabNextNight: labelled('#4a63c4', 'Next'), slabNight: { parts: slab('#4a63c4') }, slabNextSky: labelled('#3f9bd6', 'Next'), slabSky: { parts: slab('#3f9bd6') },
  slabAgain: labelled('#1fa39b', 'Again', 0.86, () => again().map((p) => ({ ...p, shape: grown(p.shape, 0.92, [0, 0.42, 0]) }))),
  ...Object.fromEntries(LETTERS.map((ch) => ['g' + ch.charCodeAt(0), { parts: glyph(ch), light: [0.45, 0.62, 0.72], o: { reach: 0.6 } }])),
  pillRed: { parts: pill('#a83e24'), evenSun: true }, pillGreen: { parts: pill('#4ba53f'), evenSun: true }, pillGrey: { parts: pill('#a08a7c'), evenSun: true }, tileOn: { parts: () => [part('#fff3df', lumpy(box([0, 0, -0.6], [2.08, 1.84, 0.3], 0.3), 0.04, 1.4, 5), 0.06, 0.003, { floats: true })], evenSun: true },
  ...more.icons, ...green.icons, slabPink: { parts: slab('#f07db0') }, slabTeal: { parts: slab('#1fa39b') }, slabRed: { parts: slab('#e2543a') }, slabCream: { parts: slab('#f3dfc4') }, slabPurple: { parts: slab('#8d63c9 ') }, shed: { parts: shed },
  bigWheel: { parts: bigWheel }, bigHand: { parts: bigHand }, house: { parts: house, evenSun: true }, flowerPink: { parts: flower('pink', true) }, flowerPurple: { parts: flower('purple', true) }, flowerBlue: { parts: flower('blue', true) }, again: { parts: again }, bars: { parts: bars }, squares: { parts: squares }, onward: { parts: onward }, padTeal: { parts: padBody('#1fa39b') }, padRed: { parts: padBody('#e2543a') }, padStick: { parts: padStick }, padButton: { parts: padButton }, coin: { parts: coin, evenSun: true },
};
// soft shadows on the ground: name -> [half width, half length] of the patch
export const SHADOWS = { ute: 5.2, gum1: 11, gum2: 11, gum3: 8, spinifex: 1.7, rock1: 1.9, rock2: 1.9, mound: 3.4, dune: 14 };
export const DINO_TURN = [Math.atan2(1, -0.55), Math.atan2(-1, -0.55)]; // standing on the right, or the left, of the road
export const BIG_SHADOWS = { dinoRight: 12, dinoLeft: 12, stall: 6, chest: 4, ride: 5.2, robot: 7.5, baby: 2.6, signDino: SIGN_SHADOW };
export const bigShadowCasters = { dinoRight: () => dinoBody().map((p) => turn(p.shape, 1, DINO_TURN[0])), dinoLeft: () => dinoBody().map((p) => turn(p.shape, 1, DINO_TURN[1])), stall: () => stall().map((p) => p.shape), ride: more.rideShadow, robot: bot.shadow, baby: tot.shadow, chest: () => [...chestBase().map((p) => p.shape), box([0, 1.7, 0], [1.55, 0.4, 0.9], 0.3)] };
const shadowPerson = () => [drum(1, [0, 1.52, 0], 0.56, 0.05, 0.04), ball([0, 1.3, 0], 0.33), limb([0, 0.5, 0], [0, 0.9, 0], 0.3, 0.22), ...mir(0.14).map((x) => limb([x, 0.1, 0], [x, 0.4, 0], 0.14)), limb([0.25, 0.9, 0], [0.6, 1.15, -0.3], 0.09), limb([-0.25, 0.9, 0], [-0.65, 0.65, 0], 0.09)].map((s) => move(s, TRAY_SPOT));
export const uteShadowCasters = () => [...ute().map((p) => p.shape), ...shadowPerson(), ...wheelAt.flatMap((w) => at(wheel(), w))];

// Lighter copies of the scenery, for the far end of the road, and smoother copies of the people, for the dressing-up screen.
for (const [n, k] of Object.entries({ gum1: 3, gum2: 3, gum3: 3, spinifex: 2.4, rock1: 4, rock2: 4, mound: 4, crumb: 2.6, splat: 2.2, dune: 3, cloud1: 4, cloud2: 4 })) MODELS[n + 'Far'] = { ...MODELS[n], parts: () => MODELS[n].parts().map((p) => ({ ...p, err: p.err * k, care: 2 })) };
for (const n of ['gum1', 'gum2', 'gum3']) MODELS[n + 'Dot'] = { ...MODELS[n], parts: () => MODELS[n].parts().map((p) => ({ ...p, res: p.res * 1.5, err: p.err * 9.5, care: 1.3 })) }; // for the farm, where trees show from far away
MODELS.stallFar = { ...MODELS.stall, parts: () => stall().map((p) => ({ ...p, res: p.res * 1.2, err: p.err * 4, care: 1.6 })) }; for (const n of Object.keys(MODELS).filter((k) => /^hat[A-Z]/.test(k))) MODELS[n + 'Far'] = { ...MODELS[n], parts: () => MODELS[n].parts().map((p) => ({ ...p, res: p.res * 1.4, err: Math.max(p.err * 5, 0.02), care: 1.5 })) }; // the hat stall from a long way down the road
export const CLOSE = Object.fromEntries(['legs', 'body', 'face', 'arm', 'hatBush', 'hatCap', 'hatPink', ...Object.keys(dressing.models)].map((n) => [n, { ...MODELS[n], parts: () => MODELS[n].parts().map((p) => ({ ...p, err: p.err * 0.2, res: p.res * (['bodyOveralls', 'bodyCow'].includes(n) ? 0.42 : 0.6) })) }]));
