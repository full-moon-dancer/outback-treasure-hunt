// The surprise dinosaur you can ride, the presents that decorate the ute, and the coin jar. Same measurements as models.mjs: forward is -Z, right is +X, one unit is a metre.
import { ball, egg, box, limb, path, drum, ring, blend, join, carve, only, lumpy, turn, move, noise } from './sdf.mjs';

export const EXTRA = { // extra clay colours
  wicker: '#d9a04e', wickerDark: '#a96a2e', blanket: '#189a94', rope: '#6b4129', tan: '#c98647', tanLight: '#f0cfa0', nose: '#2a2026', bandana: '#dd3226', duck: '#ffcb1f', beak: '#f5821e', surf: '#fbeedb', surfPink: '#f27fb3', surfBlue: '#4b9be1',
  teddy: '#a8713f', teddyLight: '#dfb27c', horn: '#f3e3c4', hornTip: '#5b4436', tabby: '#ee9238', tabbyDark: '#b85f1c', rocket: '#e23a2d', flameOut: '#ff8a1c', flameIn: '#ffd23c', frame: '#f27fb4', lens: '#241c2c', gift: '#8f5fd6', ribbon: '#ffc928', jar: '#a9d8e6', jarRim: '#6fb4cc',
};
const { cos, sin, hypot, min, max } = Math;

