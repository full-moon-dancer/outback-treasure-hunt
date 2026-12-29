// The second player: a cute red baby dinosaur that runs along beside the ute, and the spotty egg it hatches out of. It stands on y = 0 and looks along -Z.
// Every piece that moves has its hinge at its own origin; JOINTS says where the hinges go.
import { ball, egg, box, limb, path, ring, blend, join, only, carve, lumpy, move } from './sdf.mjs';

export const JOINTS = { hip: [0.27, 0.60, 0.04], arm: [0.36, 1.02, -0.20], tail: [0, 0.72, 0.30], neck: [0, 1.22, -0.06], jaw: [0, 0.20, -0.14] };
export function baby({ part, mir, c3, patches, plump }) {
  const red = '#e2392f', dark = '#b3231f', cream = '#ffe2b4', horn = '#ffb43a', T = JOINTS;
  const trunk = () => lumpy(blend(0.22, egg([0, 0.74, 0.06], [0.47, 0.47, 0.46]), egg([0, 1.10, -0.04], [0.33, 0.34, 0.32])), 0.022, 1.9, 4);
  const spike = (p, r, lean = 0) => blend(0.05, ball(p, r), limb(p, [p[0], p[1] + r * 1.35, p[2] + r * lean], r * 0.75, r * 0.34));
  const body = () => [
    part(red, trunk(), 0.055, 0.008), part(cream, lumpy(only(plump(trunk(), 0.032), egg([0, 0.72, -0.44], [0.31, 0.44, 0.36])), 0.008, 3), 0.045, 0.007),
    part(dark, patches(trunk(), [[-0.44, 0.86, 0.16, 0.15], [0.45, 0.70, 0.10, 0.17], [-0.36, 0.52, 0.34, 0.14], [0.27, 1.12, 0.18, 0.12]]), 0.045, 0.007),
    part(horn, lumpy(join(spike([0, 1.18, 0.27], 0.10, 0.9), spike([0, 0.93, 0.47], 0.11, 1.1)), 0.008, 4), 0.04, 0.007)];
  const tailShape = () => lumpy(path([[0, 0, 0], [0, -0.13, 0.36], [0, -0.17, 0.72], [0, -0.04, 1.02], [0, 0.10, 1.16]], [0.33, 0.26, 0.17, 0.105, 0.075], 0.16), 0.014, 2.6, 2);
  const tail = () => [part(red, tailShape(), 0.05, 0.008), part(dark, patches(tailShape(), [[0.20, -0.02, 0.36, 0.13], [-0.16, -0.10, 0.62, 0.10]]), 0.04, 0.007), part(horn, lumpy(join(spike([0, 0.13, 0.36], 0.095, 1.1), spike([0, 0.00, 0.66], 0.08, 1.1), spike([0, 0.07, 0.95], 0.06, 0.8)), 0.007, 4), 0.036, 0.007)];
  const skull = () => blend(0.16, egg([0, 0.50, 0.02], [0.54, 0.48, 0.50]), only(egg([0, 0.32, -0.44], [0.42, 0.31, 0.40]), box([0, 0.62, -0.44], [1, 0.44, 1], 0.05)), ...mir(0.30).map((x) => ball([x, 0.28, -0.22], 0.20)));
  const head = () => [
    part(red, lumpy(skull(), 0.018, 2.4, 7), 0.052, 0.008), part(dark, patches(skull(), [[0.40, 0.78, 0.10, 0.15], [-0.32, 0.86, 0.20, 0.14], [-0.50, 0.50, 0.12, 0.12]]), 0.042, 0.007),
    part('petalWhite', join(...mir(0.235).map((x) => egg([x, 0.66, -0.40], [0.185, 0.215, 0.13]))), 0.034, 0.004, { floats: true }),
    part('ink', join(...mir(0.215).map((x) => egg([x, 0.655, -0.508], [0.112, 0.135, 0.055]))), 0.026, 0.003, { floats: true }),
    part('petalWhite', join(...mir(0.215).flatMap((x) => [ball([x + 0.038, 0.71, -0.556], 0.034), ball([x - 0.035, 0.60, -0.553], 0.017)])), 0.014, 0.003, { floats: true }),
    part('ink', join(...mir(0.12).map((x) => ball([x, 0.47, -0.768], 0.034))), 0.02, 0.004), part('cheek', join(...mir(0.40).map((x) => egg([x, 0.38, -0.44], [0.085, 0.07, 0.05]))), 0.028, 0.005, { floats: true }),
    part('petalWhite', lumpy(join(...mir(0.13).map((x) => egg([x, 0.175, -0.73], [0.05, 0.065, 0.045]))), 0.004, 5), 0.024, 0.005, { floats: true }),
    part(horn, lumpy(join(spike([0, 1.00, -0.08], 0.105, 0.6), spike([0, 0.90, 0.26], 0.12, 1.0), spike([0, 0.62, 0.48], 0.11, 1.2)), 0.008, 4), 0.04, 0.007)];
  const lids = () => [part(red, lumpy(join(...mir(0.235).map((x) => egg([x, 0.655, -0.405], [0.196, 0.225, 0.205]))), 0.008, 4), 0.036, 0.005, { floats: true }), part('ink', join(...mir(0.215).map((x) => path([-2, -1, 0, 1, 2].map((i) => [x + i * 0.055, 0.60 + 0.014 * i * i, -0.592 + 0.012 * i * i]), 0.022))), 0.016, 0.003, { floats: true })]; // shut, for a blink
  const jaw = () => [ // the hinge is at the back of the mouth
    part(red, lumpy(blend(0.08, egg([0, -0.03, -0.29], [0.37, 0.12, 0.38]), egg([0, 0.0, -0.02], [0.32, 0.13, 0.18])), 0.012, 3, 5), 0.046, 0.007), part('tongue', lumpy(egg([0, 0.075, -0.32], [0.20, 0.055, 0.26]), 0.006, 4), 0.034, 0.006)];
  const arm = () => [part(red, lumpy(blend(0.05, limb([0, 0.02, 0.02], [0, -0.24, -0.16], 0.13, 0.095), ball([0, -0.27, -0.20], 0.105)), 0.008, 3), 0.036, 0.006), part(cream, join(...[-0.055, 0.055].map((x) => egg([x, -0.34, -0.27], [0.045, 0.06, 0.055]))), 0.026, 0.005)];
  const leg = () => [part(red, lumpy(blend(0.09, egg([0, -0.08, 0.02], [0.215, 0.29, 0.27]), limb([0, -0.24, 0.04], [0, -0.46, 0.02], 0.15, 0.13), egg([0, -0.49, -0.09], [0.185, 0.115, 0.27])), 0.012, 2.6, 8), 0.046, 0.007), part(cream, join(...[-0.11, 0, 0.11].map((x) => egg([x, -0.52, -0.33 + Math.abs(x) * 0.5], [0.058, 0.075, 0.07]))), 0.03, 0.005)];
  // little wings, for when it flies: a red arm along the front, and three fat fingers with skin between them. They lie flat, reaching out along +X from the hinge
  const TIPS = [[0.93, -0.05], [0.84, 0.30], [0.52, 0.50]], flatten = (s, k) => ({ b: [s.b[0], s.b[1] / k - 0.01, s.b[2], s.b[3], s.b[4] / k + 0.01, s.b[5]], f: (x, y, z) => s.f(x, y * k, z) / k });
  const wing = () => [part(horn, lumpy(flatten(blend(0.16, ...TIPS.map(([x, z]) => limb([0.02, 0, 0.06], [x - 0.03, 0, z], 0.17, 0.125))), 2.7), 0.010, 3, 2), 0.036, 0.006),
    part(red, lumpy(path([[-0.06, 0, 0.02], [0.30, 0.045, -0.13], [0.62, 0.05, -0.13], [0.95, 0.01, -0.06]], [0.095, 0.085, 0.072, 0.062], 0.06), 0.008, 3), 0.036, 0.006), part(red, lumpy(join(...TIPS.slice(1).map(([x, z]) => limb([0.10, 0.035, 0.02], [x - 0.02, 0.03, z], 0.045, 0.036))), 0.004, 4), 0.028, 0.005)];
  // clothes for the weather. They go over the body, and the spikes poke out through them
  const half1 = (b, f) => ({ b, f }), above = (y) => half1([-2, y - 0.02, -2, 2, 3, 2], (X, Y) => y - Y), blue = '#2f7fd6', deep = '#1f4f9c', sun = '#ffc91f', sunDeep = '#e9a513', front = (w, y0, y1) => box([0, (y0 + y1) / 2, -0.6], [w, (y1 - y0) / 2, 0.6], 0.02);
  const round1 = (y) => { const a = 1 - ((y - 0.74) / 0.47) ** 2, b = 1 - ((y - 1.10) / 0.34) ** 2, p = a > 0 ? 0.47 * Math.sqrt(a) : 0, q = b > 0 ? 0.33 * Math.sqrt(b) : 0; return p > q ? [p, 0.06] : [q, -0.04]; }; // how fat the body is at that height, and where its middle is
  const rolls = () => lumpy(blend(0.018, only(plump(trunk(), 0.075), above(0.50)), ...[0.565, 0.725, 0.885, 1.035].map((y, i) => { const [r, z] = round1(y); return ring(1, [0, y, z], Math.max(r, [0.45, 0.46, 0.42, 0.33][i]) + 0.055, 0.094); }), ring(1, [0, 1.165, -0.03], 0.235, 0.085)), 0.010, 2.6, 6);
  const puffer = () => [part(blue, rolls(), 0.05, 0.008), part(deep, only(plump(rolls(), 0.014), front(0.032, 0.54, 1.18)), 0.03, 0.006, { floats: true }), part('yellow', ball([0, 1.13, -0.415], 0.042), 0.026, 0.005, { floats: true })];
  const pufferArm = () => [part(blue, lumpy(blend(0.02, egg([0, 0.02, 0.01], [0.195, 0.155, 0.195]), egg([0, -0.125, -0.08], [0.185, 0.095, 0.185]), egg([0, -0.225, -0.15], [0.158, 0.070, 0.158])), 0.008, 3, 3), 0.042, 0.007)];
  const brim = (z) => 0.785 - 0.33 * z, over = (y1) => half1([-2, 0, -2, 2, 2, 2], (x, y, z) => (brim(z) + y1 - y) * 0.95);
  const dome = () => blend(0.10, plump(skull(), 0.072), egg([0, 0.88, 0.05], [0.445, 0.40, 0.455])), slab = (on, d, y0, y1, r) => plump(only(only(plump(on, d - r), over(y0 + r)), { b: [-2, 0, -2, 2, 2, 2], f: (x, y, z) => (y - brim(z) - y1 + r) * 0.95 }), r); // slab: a band round it, with soft edges
  const beanie = () => [part('yellow', lumpy(only(dome(), over(0.02)), 0.014, 2.4, 2), 0.045, 0.007), part('petalWhite', lumpy(slab(dome(), 0.022, 0.21, 0.30, 0.012), 0.005, 3, 2), 0.030, 0.006, { floats: true }), part(blue, lumpy(slab(dome(), 0.052, -0.01, 0.145, 0.05), 0.010, 3.4, 4), 0.034, 0.006, { floats: true }), part('petalWhite', lumpy(ball([0, 1.36, 0.05], 0.155), 0.030, 7, 3), 0.036, 0.008)];
  const bell = () => lumpy(only(blend(0.06, plump(trunk(), 0.078), limb([0, 1.08, -0.03], [0, 0.58, 0.05], 0.345, 0.555)), above(0.47), 0.06), 0.014, 2.0, 5);
  const coat = () => [part(sun, bell(), 0.05, 0.008), part(sunDeep, lumpy(join(only(plump(bell(), 0.020), half1([-2, 0.3, -2, 2, 0.6, 2], (x, y) => y - 0.545), 0.03), only(plump(bell(), 0.016), front(0.060, 0.52, 1.14), 0.02), ...mir(0.27).map((x) => only(plump(bell(), 0.022), box([x, 0.70, -0.5], [0.105, 0.035, 0.5], 0.025), 0.02))), 0.005, 3), 0.032, 0.006, { floats: true }), part('navy', join(ball([0, 0.98, -0.475], 0.055), ball([0, 0.80, -0.555], 0.056), ball([0, 0.63, -0.605], 0.056)), 0.026, 0.005, { floats: true })];
  const coatArm = () => [part(sun, lumpy(blend(0.04, limb([0, 0.02, 0.02], [0, -0.20, -0.135], 0.172, 0.150)), 0.008, 3, 3), 0.042, 0.007), part(sunDeep, lumpy(limb([0, -0.185, -0.125], [0, -0.215, -0.146], 0.176, 0.172), 0.006, 3), 0.034, 0.006, { floats: true })];
  const face = (y) => -0.13 - 0.16 * Math.min(1, Math.max(0, (y - 0.72) / 0.26)), open = (d) => half1([-2, -0.1, -1, 2, 2, 2], (x, y, z) => (face(y) + d - z) * 0.85);
  const hood = () => [part(sun, lumpy(only(only(plump(skull(), 0.086), open(0), 0.03), above(0.06), 0.05), 0.012, 2.4, 6), 0.048, 0.007), part(sunDeep, lumpy(only(only(only(plump(skull(), 0.112), open(-0.02), 0.03), half1([-2, -0.1, -1, 2, 2, 2], (x, y, z) => (z - face(y) - 0.075) * 0.85), 0.03), above(0.08), 0.04), 0.006, 3), 0.034, 0.006, { floats: true })];
  // the egg: two halves with a zigzag edge. The top half is also worn as a hat for a little while
  const EGG = [0.62, 0.80, 0.62], MID = 0.78, spots = [[0.50, 0.62, -0.30, 0.17, 'pink'], [-0.44, 0.92, -0.36, 0.16, 'blue'], [0.05, 0.45, -0.55, 0.15, 'purple'], [0.12, 1.22, -0.42, 0.14, 'pink'], [-0.55, 0.52, 0.18, 0.18, 'purple'], [0.52, 1.00, 0.24, 0.16, 'blue'], [0.02, 0.60, 0.60, 0.18, 'pink'], [-0.22, 1.24, 0.34, 0.15, 'purple'], [0.0, 0.98, -0.60, 0.12, 'purple'], [-0.30, 1.42, -0.05, 0.11, 'pink']];
  const whole = () => egg([0, 0.80, 0], EGG), hollow = () => carve(whole(), 0.03, egg([0, 0.80, 0], EGG.map((v) => v - 0.10)));
  const half = (up) => { const zig = (x, z) => { const a = Math.atan2(x, z) / (2 * Math.PI) * 9, t = Math.abs(a - Math.floor(a) - 0.5) * 2; return MID + 0.17 * (t - 0.5); }; return { b: up ? [-2, MID - 0.13, -2, 2, 2, 2] : [-2, -0.1, -2, 2, MID + 0.13, 2], f: (x, y, z) => (up ? zig(x, z) - y : y - zig(x, z)) * 0.62 }; };
  const shell = (up) => () => [part(cream, lumpy(only(hollow(), half(up)), 0.010, 2.4, 3), 0.045, 0.007, { floats: true }), ...['pink', 'blue', 'purple'].map((c) => part(c, only(patches(whole(), spots.filter((s) => s[4] === c)), half(up)), 0.04, 0.007, { floats: true }))];
  const s = { evenSun: true, near: () => [] }, eggShape = [{ ...part(cream, lumpy(whole(), 0.010, 2.4, 3), 0.055, 0.008), }, ...['pink', 'blue', 'purple'].map((c) => part(c, patches(whole(), spots.filter((q) => q[4] === c)), 0.042, 0.007))];
  return {
    models: { babyBody: { parts: body, ...s }, babyTail: { parts: tail, ...s }, babyHead: { parts: head, ...s }, babyJaw: { parts: jaw, ...s }, babyLids: { parts: lids, ...s }, babyArm: { parts: arm, ...s }, babyLeg: { parts: leg, ...s }, babyWing: { parts: wing, ...s }, babyPuffer: { parts: puffer, ...s }, babyPufferArm: { parts: pufferArm, ...s }, babyBeanie: { parts: beanie, ...s }, babyCoat: { parts: coat, ...s }, babyCoatArm: { parts: coatArm, ...s }, babyHood: { parts: hood, ...s }, eggWhole: { parts: () => eggShape, ...s }, eggTop: { parts: shell(true), ...s }, eggBottom: { parts: shell(false), ...s } },
    shadow: () => [trunk(), move(tailShape(), T.tail), move(skull(), T.neck), ...mir(T.hip[0]).map((x) => move(leg()[0].shape, [x, T.hip[1], T.hip[2]])), ...mir(T.arm[0]).map((x) => move(arm()[0].shape, [x, T.arm[1], T.arm[2]]))],
  };
}
