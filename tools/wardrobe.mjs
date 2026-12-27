// Everything a character can wear, as clay pieces that snap on: hats, hair, tops, legs, and things for their backs.
// Hats and hair are measured from the neck. The face looks towards -Z.
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, squash, noise } from './sdf.mjs';

export const WEAR = { // extra clay colours; each one can be swapped for another in the game
  suitWhite: '#eceef3', steel: '#b4bece', steelDark: '#8490a6', hero: '#7b4fc6', heroTrim: '#ffb21e', roo: '#b87a45', rooLight: '#eccb9c', cowHat: '#d8a05a', felt: '#c39d72', plait: '#5a3a26', vest: '#7a4526', denim: '#4a78b8',
  fire: '#e2a52a', fireBand: '#f1f4d8', helmet: '#df3324', robe: '#5546b4', cat: '#f486b8', catTrim: '#a472dc', sharkSkin: '#75869a', sharkBelly: '#eaf0f5', spike: '#f7c52c', pirate: '#342c44', stripe: '#d8342c', boot: '#5b3a24', cuff: '#8a5a34', skirt: '#f58cc0', shoe: '#8e63cf', tie: '#ff6fae', sock: '#fbf3e4', leather: '#6b4128', kerchief: '#d93a2c', panel: '#8d98ab', button: '#3d8fe0',
};
const { cos, sin, sqrt, hypot, abs, max, min, PI } = Math;
export const TORSO = blend(0.12, egg([0, 0.62, 0], [0.31, 0.27, 0.26]), egg([0, 0.84, 0], [0.24, 0.2, 0.2]), ball([-0.2, 0.9, 0], 0.09), ball([0.2, 0.9, 0], 0.09));
export const HEAD = [egg([0, 0.3, 0], [0.34, 0.32, 0.32])];
export const BACKS = { dino: [0, 0.44, 0.2], pack: [0, 0.74, 0.2], cape: [0, 0.96, 0.17], roo: [0, 0.42, 0.18], cat: [0, 0.42, 0.2], shark: [0, 0.52, 0.18] }; // where each one joins on