export function extras({ part, mir, c3, grown, dino }) {
  // ---------- the dinosaur you can ride: a body without legs, one leg (used four times), and a basket with a blanket under it ----------
  const { plump, patches, skinned, BODY_SPOTS } = dino, K = 0.55; // it's a little one, about as wide as the ute
  const trunkShape = () => lumpy(blend(0.7, egg([0, 3.5, 0.6], [1.85, 1.6, 2.6]), limb([0, 3.7, -0.5], [0, 4.0, -1.15], 1.6, 1.36), ...mir(1.0).flatMap((x) => [ball([x, 2.95, -0.9], 0.86), ball([x, 2.95, 2.0], 0.92)]),
    path([[0, 3.5, 2.6], [0.1, 2.9, 4.6], [0.3, 2.4, 6.2], [0.7, 2.5, 7.6]], [1.15, 0.72, 0.4, 0.16], 0.3)), 0.09, 1.1);
  const rideBody = () => [part(skinned(2.55), trunkShape(), 0.17, 0.04, { care: 3, reach: 3 }), part('dinoDark', patches(trunkShape(), [...BODY_SPOTS.filter(([, y]) => y > 2.4), [0.35, 2.7, 6.3, 0.34], [-0.5, 3.4, 4.3, 0.4], [1.5, 2.7, 3.0, 0.42], [-1.6, 2.6, 2.9, 0.44]]), 0.1, 0.02, { care: 2, reach: 3 })];
  const rideLeg = () => [part(skinned(-0.45), lumpy(limb([0, 0, 0], [0, -2.42, -0.1], 0.8, 0.66), 0.07, 1.1, 2), 0.15, 0.03, { care: 3 }), part('cream', join(...[-0.32, 0, 0.32].map((d) => egg([d, -2.83, -0.68 + Math.abs(d) * 0.35], [0.16, 0.17, 0.14]))), 0.07, 0.015), part('dinoDark', patches(lumpy(limb([0, 0, 0], [0, -2.42, -0.1], 0.8, 0.66), 0.07, 1.1, 2), [[0.7, -1.2, 0.1, 0.34], [-0.7, -1.7, 0.0, 0.3], [0.1, -0.9, 0.8, 0.32]]), 0.09, 0.02, { care: 2 })];
  const back = () => grown(trunkShape(), K, [0, 0, 0]);
  const basketAt = [0, 2.72, 0.34], rim = (y, x, z, r) => { const c = 0.34; return { b: [-x - r, y - r, basketAt[2] - z - r, x + r, y + r, basketAt[2] + z + r], f: (a, b, d) => { const u = Math.abs(a) - (x - c), v = Math.abs(d - basketAt[2]) - (z - c); return hypot(hypot(max(u, 0), max(v, 0)) + min(max(u, v), 0) - c, b - y) - r; } }; };
  const saddle = () => {
    const [, y, z] = basketAt, wall = carve(box([0, y + 0.22, z], [0.76, 0.30, 1.16], 0.26), 0.05, box([0, y + 0.42, z], [0.64, 0.42, 1.04], 0.2)); const weave = (px, py, pz) => { const a = Math.atan2(px / 0.76, (pz - z) / 1.16) * 9, t = sin(a) * sin(py * 26) > 0 ? 1 : 0; return c3('wicker').map((v, i) => v + (c3('wickerDark')[i] - v) * t * 0.55); };
    return [
      part('blanket', lumpy(only(plump(back(), 0.055), box([0, 2.4, z], [1.3, 0.62, 1.36], 0.12)), 0.012, 3), 0.055, 0.008, { care: 2 }),
      part('ribbon', lumpy(only(plump(back(), 0.085), join(box([0, 2.4, z - 1.24], [1.3, 0.60, 0.075], 0.05), box([0, 2.4, z + 1.24], [1.3, 0.60, 0.075], 0.05))), 0.008, 3), 0.045, 0.007, { care: 2 }),
      part(weave, lumpy(wall, 0.018, 4), 0.04, 0.006, { care: 3 }),
      part('wickerDark', lumpy(join(rim(y + 0.50, 0.72, 1.12, 0.075), rim(y + 0.02, 0.74, 1.14, 0.06)), 0.012, 5), 0.036, 0.006),
      part('rope', join(...mir(1).map((s) => path([[s * 0.30, y + 0.86, z - 1.32], [s * 0.42, y + 0.55, z - 1.75], [s * 0.62, y + 0.28, -1.72]], 0.035, 0.03))), 0.026, 0.004),
    ];
  };

  // ---------- presents for the ute: each is sculpted where it sits ----------
  const surf = () => { const at = [0.42, 2.86, -0.5], flat = lumpy({ b: [0.05, 2.74, -2.15, 0.8, 3.0, 1.15], f: (x, y, z) => { const k = (z - at[2]) / 1.6, w = 0.33 * Math.sqrt(max(0, 1 - Math.abs(k) ** 2.6)) + 0.004, d = hypot(max(Math.abs(x - at[0]) - w + 0.05, 0), (y - at[1] - 0.09 * k * k) * 1.0) - 0.055; return max(d, Math.abs(z - at[2]) - 1.6) * 0.8; } }, 0.008, 3);
    return [part((x, y, z) => { const k = (z - at[2]) / 1.6; return c3(Math.abs(x - at[0]) < 0.045 ? 'surfBlue' : k < -0.62 || (k > 0.30 && k < 0.44) ? 'surfPink' : 'surf'); }, flat, 0.03, 0.003, { care: 4 }), part('surfBlue', join(...[[-0.16, 0.72], [0.16, 0.72], [0, 0.9]].map(([x, z]) => limb([at[0] + x, 2.9, z - 0.1], [at[0] + x, 3.1, z + 0.08], 0.05, 0.03))), 0.026, 0.004),
      part('rope', join(...[-1.0, 0.14].map((z) => only(ring(2, [at[0], 2.72, z], 0.36, 0.028), box([at[0], 3.05, z], [0.5, 0.36, 0.1], 0.01)))), 0.024, 0.004)]; };
  // a kelpie pup in a red scarf, sitting up in the tray. Its head turns on its own
  const pup = () => [ // sits at the origin, looking along -Z
    part((x, y, z) => c3(z < -0.10 && y < 0.62 && Math.abs(x) < 0.17 ? 'tanLight' : 'tan'), lumpy(blend(0.09, egg([0, 0.26, 0.06], [0.27, 0.27, 0.32]), egg([0, 0.52, -0.06], [0.2, 0.26, 0.2]), ...mir(0.13).flatMap((x) => [limb([x, 0.45, -0.18], [x, 0.08, -0.26], 0.085, 0.07)]), ...mir(0.22).map((x) => egg([x, 0.17, 0.10], [0.13, 0.17, 0.21]))), 0.012, 5), 0.032, 0.005),
    part('tanLight', join(...mir(0.13).map((x) => egg([x, 0.055, -0.31], [0.085, 0.06, 0.11])), ...mir(0.24).map((x) => egg([x, 0.055, -0.06], [0.08, 0.06, 0.13]))), 0.03, 0.005),
    part('bandana', lumpy(blend(0.03, ring(1, [0, 0.72, -0.05], 0.165, 0.055), only(egg([0, 0.62, -0.2], [0.17, 0.17, 0.08]), box([0, 0.55, -0.2], [0.3, 0.17, 0.2], 0.02))), 0.006, 6), 0.026, 0.004),
  ];
  const pupHead = () => [
    part((x, y, z) => c3(z < -0.2 && y < 0.17 ? 'tanLight' : 'tan'), lumpy(blend(0.07, egg([0, 0.16, -0.03], [0.225, 0.2, 0.215]), egg([0, 0.09, -0.25], [0.115, 0.095, 0.16]), ...mir(1).map((s) => limb([s * 0.15, 0.29, 0.02], [s * 0.20, 0.52, 0.03], 0.075, 0.03))), 0.008, 5), 0.026, 0.004),
    part('nose', join(egg([0, 0.135, -0.40], [0.055, 0.042, 0.04]), ...mir(0.095).map((x) => ball([x, 0.21, -0.215], 0.038))), 0.016, 0.003), part('cream', join(...mir(0.105).map((x) => ball([x, 0.225, -0.247], 0.011))), 0.008, 0.002), part('tongue', egg([0.03, 0.01, -0.33], [0.045, 0.02, 0.08]), 0.018, 0.003),
  ];
  const pupTail = () => [part((x, y) => c3(y > 0.3 ? 'tanLight' : 'tan'), lumpy(path([[0, 0, 0], [0, 0.12, 0.17], [0, 0.36, 0.22]], [0.07, 0.06, 0.035], 0.04), 0.006, 6), 0.024, 0.004)];
  const duck = () => { const o = [0, 1.52, -2.0]; const m = (s) => move(s, o); return [part('duck', lumpy(m(blend(0.1, egg([0, 0.27, 0.03], [0.36, 0.28, 0.44]), ball([0, 0.70, -0.2], 0.27), limb([0, 0.36, 0.36], [0, 0.58, 0.56], 0.15, 0.05), ...mir(0.33).map((x) => egg([x, 0.32, 0.1], [0.08, 0.15, 0.25])))), 0.014, 4), 0.04, 0.006), part('beak', lumpy(m(blend(0.02, egg([0, 0.67, -0.49], [0.15, 0.05, 0.13]), egg([0, 0.61, -0.46], [0.11, 0.035, 0.1]))), 0.006, 5), 0.026, 0.004), part('nose', join(...mir(0.13).map((x) => m(ball([x, 0.78, -0.42], 0.045)))), 0.018, 0.003)]; };
  const flag = () => [ // on a whippy pole; it sways around the foot of the pole
    part('cream', limb([0, 0, 0], [0, 1.75, 0], 0.035, 0.026), 0.024, 0.004), part('red', ball([0, 1.79, 0], 0.07), 0.026, 0.004),
    part((x, y, z) => c3(((z * 3.2) % 1 + 1) % 1 < 0.5 ? 'orange' : 'yellow'), lumpy({ b: [-0.12, 1.05, 0, 0.12, 1.72, 1.05], f: (x, y, z) => { const k = z / 1.0, h = 0.31 * (1 - k) + 0.02; return (hypot(max(Math.abs(y - 1.38) - h, 0), max(z - 1.0, 0, -z), max(Math.abs(x - 0.07 * sin(z * 6)) - 0.012, 0)) - 0.024) * 0.75; } }, 0.006, 5), 0.03, 0.004, { care: 3 })];
  const balloons = () => [ // tied to the corner of the tray, at the origin
    ...[['pink', -0.18, 1.35, 0.06], ['blue', 0.26, 1.52, 0.16], ['purple', 0.05, 1.83, -0.12]].map(([c, x, y, z], i) => part(c, lumpy(blend(0.03, egg([x, y, z], [0.235, 0.275, 0.235]), limb([x, y - 0.27, z], [x, y - 0.32, z], 0.03, 0.05)), 0.008, 4, i), 0.034, 0.005)),
    part('cream', join(...[[-0.18, 1.35, 0.06], [0.26, 1.52, 0.16], [0.05, 1.83, -0.12]].map(([x, y, z]) => path([[0, 0, 0], [x * 0.5 + 0.03, (y - 0.3) * 0.5, z * 0.5], [x, y - 0.3, z]], 0.013, 0.01))), 0.012, 0.002)];
  const teddy = () => { const o = [0, 1.02, -3.14], m = (s) => move(s, o); return [part('teddy', lumpy(m(blend(0.05, egg([0, 0.12, 0], [0.24, 0.26, 0.18]), ball([0, 0.52, -0.02], 0.225), ...mir(0.18).map((x) => ball([x, 0.69, 0], 0.085)), ...mir(1).flatMap((s) => [limb([s * 0.17, 0.26, -0.02], [s * 0.42, 0.42, -0.03], 0.085, 0.08), limb([s * 0.13, -0.05, -0.08], [s * 0.22, -0.13, -0.27], 0.105, 0.1)]))), 0.012, 5), 0.032, 0.005),
    part('teddyLight', join(m(egg([0, 0.46, -0.2], [0.11, 0.085, 0.07])), m(egg([0, 0.1, -0.13], [0.15, 0.17, 0.08])), ...mir(0.22).map((x) => m(ball([x, -0.13, -0.34], 0.065)))), 0.026, 0.004), part('nose', join(m(egg([0, 0.5, -0.265], [0.04, 0.03, 0.025])), ...mir(0.085).map((x) => m(ball([x, 0.57, -0.215], 0.028)))), 0.014, 0.002), part('rope', m(only(ring(1, [0, 0.12, 0.06], 0.27, 0.03), box([0, 0.12, 0], [0.5, 0.05, 0.36], 0.01))), 0.022, 0.003)]; };
  const horns = () => { const c = [0.42, 1.62, -2.92], pts = (s) => [[s * 0.2, 1.64, -2.93], [s * c[0] * 1.5, 1.64, -2.93], [s * 1.06, 1.80, -2.95], [s * 1.30, 2.16, -2.97]]; return [part((x) => { const t = min(1, max(0, (Math.abs(x) - 1.10) * 7)); return c3('horn').map((v, i) => v + (c3('hornTip')[i] - v) * t); }, lumpy(join(...mir(1).map((s) => path(pts(s), [0.13, 0.125, 0.09, 0.02], 0.05))), 0.01, 4), 0.032, 0.005), part('rope', lumpy(limb([-0.22, 1.64, -2.93], [0.22, 1.64, -2.93], 0.15), 0.014, 7), 0.034, 0.005)]; };
  const pinStick = () => [part('cream', limb([0, 0, 0], [0, 0.86, 0], 0.032), 0.022, 0.004)];
  const pinWheel = () => [ // turns around the origin, facing +Z
    ...['pink', 'yellow', 'blue', 'purple'].map((c, i) => part(c, turn(lumpy(blend(0.03, egg([0.16, 0.13, 0.02], [0.20, 0.13, 0.035]), egg([0.27, 0.03, 0.035], [0.12, 0.12, 0.035])), 0.006, 5, i), 2, i * Math.PI / 2), 0.026, 0.004)), part('red', ball([0, 0, 0.055], 0.07), 0.024, 0.004)];
  const garland = () => { // flowers pressed all along the outside of the tray
    const spots = [...mir(1).flatMap((s) => [0.45, 1.05, 1.65, 2.25].map((z, i) => ({ p: [s * 1.23, 1.33 + 0.06 * sin(i * 2.2), z], side: s, i: i + (s > 0 ? 1 : 0) }))), ...[-0.72, -0.24, 0.24, 0.72].map((x, i) => ({ p: [x, 1.33 + 0.05 * sin(i * 2), 2.76], side: 0, i }))];
    const petals = (q) => [0, 1, 2, 3, 4].map((k) => { const a = k * 1.2566 + q.i, u = cos(a) * 0.105, v = sin(a) * 0.105; return q.side ? egg([q.p[0], q.p[1] + v, q.p[2] + u], [0.045, 0.082, 0.082]) : egg([q.p[0] + u, q.p[1] + v, q.p[2]], [0.082, 0.082, 0.045]); });
    return [...['pink', 'purple', 'blue'].map((c, j) => part(c, blend(0.02, ...spots.filter((q) => q.i % 3 === j).flatMap(petals)), 0.04, 0.008, { care: 2 })), part('yellow', join(...spots.map((q) => (q.side ? egg([q.p[0] + q.side * 0.03, q.p[1], q.p[2]], [0.045, 0.06, 0.06]) : egg([q.p[0], q.p[1], q.p[2] + 0.03], [0.06, 0.06, 0.045])))), 0.032, 0.007)]; };
  const puss = () => { const o = [-0.42, 2.34, -0.62], m = (s) => move(s, o), band = (x, y, z) => c3(sin((z - o[2]) * 21 + 0.8 * sin(x * 9)) > 0.45 ? 'tabbyDark' : 'tabby'); return [ // curled up on the roof of the cab, watching the road
    part(band, lumpy(m(blend(0.08, egg([0, 0.18, 0.1], [0.27, 0.2, 0.42]), ball([0, 0.36, -0.36], 0.215), ...mir(1).flatMap((s) => [limb([s * 0.12, 0.50, -0.36], [s * 0.15, 0.66, -0.35], 0.07, 0.025), limb([s * 0.13, 0.08, -0.25], [s * 0.13, 0.06, -0.50], 0.075, 0.065)]), path([[0.1, 0.12, 0.45], [0.36, 0.1, 0.46], [0.52, 0.1, 0.22]], [0.075, 0.07, 0.055], 0.04))), 0.010, 5), 0.032, 0.005),
    part('tanLight', m(join(egg([0, 0.31, -0.54], [0.09, 0.06, 0.05]), ...mir(0.13).map((x) => egg([x, 0.055, -0.53], [0.07, 0.05, 0.05])))), 0.024, 0.004), part('nose', m(join(...mir(0.09).map((x) => egg([x, 0.40, -0.55], [0.028, 0.038, 0.02])))), 0.014, 0.002), part('pink', m(ball([0, 0.345, -0.585], 0.024)), 0.013, 0.002)]; };
  const rockets = () => { const R = (s) => { const x = s * 1.36, y = 1.18; return { body: blend(0.05, limb([x, y, 0.72], [x, y, 1.92], 0.185), ...[0, 1, 2].map((k) => { const a = k * 2.094 + 1.57; return limb([x + cos(a) * 0.12, y + sin(a) * 0.12, 1.70], [x + cos(a) * 0.32, y + sin(a) * 0.32, 2.04], 0.05, 0.035); })), nose: limb([x, y, 0.60], [x, y, 0.28], 0.175, 0.04), pipe: drum(2, [x, y, 2.08], 0.14, 0.07, 0.03) }; }, L = [R(-1), R(1)];
    return [part('rocket', lumpy(join(...L.map((r) => r.body)), 0.010, 4), 0.036, 0.005), part('cream', join(...L.map((r) => r.nose)), 0.03, 0.004), part('dark', join(...L.map((r) => r.pipe), ...mir(1.2).map((x) => box([x, 1.18, 1.2], [0.06, 0.05, 0.10], 0.03))), 0.03, 0.004)]; };
  const flame = () => [part('flameOut', lumpy(blend(0.05, limb([0, 0, 0.05], [0, 0, 0.62], 0.15, 0.03), limb([0.05, 0.05, 0.1], [0.10, 0.10, 0.44], 0.08, 0.025), limb([-0.06, -0.03, 0.1], [-0.12, -0.05, 0.40], 0.08, 0.025)), 0.010, 6), 0.03, 0.005), part('flameIn', only(limb([0, 0.03, 0.02], [0, 0.05, 0.40], 0.165, 0.05), box([0, 0.2, 0.2], [0.13, 0.2, 0.5], 0.02)), 0.026, 0.005)]; // points backwards from the origin
  const sunnies = () => { const y = 1.86, z = -1.44, lens = (s, r, d) => { const x = s * 0.44; return turn({ b: [x - r - 0.1, y - r, z - d, x + r + 0.1, y + r, z + d], f: (px, py, pz) => { const e = hypot((px - x) / 1.12, (py - y) / (py > y ? 0.86 : 1)) - r; return (hypot(max(e + 0.03, 0), max(Math.abs(pz - z) - d + 0.03, 0)) + min(max(e + 0.03, Math.abs(pz - z) - d + 0.03), 0) - 0.03) * 0.85; } }, 1, s * -0.03, [x, y, z]); };
    return [part('frame', lumpy(blend(0.04, ...mir(1).map((s) => lens(s, 0.38, 0.06)), limb([-0.16, y + 0.12, z], [0.16, y + 0.12, z], 0.055), ...mir(1).map((s) => path([[s * 0.86, y + 0.12, z], [s * 1.02, y + 0.12, z + 0.1], [s * 1.03, y + 0.10, z + 0.9]], 0.05, 0.04))), 0.008, 4), 0.034, 0.005), part('lens', join(...mir(1).map((s) => move(lens(s, 0.31, 0.06), [0, 0, -0.03]))), 0.03, 0.004), part('cream', join(...mir(0.44).map((x) => limb([x - 0.17, y + 0.02, z - 0.085], [x - 0.05, y + 0.15, z - 0.085], 0.024))), 0.018, 0.003)]; };
  const gift = () => { const B = box([0, 0.42, 0], [0.42, 0.42, 0.42], 0.09); return [part('gift', lumpy(B, 0.016, 3), 0.045, 0.006), part('ribbon', lumpy(join(box([0, 0.42, 0], [0.105, 0.445, 0.445], 0.05), box([0, 0.42, 0], [0.445, 0.445, 0.105], 0.05), ...mir(1).map((s) => turn(ring(2, [s * 0.17, 1.0, 0], 0.13, 0.058), 2, s * -0.35, [0, 0.86, 0])), ball([0, 0.89, 0], 0.085)), 0.010, 5), 0.034, 0.005)]; };

  // ---------- the coin jar, for the corner of the screen: a fat jar with its front cut away, and the coins inside ----------
  const pot = (d) => blend(0.18, drum(1, [0, -0.12, 0], 0.92 + d, 0.82 + d, 0.34), drum(1, [0, 0.80, 0], 0.66 + d, 0.2 + d, 0.08));
  const jarBack = () => [part('jarRim', lumpy(only(carve(pot(0), 0.05, move(pot(-0.13), [0, 0.12, 0])), box([0, 0, -0.62], [1.4, 1.4, 0.80], 0.02)), 0.012, 3), 0.045, 0.004, { floats: true })];
  const jarFront = () => [part('jar', lumpy(join(ring(1, [0, 0.98, 0], 0.68, 0.125), only(carve(pot(0.02), 0.05, move(pot(-0.13), [0, 0.12, 0]), { b: [-0.63, -0.62, 0, 0.63, 0.50, 2], f: (x, y, z) => max(hypot(max(Math.abs(x) - 0.28, 0), max(Math.abs(y + 0.09) - 0.20, 0)) - 0.35, -z) }), box([0, 0, 0.75], [1.4, 1.4, 0.80], 0.02))), 0.012, 3), 0.045, 0.004, { floats: true })];
  const pauseKnob = () => [part('orange', lumpy(drum(2, [0, 0, 0], 1, 0.3, 0.26), 0.035, 1.6), 0.05, 0.004, { floats: true }), part('cream', lumpy(join(box([-0.27, 0.02, 0.32], [0.155, 0.47, 0.13], 0.1), box([0.27, -0.02, 0.32], [0.155, 0.47, 0.13], 0.1)), 0.016, 3), 0.032, 0.0015, { floats: true })];
  const s = { evenSun: true };
  return {
    models: {
      rideBody: { parts: rideBody, evenSun: true }, rideLeg: { parts: rideLeg, evenSun: true }, saddle: { parts: saddle, near: () => [back()], evenSun: true },
      toySurf: { parts: surf, ...s }, pup: { parts: pup, ...s }, pupHead: { parts: pupHead, ...s }, pupTail: { parts: pupTail, ...s }, toyDuck: { parts: duck, ...s }, toyFlag: { parts: flag, ...s }, balloons: { parts: balloons, ...s }, toyTeddy: { parts: teddy, ...s }, toyHorns: { parts: horns, ...s },
      pinStick: { parts: pinStick, ...s }, pinWheel: { parts: pinWheel, ...s }, toyGarland: { parts: garland, ...s }, toyPuss: { parts: puss, ...s }, toyRockets: { parts: rockets, ...s }, flame: { parts: flame, ...s }, toySunnies: { parts: sunnies, ...s }, gift: { parts: gift, floor: true, ...s },
    },
    icons: { jarBack: { parts: jarBack, ...s }, jarFront: { parts: jarFront, ...s }, gift: { parts: gift, ...s }, pauseKnob: { parts: pauseKnob, ...s } },
    rideShadow: () => [...rideBody().slice(0, 1).map((p) => grown(p.shape, K, [0, 0, 0])), ...mir(1).flatMap((x) => [-0.9, 2.0].map((z) => limb([x * K, 3 * K, z * K], [x * K, 0.5 * K, z * K], 0.8 * K, 0.66 * K))), path([[0, 3.8 * K, -0.4], [0, 3.4, -1.9], [0, 3.5, -3.0]], [0.8, 0.4, 0.3], 0.2), box([0, 3.1, 0.34], [0.76, 0.35, 1.16], 0.2), ball([0, 4.2, 0.9], 0.33), limb([0, 3.4, 0.9], [0, 3.8, 0.9], 0.3, 0.22), ball([0, 4.0, -0.2], 0.28)],
    RIDE: K,
  };
}
