// The big sign over the road at the start of each place. (The farm's is in farm.mjs.) They face +Z, towards you as you drive, and stand 7.4 either side of the middle.
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, noise } from './sdf.mjs';
const { cos, sin, min, max, abs, PI } = Math;

export function signs({ part, mir, c3, patches, board }) {
  const mixed = (a, b, f) => (x, y, z) => { const t = min(1, max(0, f(x, y, z))), p = c3(a), q = c3(b); return p.map((v, i) => v + (q[i] - v) * t); };

  // ---------- the desert: a very big dinosaur stands right across the road, with the sign hung on its side ----------
  const signDino = () => {
    const legs = mir(7.75).flatMap((x) => [[0.35, 0], [-1.9, 0.25]].map(([z, d]) => { const s = x > 0 ? 1 : -1; return [s * (abs(x) - d), z]; }));
    const hide = blend(0.55, limb([-6.4, 8.95, -0.95], [6.4, 8.95, -0.95], 2.45, 2.45), ...legs.map(([x, z]) => limb([x * 0.96, 7.9, z], [x, 0.55, z], 1.10, 0.88)), path([[-7.0, 9.8, -0.6], [-8.9, 10.7, -0.1], [-9.8, 12.0, 0.4], [-9.4, 12.9, 0.7]], [1.5, 1.05, 0.78, 0.72], 0.4), path([[7.0, 9.0, -0.8], [9.4, 8.6, -0.9], [11.6, 9.3, -0.7], [13.2, 11.0, -0.4]], [1.4, 0.88, 0.50, 0.20], 0.4));
    const head = blend(0.25, egg([-9.2, 13.3, 1.0], [1.12, 1.02, 1.12]), egg([-8.75, 12.82, 2.1], [0.95, 0.70, 0.95]));
    return [
      part('dino', lumpy(blend(0.3, hide, head), 0.05, 0.8), 0.20, 0.045, { care: 3, reach: 2.2 }),
      part('dinoDark', patches(blend(0.3, hide, head), [[-6.9, 10.9, 0.2, 0.75], [6.6, 10.7, 0.3, 0.85], [-7.6, 5.9, 1.2, 0.60], [7.6, 4.8, 1.2, 0.62], [-9.9, 11.4, 0.9, 0.42], [-8.3, 10.6, 0.8, 0.50], [0.4, 11.2, 0.2, 0.75], [-3.4, 11.1, 0.2, 0.55], [3.6, 11.15, 0.2, 0.42], [9.0, 8.9, 0.0, 0.46], [10.8, 9.2, -0.1, 0.32], [7.5, 7.3, 1.3, 0.50], [-7.9, 3.3, 1.2, 0.42], [-10.1, 13.7, 1.5, 0.30]]), 0.11, 0.022, { care: 2.6 }),
      part('dinoBelly', lumpy(join(...legs.flatMap(([x, z]) => [-0.5, 0, 0.5].map((a) => egg([x + sin(a) * 0.86, 0.26, z + cos(a) * 0.86], [0.24, 0.24, 0.20])))), 0.012, 2), 0.09, 0.018, { floats: true }),
      part('cream', join(...mir(0.42).map((d) => egg([-9.10 + d * 1.1, 14.02, 1.62], [0.38, 0.42, 0.33]))), 0.07, 0.014, { floats: true }), part('black', join(...mir(0.40).map((d) => egg([-9.0 + d * 1.1, 14.02, 1.88], [0.17, 0.21, 0.11])), path([-0.72, -0.52, -0.26, 0, 0.26, 0.52, 0.72].map((u) => { const v = -0.30 + 0.30 * (u / 0.72) ** 2; return [-8.75 + u, 12.82 + v, 2.10 + 0.95 * Math.sqrt(1 - (u / 0.95) ** 2 - (v / 0.70) ** 2)]; }), 0.075, 0.03), ...mir(0.20).map((d) => egg([-8.72 + d * 1.1, 13.20, 2.96], [0.08, 0.06, 0.06]))), 0.045, 0.010, { floats: true }),
      part('hat', lumpy(join(...mir(4.6).map((x) => ({ ...carve(limb([x, 8.95, -0.95], [x + 0.01, 8.95, -0.95], 2.60), 0.02, box([x + 1.17, 8.95, -0.95], [1.0, 3, 3], 0.02), box([x - 1.17, 8.95, -0.95], [1.0, 3, 3], 0.02)) })), box([0, 8.72, 1.42], [5.75, 1.76, 0.17], 0.14)), 0.03, 1.1), 0.13, 0.030, { care: 3, reach: 1.2 }),
      ...board('Welcome to', 0.86, 0, 9.42, 1.64, 'cream'), ...board('Dino Downs', 1.32, 0, 7.58, 1.65, 'yellow')];
  };

  // ---------- the garden: a sign on two enormous daisies. Somebody has fallen into the flower on top, and only the bottom is showing ----------
  const signBee = () => {
    const green = mixed('stem', 'stemDark', (x, y, z) => 0.5 + 1.4 * noise(x * 0.9 + 4, y * 0.55, z * 0.9)), leaf = (x, y, s, L, W, up) => move(turn(turn(blend(0.12, egg([L * 0.46, 0, 0], [L * 0.44, 0.14, W]), limb([L * 0.6, 0, 0], [L, 0.08, 0], 0.18, 0.08)), 2, up), 1, s > 0 ? -0.5 : PI + 0.5), [x, y, 0.1]);
    const petals = ([x, y, z], n, r, l, w) => blend(0.05, ...Array.from({ length: n }, (_, i) => move(turn(egg([r, 0, 0.05 * sin(i * 2.9)], [l, w, 0.26]), 2, i / n * PI * 2 + 0.2), [x, y, z])));
    const Y = 11.55, cup = blend(0.12, egg([0, Y, 0], [0.9, 0.5, 0.9]), ...Array.from({ length: 9 }, (_, i) => move(turn(turn(egg([1.45, 0, 0], [1.10, 0.20, 0.62]), 2, 0.52), 1, i / 9 * PI * 2 + 0.17), [0, Y, 0]))), bee = egg([0, Y + 1.65, 0], [1.22, 1.62, 1.22]);
    const stripes = (x, y, z) => { const d = y - Y + 0.05 * sin(x * 3 + z * 2); return c3((d > 1.12 && d < 1.62) || (d > 2.12 && d < 2.62) ? 'beeDark' : 'bee'); }, kick = (s) => [[s * 0.66, Y + 2.35, 0.72], [s * 1.42, Y + 2.75, 1.20], [s * 1.62, Y + 3.45, 1.25]];
    return [
      part(green, lumpy(blend(0.2, ...mir(7.35).flatMap((x) => { const s = x > 0 ? 1 : -1; return [path([[x, 0, 0], [x + s * 0.22, 3.4, 0], [x - s * 0.08, 7.5, 0], [x + s * 0.18, 11.0, 0.1]], [0.52, 0.44, 0.40, 0.36], 0.2), egg([x, 0.05, 0], [0.95, 0.34, 0.95]), leaf(x + s * 0.2, 2.4, s, 2.7, 0.80, 0.50), leaf(x + s * 0.1, 4.6, s, 2.2, 0.66, 0.62)]; }), path([[-7.2, 6.7, -0.1], [0, 6.2, -0.1], [7.2, 6.7, -0.1]], 0.27, 0.2), limb([0, 10.2, -0.1], [0, 11.4, 0], 0.42, 0.42)), 0.035, 1.2), 0.14, 0.034, { care: 3 }),
      part('#7a52b8', lumpy(blend(0.35, box([0, 8.62, 0.10], [6.55, 1.85, 0.20], 0.18), egg([0, 10.1, 0.10], [3.4, 0.75, 0.20])), 0.03, 0.9), 0.15, 0.030, { care: 3, floats: true, reach: 1.2 }),
      part('petalWhite', lumpy(join(...mir(7.5).map((x) => petals([x, 11.6, 0.35], 10, 1.05, 0.72, 0.40))), 0.02, 1.6), 0.12, 0.030, { care: 3, floats: true }), part('yellow', lumpy(join(...mir(7.5).map((x) => egg([x, 11.6, 0.58], [0.66, 0.66, 0.30]))), 0.04, 3), 0.10, 0.026, { floats: true }),
      part('petal', lumpy(cup, 0.03, 1.4), 0.13, 0.030, { care: 3, floats: true }), part(stripes, lumpy(bee, 0.025, 1.8), 0.070, 0.008, { care: 3, floats: true }),
      part('beeDark', lumpy(join(limb([0, Y + 3.15, 0], [0.03, Y + 3.62, 0], 0.22, 0.07), ...mir(1).map((s) => path(kick(s), 0.15, 0.05))), 0.008, 3), 0.06, 0.013, { floats: true }), part('red', lumpy(join(...mir(1).map((s) => { const [x, y, z] = kick(s)[2]; return blend(0.08, egg([x, y + 0.12, z], [0.25, 0.20, 0.30]), egg([x, y + 0.20, z + 0.22], [0.21, 0.16, 0.25])); })), 0.010, 3), 0.06, 0.013, { floats: true }), // it has lost its footing, but not its gumboots
      part('wing', lumpy(join(...mir(1).map((s) => move(turn(turn(egg([0, 1.05, 0], [0.62, 1.15, 0.12]), 2, -s * 1.12), 1, -s * 0.25), [s * 0.85, Y + 1.25, 0.35]))), 0.012, 2), 0.09, 0.018, { floats: true, care: 2.5 }),
      ...board('Welcome to', 0.92, 0, 9.42, 0.36, 'cream'), ...board('Bumble Bottom', 1.10, 0, 7.60, 0.37, 'yellow')];
  };

  // ---------- the jungle: a crocodile's face looks down from between two trees, and the road goes in under its teeth ----------
  const signCroc = () => {
    const bark = mixed('bark2', 'bark2Pale', (x, y, z) => 0.45 + 1.3 * noise(x * 0.8 + 2, y * 0.5, z * 0.8)), face = blend(0.45, box([0, 8.75, 0], [6.55, 1.95, 0.32], 0.30), ...mir(3.1).map((x) => egg([x, 11.0, 0.05], [1.55, 1.40, 0.62])), egg([0, 10.6, 0], [2.4, 0.8, 0.34]));
    const tooth = (x, h) => limb([x, 6.95, 0.12], [x + 0.03 * sin(x * 5), 6.95 - h, 0.20], 0.36, 0.10), puffs = mir(7.6).flatMap((x) => { const s = x > 0 ? 1 : -1; return [egg([x + s * 0.5, 12.0, -0.3], [1.7, 1.25, 1.4]), egg([x - s * 0.5, 13.0, -0.4], [1.35, 1.05, 1.2]), egg([x + s * 1.6, 12.9, -0.2], [1.15, 0.95, 1.05])]; });
    return [
      part(bark, lumpy(blend(0.25, ...mir(7.5).flatMap((x) => { const s = x > 0 ? 1 : -1; return [limb([x, 0.2, -0.2], [x + s * 0.12, 11.6, -0.2], 0.62, 0.46), ...[0.3, 1.9, 3.4, 4.9].map((a) => path([[x, 1.2, -0.2], [x + s * 0.75 * abs(cos(a)) + 0.0, 0.42, -0.2 + 0.9 * sin(a)], [x + s * 1.35 * abs(cos(a)), 0.02, -0.2 + 1.5 * sin(a)]], [0.34, 0.32, 0.18], 0.2))]; })), 0.05, 1), 0.14, 0.036, { care: 3 }),
      part((x, y, z) => { let near = 1e9, k = 0; puffs.forEach((q, i) => { const d = q.f(x, y, z); if (d < near) { near = d; k = i; } }); const t = 0.5 + 0.5 * sin(k * 2.4 + 1), p = c3('canopy'), q = c3('canopyLight'); return p.map((v, i) => v + (q[i] - v) * t * 0.9); }, lumpy(blend(0.2, ...puffs), 0.10, 0.9, 2), 0.18, 0.044, { care: 3, floats: true }),
      part('croc', lumpy(face, 0.04, 0.9), 0.16, 0.034, { care: 3, floats: true, reach: 1.6 }), part('crocDark', patches(face, [[-5.9, 9.9, 0.4, 0.55], [5.8, 7.7, 0.4, 0.50], [-6.1, 7.6, 0.4, 0.42], [6.0, 10.0, 0.4, 0.48], [0.2, 11.2, 0.4, 0.42], [-1.0, 10.95, 0.4, 0.26], [1.25, 10.9, 0.4, 0.28]]), 0.10, 0.020, { floats: true, care: 2.6 }),
      part('petalWhite', lumpy(join(...[-5.7, -4.6, -3.4, -2.3, -1.15, 0, 1.15, 2.3, 3.4, 4.6, 5.7].map((x, i) => tooth(x, i % 2 ? 0.72 : 0.98)), ...mir(3.1).map((x) => egg([x, 11.25, 0.52], [0.92, 0.94, 0.42]))), 0.012, 2), 0.09, 0.020, { care: 2.6, floats: true }),
      part('eyeGold', join(...mir(3.1).map((x) => egg([x * 0.965, 11.12, 0.78], [0.56, 0.60, 0.26]))), 0.07, 0.014, { floats: true }), part('ink', join(...mir(3.1).map((x) => egg([x * 0.95, 11.08, 0.98], [0.17, 0.46, 0.12])), ...mir(0.62).map((x) => egg([x, 10.52, 0.36], [0.26, 0.13, 0.08]))), 0.05, 0.011, { floats: true }), part('petalWhite', join(...mir(3.1).map((x) => ball([x * 0.95 + 0.14, 11.36, 1.06], 0.10))), 0.04, 0.010, { floats: true }),
      ...board('Welcome to', 0.92, 0, 9.30, 0.36, 'cream'), ...board('Crocaback', 1.62, 0, 7.34, 0.37, 'yellow')];
  };
  return { signDino, signBee, signCroc };
}
export const SIGN_SHADOW = 17; // half the width of the patch of shadow under each one