export function wardrobe({ part, mir, pottery, c3 }) {
  const grow = (a, d) => ({ f: (x, y, z) => a.f(x, y, z) - d, b: a.b.map((v, i) => v + (i < 3 ? -d : d)) });
  // bands of clay wrapped around a shape, with clean round edges: [middle, half height, how proud it sits]
  const hoops = (color, shape, list, K = 40) => ({ ...part(color, join(...list.map(([y, h, d]) => only(grow(shape, d), box([0, y, 0], [0.7, h, 0.7], 0.01))))), made: () => {
    const P = [], N = [], C = [], I = [], col = c3(color);
    const out = (a, y) => { let lo = 0, hi = 0.6; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (shape.f(cos(a) * m, y, sin(a) * m) < 0) lo = m; else hi = m; } return lo; };
    for (const [y, h, d] of list) { const rows = [[-1, -0.02, -1], [-1, 0.35 * d, -0.8], [-0.8, 0.85 * d, -0.35]], mid = max(1, Math.round(h / 0.03)); for (let i = 0; i <= mid; i++) rows.push([-0.55 + 1.1 * i / mid, d, 0]); rows.push([0.8, 0.85 * d, 0.35], [1, 0.35 * d, 0.8], [1, -0.02, 1]);
      rows.forEach(([k, off, up], j) => { for (let i = 0; i <= K; i++) { const a = i / K * PI * 2, yy = y + k * h, r = out(a, yy), e = 0.02, sl = (out(a, yy - e) - out(a, yy + e)) / (2 * e), da = (out(a + 0.05, yy) - out(a - 0.05, yy)) / 0.1 / max(r, 0.05); // follow the slope of what is underneath
        let nx = cos(a) + sin(a) * da, ny = sl + up * 1.6, nz = sin(a) - cos(a) * da; const l = hypot(nx, ny, nz); P.push(cos(a) * (r + off), yy, sin(a) * (r + off)); N.push(nx / l, ny / l, nz / l); C.push(...col);
        if (j < rows.length - 1 && i < K) { const b = P.length / 3 - 1, t = b + K + 1; I.push(b, t, b + 1, b + 1, t, t + 1); } } }); }
    return { P: new Float32Array(P), N: new Float32Array(N), C: new Float32Array(C), I: new Uint32Array(I) };
  } });
  const LUMPY = lumpy(TORSO, 0.014, 5, 3), belt = (y, h, d = 0.02) => only(grow(LUMPY, d), box([0, y, 0], [0.6, h, 0.6], 0.012));
  const chest = (x, y, d = 0) => { let a = -0.5, b = 0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (LUMPY.f(x, y, m) - d > 0) a = m; else b = m; } return a; }; // where the front of the body is
  const brim = (a, b, y0, th = 0.026) => ({ f: (x, y, z) => hypot(max((hypot(x / a, z / b) - 1) * min(a, b) + th, 0), y - y0(x, z)) * 0.8 - th * 0.8, b: [-a - 0.03, 0.3, -b - 0.03, a + 0.03, 0.85, b + 0.03] }); // a floppy brim with a rounded edge
  const star = (c, r) => blend(0.012, ...[0, 1, 2, 3, 4].map((i) => { const a = i * 1.2566 + PI / 2; return limb(c, [c[0] + cos(a) * r, c[1] + sin(a) * r, c[2]], r * 0.42, r * 0.13); }));
  const cone = (at, dir, len, r, tip = 0.012) => { const l = hypot(...dir); return limb(at, at.map((v, i) => v + dir[i] / l * len), r, tip); };
  const torso = (color, d = 0) => part(color, grow(LUMPY, d), 0.03, 0.005);
  const belly = (color) => part(color, lumpy(egg([0, 0.66, -0.1], [0.205, 0.27, 0.19]), 0.005, 4), 0.024, 0.0025);

  // ---------- hats ----------
  const HOOD = { c: [0, 0.3, 0.02], r: [0.435, 0.41, 0.405] }, HOLE = egg([0, 0.235, -0.41], [0.275, 0.25, 0.32]);
  const front = (x, y, k = 1) => HOOD.c[2] - HOOD.r[2] * k * sqrt(max(0, 1 - (x / HOOD.r[0]) ** 2 - ((y - HOOD.c[1]) / HOOD.r[1]) ** 2)); // how far forward the hood is
  const hood = (color, ...more) => part(color, lumpy(carve(blend(0.06, egg(HOOD.c, HOOD.r), egg([0, 0.0, 0.05], [0.27, 0.1, 0.24]), ...more), 0.035, HOLE), 0.009, 5), 0.03, 0.005);
  const teeth = () => part('cream', join(...[-0.84, -0.42, 0, 0.42, 0.84].map((a) => { const x = 0.262 * sin(a), y = 0.235 + 0.25 * cos(a), z = front(x, y) - 0.012; return blend(0.02, limb([x, y + 0.012, z], [x * 0.93, y - 0.07, z + 0.012], 0.044, 0.012), ball([x, y + 0.015, z + 0.01], 0.044)); })), 0.017, 0.0022);
  const goggles = (x, y, z, r) => [part('hub', join(...mir(x).map((q) => ball([q, y, z], r))), 0.024, 0.003), part('black', join(...mir(x).map((q) => ball([q * 0.98, y + r * 0.12, z - r * 0.62], r * 0.52))), 0.015, 0.0025)];
  const hatDino = () => [
    hood('dino', egg([0, 0.6, -0.17], [0.27, 0.13, 0.27])), teeth(), ...goggles(0.17, 0.74, -0.12, 0.09),
    part('spike', join(...[0.1, 0.62, 1.12, 1.62, 2.1].map((a) => cone([0, 0.3 + 0.39 * cos(a), 0.02 + 0.385 * sin(a)], [0, cos(a), sin(a)], 0.15, 0.075))), 0.026, 0.004),
    part('dinoDark', join(...mir(0.07).map((x) => ball([x, 0.655, -0.4], 0.02))), 0.014, 0.003),
  ];
  const hatShark = () => [
    hood('sharkSkin', egg([0, 0.57, -0.2], [0.27, 0.13, 0.29])), teeth(), ...goggles(0.3, 0.55, -0.2, 0.07),
    part('sharkSkin', squash(lumpy(blend(0.03, limb([0, 0.62, 0.08], [0, 0.98, 0.27], 0.2, 0.035), limb([0, 0.62, 0.2], [0, 0.95, 0.28], 0.16, 0.03)), 0.006, 5), 2.6), 0.028, 0.004),
    part('sharkBelly', lumpy(carve(egg([0, 0.1, -0.09], [0.395, 0.235, 0.345]), 0.025, egg([0, 0.235, -0.41], [0.26, 0.232, 0.31])), 0.005, 5), 0.026, 0.003),
  ];
  const hatRoo = () => [
    hood('roo'), part('roo', lumpy(join(...mir(1).map((s) => turn(egg([s * 0.17, 0.86, 0.04], [0.1, 0.27, 0.06]), 2, -s * 0.2, [s * 0.17, 0.62, 0.04]))), 0.006, 6), 0.028, 0.004),
    part('rooLight', join(...mir(1).map((s) => turn(egg([s * 0.17, 0.87, 0.005], [0.06, 0.2, 0.045]), 2, -s * 0.2, [s * 0.17, 0.62, 0.04]))), 0.024, 0.004),
  ];
  const hatCat = () => [
    hood('cat'), part('cat', lumpy(join(...mir(1).map((s) => move(squash(turn(move(limb([0, 0, 0], [0, 0.3, 0], 0.17, 0.035), [0, 0, 0]), 2, -s * 0.0), 1), [s * 0.245, 0.58, 0.02]))), 0.006, 6), 0.028, 0.004),
    part('catTrim', join(...mir(0.25).map((x) => limb([x, 0.62, -0.09], [x, 0.8, -0.03], 0.085, 0.02))), 0.024, 0.004),
    part('catTrim', lumpy(join(egg([-0.3, 0.5, -0.27], [0.09, 0.065, 0.045]), egg([-0.13, 0.545, -0.31], [0.09, 0.065, 0.045])), 0.004, 8), 0.024, 0.003), part('spike', ball([-0.215, 0.52, -0.325], 0.045), 0.02, 0.003),
  ];
  const hatAstro = () => [
    part('suitWhite', lumpy(carve(blend(0.05, ball([0, 0.3, 0.01], 0.475), egg([0, -0.06, 0.02], [0.3, 0.1, 0.28])), 0.02, egg([0, 0.27, -0.43], [0.34, 0.31, 0.32])), 0.006, 5), 0.032, 0.005),
    part('button', lumpy({ f: (x, y, z) => { const r = hypot(x / 0.325, (y - 0.275) / 0.3), d = (r - 1) * 0.31, zz = 0.01 - sqrt(max(0.01, 0.475 ** 2 - x * x - (y - 0.3) ** 2)); return hypot(d, z - zz - 0.005) - 0.036; }, b: [-0.4, -0.1, -0.52, 0.4, 0.65, 0.0] }, 0.003, 7), 0.022, 0.003),
    part('helmet', join(...mir(0.47).map((x) => drum(0, [x, 0.28, 0.02], 0.12, 0.05, 0.03)), ball([0.3, 0.98, 0.06], 0.05)), 0.026, 0.003),
    part('panel', limb([0.24, 0.66, 0.05], [0.3, 0.95, 0.06], 0.02), 0.016, 0.003),
  ];
  const hatPirate = () => {
    const flap = (z, tilt, a, b) => turn(egg([0, 0.74, z], [a, b, 0.06]), 0, tilt, [0, 0.55, z]);
    const edge = []; for (let i = 0; i <= 18; i++) { const a = 0.18 + i / 18 * (PI - 0.36); edge.push([0.6 * cos(a), 0.74 + 0.255 * sin(a), -0.29]); }
    return [
      part('pirate', lumpy(blend(0.07, egg([0, 0.7, 0.02], [0.42, 0.19, 0.39]), flap(-0.24, 0.12, 0.61, 0.26), flap(0.24, -0.16, 0.54, 0.22)), 0.01, 5), 0.032, 0.005),
      part('spike', turn(path(edge, 0.022, 0.01), 0, 0.12, [0, 0.55, -0.24]), 0.018, 0.0025),
      hoops('stripe', egg([0, 0.33, 0.012], [0.385, 0.36, 0.375]), [[0.52, 0.07, 0.02]]),
      part('cream', turn(join(blend(0.03, egg([0, 0.81, -0.33], [0.095, 0.085, 0.05]), egg([0, 0.735, -0.33], [0.055, 0.045, 0.045])), ...mir(1).map((s) => blend(0.012, limb([-s * 0.17, 0.69, -0.335], [s * 0.17, 0.79, -0.32], 0.02), ...mir(1).flatMap((e) => [ball([e * s * 0.18, 0.74 + e * 0.065, -0.325], 0.027), ball([e * s * 0.185, 0.74 + e * 0.035, -0.325], 0.027)])))), 0, 0.12, [0, 0.55, -0.24]), 0.017, 0.0022),
      part('black', join(turn(join(...mir(0.037).map((x) => ball([x, 0.81, -0.374], 0.024))), 0, 0.12, [0, 0.55, -0.24]), egg([0.125, 0.325, -0.325], [0.08, 0.075, 0.035]), turn(only(egg([0, 0.3, 0], [0.356, 0.336, 0.336]), box([0, 0.36, 0], [0.5, 0.015, 0.5], 0.01)), 2, -0.28, [0.125, 0.36, 0])), 0.015, 0.0025),
    ];
  };
  const hatHero = () => [
    part('heroTrim', lumpy(join(carve(only(egg([0, 0.3, 0], [0.36, 0.34, 0.342]), box([0, 0.335, 0], [0.5, 0.095, 0.5], 0.05)), 0.012, ...mir(0.125).map((x) => egg([x, 0.33, -0.36], [0.066, 0.068, 0.14]))),
      limb([0, 0.33, 0.34], [0.06, 0.2, 0.44], 0.035, 0.05), limb([0, 0.33, 0.34], [-0.07, 0.16, 0.42], 0.035, 0.05), ball([0, 0.335, 0.35], 0.05)), 0.003, 7), 0.02, 0.003),
  ];
  const hatCow = () => {
    return [
      part('cowHat', lumpy(blend(0.06, brim(0.63, 0.53, (x, z) => 0.5 + 0.42 * x * x * (0.7 + 0.3 * cos(z * 3)) - 0.1 * z * z),
        carve(blend(0.08, egg([0, 0.6, 0], [0.3, 0.33, 0.32]), egg([0, 0.78, 0.02], [0.2, 0.14, 0.25])), 0.1, limb([0, 1.02, -0.3], [0, 1.0, 0.3], 0.12), ...mir(0.26).map((x) => ball([x, 0.86, -0.24], 0.12)))), 0.008, 5), 0.03, 0.005),
      hoops('kerchief', egg([0, 0.6, 0], [0.3, 0.33, 0.32]), [[0.595, 0.042, 0.022]], 32),
      part('spike', star([0, 0.63, -0.335], 0.085), 0.017, 0.0025),
    ];
  };
  const hatFelt = () => { // an Australian stockman's hat: pinched crown, a dip along the top, and a wide brim that drops front and back
    const crown = egg([0, 0.6, 0.01], [0.292, 0.35, 0.335]), R = 26;
    return [
      part('felt', lumpy(blend(0.055, brim(0.665, 0.655, (x, z) => 0.535 + 0.19 * x * x - (z < 0 ? 0.27 : 0.17) * z * z, 0.024),
        carve(only(blend(0.05, crown, egg([0, 0.76, 0.03], [0.225, 0.17, 0.285])), box([0, 0.7, 0], [0.5, 0.24, 0.5], 0.05)), 0.09, limb([0, 1.03, -0.30], [0, 0.99, 0.26], 0.105, 0.09), ...mir(0.275).map((x) => egg([x, 0.86, -0.20], [0.105, 0.14, 0.15])))), 0.006, 5), 0.028, 0.004),
      part('plait', blend(0.01, ...Array.from({ length: R }, (_, i) => { const a = i / R * PI * 2, b = a + 0.17, y = 0.012; return [limb([sin(a) * 0.303, 0.622 + y, 0.01 + cos(a) * 0.346], [sin(b) * 0.306, 0.603, 0.01 + cos(b) * 0.349], 0.021), limb([sin(a + 0.12) * 0.303, 0.584 - y, 0.01 + cos(a + 0.12) * 0.346], [sin(b + 0.12) * 0.306, 0.603, 0.01 + cos(b + 0.12) * 0.349], 0.021)]; }).flat()), 0.018, 0.003),
    ];
  };
  const hatFire = () => [
    part('helmet', lumpy(blend(0.04, only(egg([0, 0.45, 0.01], [0.42, 0.43, 0.42]), box([0, 0.9, 0], [0.6, 0.45, 0.6], 0.03)), egg([0, 0.46, 0.08], [0.5, 0.045, 0.57])), 0.008, 5), 0.032, 0.005),
    part('heroTrim', join(...[-0.75, 0, 0.75].map((r) => { const p = []; for (let i = 0; i <= 10; i++) { const a = -0.75 + i / 10 * 2.0; p.push([sin(r) * 0.42 * cos(a * 0.9), 0.45 + 0.435 * cos(a) * cos(r * 0.92), 0.01 + 0.425 * sin(a)]); } return path(p, 0.028, 0.01); })), 0.022, 0.003),
    part('spike', lumpy(turn(blend(0.03, box([0, 0.74, -0.36], [0.115, 0.1, 0.035], 0.03), egg([0, 0.64, -0.36], [0.085, 0.08, 0.035])), 0, 0.42, [0, 0.66, -0.36]), 0.004, 7), 0.02, 0.003),
    part('helmet', turn(blend(0.02, ball([0, 0.68, -0.395], 0.042), limb([0, 0.7, -0.395], [0.012, 0.79, -0.395], 0.034, 0.008)), 0, 0.42, [0, 0.66, -0.36]), 0.014, 0.0025),
  ];
  const hatKnight = () => [
    part('steel', lumpy(carve(blend(0.05, egg([0, 0.31, 0.01], [0.425, 0.42, 0.415]), egg([0, 0.0, 0.03], [0.3, 0.1, 0.28])), 0.02, box([0, 0.215, -0.45], [0.25, 0.225, 0.33], 0.12)), 0.006, 5), 0.03, 0.005),
    part('steelDark', lumpy(join(only(egg([0, 0.4, -0.02], [0.455, 0.3, 0.46]), box([0, 0.55, -0.35], [0.6, 0.065, 0.36], 0.04)), ...mir(0.43).map((x) => drum(0, [x, 0.42, 0], 0.075, 0.04, 0.025))), 0.004, 6), 0.024, 0.004),
    part('black', join(...[-0.2, -0.12, -0.04, 0.04, 0.12, 0.2].map((x) => box([x, 0.555, -0.02 - 0.46 * sqrt(1 - (x / 0.455) ** 2) * 0.86], [0.012, 0.035, 0.02], 0.01))), 0.012, 0.002),
    part('stripe', lumpy(path([[0, 0.7, -0.08], [0, 0.9, -0.06], [0, 1.0, 0.1], [0, 0.93, 0.3], [0, 0.72, 0.47]], [0.05, 0.085, 0.115, 0.1, 0.03], 0.05), 0.016, 9), 0.026, 0.004),
  ];
  const hatWizard = () => {
    const spots = [[-0.3, 0.68, 0.075], [0.35, 0.86, 0.06], [1.5, 0.72, 0.07], [2.6, 0.7, 0.075], [3.5, 0.88, 0.06], [4.6, 0.7, 0.07]], R = (y) => 0.375 - (y - 0.5) * 0.43;
    return [
      part('robe', lumpy(blend(0.05, brim(0.62, 0.6, (x, z) => 0.5 + 0.03 * sin(x * 5 + 1) * abs(x) * 2 + 0.02 * sin(z * 6)), only(path([[0, 0.5, 0], [0, 0.82, 0.02], [0.04, 1.08, 0.08], [0.16, 1.27, 0.12]], [0.37, 0.235, 0.12, 0.035], 0.04), box([0, 1.0, 0], [1, 0.52, 1], 0.01))), 0.01, 5), 0.032, 0.005),
      part('spike', join(...spots.map(([a, y, r]) => { const c = star([0, 0, 0], r); return move(turn(c, 1, a), [-sin(a) * R(y), y, -cos(a) * R(y)]); })), 0.017, 0.0025),
      hoops('heroTrim', limb([0, 0.5, 0], [0, 0.82, 0.02], 0.37, 0.235), [[0.575, 0.036, 0.026]]),
    ];
  };

  // ---------- hair, whole or cut off flat to go under a hat ----------
  const cap = blend(0.05, only(egg([0, 0.34, 0.025], [0.37, 0.34, 0.355]), join(turn(box([0, 0.42, 0.45], [0.6, 0.62, 0.5], 0.05), 0, 0.35, [0, 0.3, 0]), box([0, 0.75, 0], [0.6, 0.27, 0.6], 0.05))), egg([0, 0.2, 0.13], [0.325, 0.24, 0.225]));
  const around = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n * PI * 2));
  const HAIR = {
    Short: [[blend(0.05, cap, limb([0.02, 0.64, 0], [0.09, 0.74, -0.05], 0.06, 0.025), limb([-0.04, 0.64, 0.03], [-0.12, 0.72, 0.03], 0.05, 0.022)), 0.022, 9]],
    Long: [[blend(0.06, cap, egg([0, 0.14, 0.2], [0.36, 0.4, 0.19]), ...mir(0.31).map((x) => limb([x, 0.36, 0.05], [x * 1.04, -0.08, 0.1], 0.1, 0.075)), limb([-0.2, 0.56, -0.2], [0.18, 0.52, -0.26], 0.075, 0.05)), 0.02, 8]],
    Curly: [[blend(0.03, egg([0, 0.4, 0.06], [0.36, 0.32, 0.33]), ...around(11, (i, a) => a).filter((a) => cos(a) > -0.75).map((a) => ball([sin(a) * 0.37, 0.4 + 0.06 * sin(a * 5), 0.07 + cos(a) * 0.33], 0.125)), ...around(7, (i, a) => ball([sin(a) * 0.24, 0.62, 0.02 + cos(a) * 0.24], 0.13)), ball([0, 0.7, 0.02], 0.14), ...[-0.5, 0, 0.5].map((a) => ball([sin(a) * 0.3, 0.16, 0.04 + cos(a) * 0.3], 0.12))), 0.012, 9]],
    Pigs: [[blend(0.05, cap, limb([-0.2, 0.57, -0.19], [0.2, 0.55, -0.23], 0.07, 0.055), ...mir(1).flatMap((s) => [limb([s * 0.36, 0.42, 0.08], [s * 0.5, 0.42, 0.1], 0.06), limb([s * 0.52, 0.4, 0.1], [s * 0.6, 0.12, 0.12], 0.115, 0.05)])), 0.018, 9], ['tie', join(...mir(1).map((s) => turn(ring(0, [s * 0.445, 0.42, 0.09], 0.065, 0.032), 2, 0)))]],
    Spiky: [[blend(0.05, cap, ...[[0, 0], [0.55, 0.3], [0.55, 1.35], [0.55, 2.4], [0.55, 3.45], [0.55, 4.5], [0.55, 5.55], [1.05, 0.9], [1.05, 1.9], [1.05, 2.9], [1.05, 3.6], [1.05, 4.5], [1.05, 5.4]].map(([u, a]) => cone([0.29 * sin(u) * sin(a), 0.36 + 0.28 * cos(u), 0.03 + 0.28 * sin(u) * cos(a)], [sin(u) * sin(a), cos(u) + 0.35, sin(u) * cos(a)], 0.22, 0.105, 0.016))), 0.006, 9]],
    Pony: [[blend(0.05, cap, limb([-0.16, 0.58, -0.2], [0.21, 0.54, -0.24], 0.08, 0.055), limb([0, 0.52, 0.32], [0, 0.55, 0.47], 0.085, 0.10), path([[0, 0.55, 0.47], [0.02, 0.32, 0.56], [0.05, 0.02, 0.50]], [0.13, 0.12, 0.045], 0.05)), 0.018, 8], ['tie', turn(ring(2, [0, 0.545, 0.405], 0.085, 0.036), 0, 0.1, [0, 0.545, 0.405])]],
    Bob: [[blend(0.06, cap, egg([0, 0.22, 0.17], [0.39, 0.31, 0.235]), ...mir(0.335).map((x) => limb([x, 0.42, 0.0], [x * 1.04, 0.1, -0.02], 0.115, 0.105)), limb([-0.22, 0.52, -0.245], [0.22, 0.52, -0.245], 0.085)), 0.014, 8]],
    Mohawk: [[blend(0.04, ...[-0.75, -0.3, 0.15, 0.6, 1.05, 1.5].map((u) => cone([0, 0.35 + 0.29 * cos(u), 0.02 + 0.30 * sin(u)], [0, cos(u) + 0.12, sin(u)], 0.30, 0.115, 0.045)), path([-0.9, -0.3, 0.3, 0.9, 1.5, 2.0].map((u) => [0, 0.345 + 0.29 * cos(u), 0.02 + 0.30 * sin(u)]), 0.085, 0.03)), 0.012, 8]],
    Bun: [[blend(0.03, cap, limb([-0.18, 0.57, -0.2], [0.2, 0.54, -0.24], 0.075, 0.055), limb([0, 0.55, 0.24], [0, 0.62, 0.34], 0.09), ball([0, 0.68, 0.38], 0.155)), 0.018, 9], ['tie', turn(ring(1, [0, 0.6, 0.31], 0.1, 0.035), 0, 0.75, [0, 0.6, 0.31])]],
  };
  const hair = (k, under) => () => HAIR[k].map((h) => { const s = h.length > 2 ? lumpy(h[0], h[1], h[2]) : h[1], cut = under ? only(s, box([0, -0.2, 0], [1, 0.72, 1], 0.01)) : s; return part(h.length > 2 ? 'hair' : h[0], cut, h.length > 2 ? 0.032 : 0.02, h.length > 2 ? 0.006 : 0.003); });

  // ---------- tops ----------
  const open = (d, w) => carve(grow(LUMPY, d), 0.02, box([0, 0.7, -0.4], [w, 0.6, 0.36], 0.03));
  const bodies = {
    Stripes: () => [torso('sock'), hoops('shirt', LUMPY, [0.47, 0.6, 0.73, 0.86].map((y) => [y, 0.036, 0.016]))],
    Overalls: () => [torso('shirt'), part('denim', join(belt(0.45, 0.13, 0.022), only(grow(LUMPY, 0.024), box([0, 0.68, -0.3], [0.15, 0.16, 0.24], 0.02)), ...mir(0.14).map((x) => path([[x, 0.8, -0.2], [x, 0.96, -0.15], [x, 1.02, 0], [x * 0.9, 0.93, 0.16], [x * 0.7, 0.72, 0.24], [x * 0.6, 0.56, 0.27]], 0.036, 0.02))), 0.026, 0.004), part('spike', join(...mir(0.125).map((x) => ball([x, 0.79, -0.225], 0.032))), 0.016, 0.0025)],
    Dino: () => [torso('dino'), belly('dinoBelly'), part('spike', join(...[[0.92, 0.17], [0.76, 0.21], [0.6, 0.25]].map(([y, z]) => cone([0, y, z], [0, 0.35, 1], 0.12, 0.06))), 0.024, 0.003)],
    Astro: () => [torso('suitWhite', 0.02), part('panel', lumpy(box([0, 0.71, -0.23], [0.15, 0.1, 0.075], 0.04), 0.004, 6), 0.024, 0.003), part('button', ring(1, [0, 0.99, 0], 0.2, 0.05), 0.024, 0.003), part('helmet', ball([-0.075, 0.74, -0.305], 0.034), 0.016, 0.002), part('spike', ball([0, 0.74, -0.31], 0.034), 0.016, 0.002), part('dino', ball([0.075, 0.74, -0.305], 0.034), 0.016, 0.002), part('hub', box([0, 0.665, -0.302], [0.1, 0.016, 0.012], 0.01), 0.014, 0.002), hoops('button', LUMPY, [[0.46, 0.036, 0.045]])],
    Pirate: () => [torso('sock'), hoops('stripe', LUMPY, [0.52, 0.64, 0.76, 0.88].map((y) => [y, 0.033, 0.014])), part('pirate', open(0.036, 0.115), 0.028, 0.004), hoops('leather', LUMPY, [[0.455, 0.045, 0.062]]), part('spike', carve(box([0, 0.455, -0.285], [0.07, 0.06, 0.03], 0.025), 0.01, box([0, 0.455, -0.32], [0.032, 0.024, 0.04], 0.01)), 0.015, 0.0025)],
    Hero: () => [torso('hero'), part('heroTrim', star([0, 0.75, chest(0, 0.75) - 0.005], 0.125), 0.017, 0.0025), hoops('heroTrim', LUMPY, [[0.46, 0.042, 0.028]]), part('heroTrim', lumpy(egg([0, 0.955, 0.02], [0.2, 0.06, 0.18]), 0.004, 6), 0.024, 0.004)],
    Cow: () => [torso('denim'), part('vest', open(0.036, 0.1), 0.028, 0.004), part('kerchief', lumpy(blend(0.03, egg([0, 0.965, -0.01], [0.19, 0.055, 0.185]), limb([0, 0.95, -0.16], [0, 0.8, -0.235], 0.075, 0.02)), 0.006, 7), 0.024, 0.004), part('spike', star([0.17, 0.78, chest(0.17, 0.78, 0.036) - 0.004], 0.075), 0.016, 0.0025), hoops('leather', LUMPY, [[0.45, 0.04, 0.06]]), part('spike', egg([0, 0.45, -0.3], [0.06, 0.045, 0.02]), 0.016, 0.0025)],
    Roo: () => [torso('roo'), belly('rooLight'), part('roo', lumpy(carve(egg([0, 0.51, -0.16], [0.2, 0.15, 0.175]), 0.03, egg([0, 0.68, -0.22], [0.15, 0.09, 0.13])), 0.005, 6), 0.024, 0.004), // someone is in the pocket
      part('roo', join(ball([0, 0.68, -0.27], 0.082), egg([0, 0.66, -0.345], [0.042, 0.035, 0.04]), ...mir(1).map((s) => turn(egg([s * 0.045, 0.79, -0.26], [0.024, 0.065, 0.016]), 2, -s * 0.25, [s * 0.045, 0.74, -0.26]))), 0.016, 0.0025), part('black', join(ball([0, 0.672, -0.385], 0.016), ...mir(0.036).map((x) => ball([x, 0.7, -0.338], 0.013))), 0.009, 0.0015)],
    Fire: () => [torso('fire', 0.016), hoops('fireBand', LUMPY, [[0.53, 0.03, 0.034], [0.72, 0.03, 0.034]]), part('leather', join(only(grow(LUMPY, 0.034), box([0, 0.7, -0.3], [0.022, 0.3, 0.25], 0.01)), lumpy(egg([0, 0.965, 0], [0.19, 0.05, 0.18]), 0.004, 6)), 0.02, 0.003)],
    Cat: () => [torso('cat'), belly('sharkBelly'), part('catTrim', lumpy(egg([0, 0.955, 0], [0.205, 0.05, 0.195]), 0.004, 6), 0.024, 0.004), part('spike', ball([0, 0.915, -0.205], 0.05), 0.018, 0.0025)],
    Knight: () => [torso('steel', 0.016), part('steelDark', lumpy(join(...mir(0.29).map((x) => egg([x, 0.93, 0], [0.135, 0.1, 0.14]))), 0.004, 6), 0.026, 0.004), part('button', only(grow(LUMPY, 0.036), box([0, 0.65, 0], [0.165, 0.36, 0.6], 0.012)), 0.024, 0.004), part('spike', star([0, 0.72, chest(0, 0.72, 0.036) - 0.006], 0.12), 0.017, 0.0025), hoops('leather', LUMPY, [[0.47, 0.036, 0.06]])],
    Wizard: () => [torso('robe', 0.014), hoops('heroTrim', LUMPY, [[0.5, 0.03, 0.044]]), part('heroTrim', join(egg([0, 0.96, 0], [0.24, 0.05, 0.215]), limb([0.06, 0.5, -0.3], [0.09, 0.36, -0.32], 0.026)), 0.022, 0.003), part('spike', join(...[[-0.11, 0.8, 0.06], [0.09, 0.67, 0.065], [-0.14, 0.6, 0.045]].map(([x, y, r]) => star([x, y, chest(x, y, 0.014) - 0.003], r)), star([0.02, 0.8, 0.2], 0.075), star([-0.12, 0.62, 0.255], 0.055), star([0.14, 0.64, 0.25], 0.05)), 0.015, 0.0025)],
    Shark: () => [torso('sharkSkin'), belly('sharkBelly'), part('steelDark', join(...mir(1).flatMap((s) => [0, 1, 2].map((i) => limb([s * (0.262 + i * 0.01), 0.79 - i * 0.05, -0.12], [s * (0.285 + i * 0.012), 0.76 - i * 0.05, -0.03], 0.014)))), 0.013, 0.002)],
  };

  // ---------- legs ----------
  const LEGS = blend(0.06, box([0, 0.36, 0], [0.24, 0.12, 0.17], 0.1), ...mir(0.135).map((x) => limb([x, 0.12, 0], [x, 0.34, 0], 0.13)));
  const shoes = (color) => part(color, lumpy(join(...mir(0.145).map((x) => egg([x, 0.07, -0.05], [0.13, 0.1, 0.2]))), 0.008, 6), 0.03, 0.005);
  const shins = () => part('skin', join(...mir(0.13).map((x) => limb([x, 0.1, 0], [x, 0.32, 0], 0.085))), 0.026, 0.004);
  const flare = (color, rows, wave) => ({ ...part(color, join(limb([0, rows[0][1], 0], [0, rows[3][1], 0], rows[0][0], rows[3][0]))), made: () => pottery({ rows: rows.map((r) => [...r, c3(color)]), K: 40, amp: 0.008, wave }) });
  const legs = {
    Shorts: () => [part('navy', lumpy(blend(0.05, box([0, 0.38, 0], [0.245, 0.11, 0.175], 0.1), ...mir(0.135).map((x) => limb([x, 0.28, 0], [x, 0.36, 0], 0.145))), 0.01, 6), 0.03, 0.005), shins(), part('sock', join(...mir(0.13).map((x) => drum(1, [x, 0.17, 0], 0.1, 0.035, 0.03))), 0.024, 0.004), shoes('band')],
    Skirt: () => [flare('skirt', [[0.2, 0.52, 1, 0.5], [0.27, 0.45, 1, 0.6], [0.36, 0.34, 1, 0.7], [0.44, 0.235, 1, 0.5], [0.45, 0.21, 0.8, -0.6], [0.4, 0.22, 0, -1], [0.1, 0.34, 0, -1]], [0.07, 9]), shins(), shoes('shoe')],
    Boots: () => [part('navy', lumpy(blend(0.04, box([0, 0.4, 0], [0.24, 0.1, 0.17], 0.09), ...mir(0.14).map((x) => limb([x, 0.22, 0.01], [x, 0.38, 0], 0.118, 0.128))), 0.008, 6), 0.03, 0.005), part('boot', lumpy(join(...mir(0.14).map((x) => blend(0.05, limb([x, 0.1, 0.02], [x, 0.2, 0.01], 0.137), egg([x, 0.075, -0.06], [0.135, 0.1, 0.205])))), 0.008, 6), 0.03, 0.005), part('cuff', lumpy(join(...mir(0.14).map((x) => drum(1, [x, 0.25, 0.01], 0.168, 0.04, 0.035))), 0.004, 6), 0.026, 0.004)],
    Paws: () => [part('dino', lumpy(blend(0.07, box([0, 0.37, 0], [0.26, 0.13, 0.2], 0.12), ...mir(0.145).flatMap((x) => [limb([x, 0.13, 0], [x, 0.34, 0], 0.15), egg([x, 0.085, -0.06], [0.155, 0.11, 0.2])])), 0.01, 6), 0.03, 0.005), part('cream', join(...mir(0.145).flatMap((x) => [-0.085, 0, 0.085].map((d) => ball([x + d, 0.055, -0.235 + abs(d) * 0.4], 0.045)))), 0.02, 0.003)],
    Robe: () => [flare('robe', [[0.24, 0.56, 1, 0.3], [0.31, 0.42, 1, 0.3], [0.37, 0.24, 1, 0.3], [0.42, 0.075, 1, 0.1], [0.415, 0.045, 0.6, -0.8], [0.36, 0.05, 0, -1], [0.1, 0.12, 0, -1]], [0.045, 7]), part('heroTrim', join(ring(1, [0, 0.075, 0], 0.415, 0.026)), 0.022, 0.003), shoes('shoe')],
  };

  // ---------- things for the back, measured from where they join on ----------
  const cape = { f: (x, y, z) => { const t = min(1, max(0, -y / 0.78)), w = 0.2 + 0.2 * sqrt(t), r = 0.08, qx = abs(x) - w + r, qy = abs(y + 0.39) - 0.4 + r, d = hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r; return (hypot(max(d + 0.02, 0), z - 0.075 - 0.42 * t * (1 - 0.42 * t) + 0.028 * cos(x * 17) * t) - 0.03) * 0.75; }, b: [-0.46, -0.86, -0.06, 0.46, 0.08, 0.46] };
  const backs = {
    Dino: () => [part('dino', lumpy(path([[0, 0.02, -0.04], [0, -0.13, 0.17], [0, -0.2, 0.4], [0, -0.13, 0.62], [0, 0.02, 0.78]], [0.21, 0.17, 0.12, 0.075, 0.025], 0.05), 0.008, 5), 0.03, 0.005), part('spike', join(cone([0, 0.0, 0.18], [0, 1, 0.6], 0.13, 0.06), cone([0, -0.1, 0.38], [0, 1, 0.35], 0.12, 0.052), cone([0, -0.075, 0.57], [0, 1, 0], 0.1, 0.045)), 0.024, 0.003)],
    Pack: () => [part('panel', lumpy(box([0, 0, 0.12], [0.215, 0.24, 0.115], 0.07), 0.006, 5), 0.03, 0.005), part('suitWhite', lumpy(join(...mir(0.1).map((x) => limb([x, -0.1, 0.23], [x, 0.13, 0.23], 0.075))), 0.004, 6), 0.026, 0.004), part('spike', join(...mir(0.1).map((x) => limb([x, -0.24, 0.13], [x, -0.33, 0.14], 0.05, 0.075))), 0.022, 0.003), part('helmet', join(...mir(0.1).map((x) => ball([x, 0.2, 0.23], 0.045))), 0.02, 0.003)],
    Cape: () => [part('cape', cape, 0.028, 0.004)],
    Roo: () => [part('roo', lumpy(path([[0, 0, -0.04], [0, -0.17, 0.16], [0, -0.3, 0.42], [0, -0.32, 0.72], [0, -0.28, 0.9]], [0.18, 0.14, 0.1, 0.065, 0.035], 0.05), 0.008, 5), 0.03, 0.005)],
    Cat: () => [part('cat', lumpy(path([[0, 0, -0.03], [0, -0.06, 0.16], [0, 0.08, 0.34], [0, 0.32, 0.4], [0.02, 0.48, 0.34]], [0.075, 0.066, 0.062, 0.06, 0.06], 0.04), 0.006, 6), 0.026, 0.004), part('catTrim', lumpy(limb([0.02, 0.47, 0.345], [0.05, 0.58, 0.26], 0.074, 0.055), 0.004, 6), 0.024, 0.004)],
    Shark: () => [part('sharkSkin', lumpy(join(squash(blend(0.03, limb([0, 0.16, 0.02], [0, 0.42, 0.28], 0.17, 0.03), limb([0, 0.2, 0.1], [0, 0.4, 0.28], 0.13, 0.03)), 2.4), path([[0, -0.08, -0.02], [0, -0.2, 0.22], [0, -0.2, 0.5]], [0.18, 0.125, 0.06], 0.04), squash(join(limb([0, -0.2, 0.48], [0, 0.08, 0.74], 0.09, 0.03), limb([0, -0.2, 0.48], [0, -0.38, 0.68], 0.08, 0.03)), 2)), 0.006, 5), 0.028, 0.004)],
  };

  const NECK = [move(TORSO, [0, -0.98, 0])], UPPER = [ball([0, 1.28, 0], 0.33)], out = {};
  const hats = { Dino: hatDino, Astro: hatAstro, Pirate: hatPirate, Hero: hatHero, Cow: hatCow, Felt: hatFelt, Roo: hatRoo, Fire: hatFire, Cat: hatCat, Shark: hatShark, Knight: hatKnight, Wizard: hatWizard };
  for (const k in hats) out['hat' + k] = { parts: hats[k], near: () => HEAD, evenSun: true };
  for (const k in HAIR) { out['hair' + k] = { parts: hair(k), near: () => HEAD, evenSun: true }; out[`hair${k}Hat`] = { parts: hair(k, true), near: () => [...HEAD, drum(1, [0, 0.55, 0], 0.5, 0.04)], evenSun: true }; }
  for (const k in bodies) out['body' + k] = { parts: bodies[k], near: () => [LEGS, ...UPPER], floor: true, evenSun: true };
  for (const k in legs) out['legs' + k] = { parts: legs[k], near: () => [TORSO], floor: true, evenSun: true };
  for (const k in backs) { const p = BACKS[k.toLowerCase()]; out['back' + k] = { parts: backs[k], near: () => [move(TORSO, p.map((v) => -v))], evenSun: true }; }
  return { models: out, neck: NECK };
}
