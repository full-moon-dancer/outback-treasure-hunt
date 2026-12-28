// The robot that unfolds out of the ute. Most of it is the ute itself, cut into pieces: the cab and the bonnet are its chest, and the tray splits into two legs.
// New bits come out from inside: a head, two arms, two roller-skate boots (which run on the ute's own wheels) and a golden key that winds it up. It looks along -Z.
import { ball, egg, box, limb, path, drum, ring, blend, join, only, lumpy, move } from './sdf.mjs';

export const HIP = [0.72, 3.4, -0.3]; // where the legs hang from, standing up
export function robot({ part, mir, ute }) {
  const NOSE = -1.28, big = 9, keep = (test, cut) => () => ute().filter(test).filter((p) => { const a = p.shape.b, b = cut.b; return a[0] < b[3] && a[3] > b[0] && a[1] < b[4] && a[4] > b[1] && a[2] < b[5] && a[5] > b[2]; }).map((p) => ({ ...p, shape: only(p.shape, cut), res: p.res * 1.25, err: p.err * 1.5 }));
  const small = (p) => p.half === 'back' && p.shape.b[5] < 0.6, front = (p) => p.half !== 'back'; // small: the frame behind the cab, and its lamps
  const nose = keep(front, box([0, 0, NOSE - big], [big, big, big], 0.001)), cab = keep((p) => front(p) || small(p), box([0, 0, NOSE + big], [big, big, big], 0.001));
  const leg = (s) => keep((p) => p.half === 'back' && !small(p), box([s * big, 0, 0], [big, big, big], 0.001));

  const head = () => [
    part('teal', lumpy(blend(0.05, box([0, 0.80, 0.02], [0.64, 0.54, 0.52], 0.24), box([0, 1.17, -0.44], [0.50, 0.075, 0.20], 0.07)), 0.018, 2.4, 3), 0.045, 0.008),
    part('dark', lumpy(join(drum(1, [0, 0.12, 0], 0.32, 0.22, 0.06), ...[0.66, 0.84, 1.02].map((y) => box([0, y, 0.53], [0.30, 0.042, 0.035], 0.03)), limb([0, 1.3, 0.05], [0.03, 1.66, 0.08], 0.05, 0.04)), 0.008, 4), 0.034, 0.007),
    part('cream', lumpy(box([0, 0.74, -0.43], [0.52, 0.40, 0.15], 0.14), 0.012, 3, 5), 0.036, 0.007),
    part('petalWhite', join(...mir(0.235).map((x) => egg([x, 0.90, -0.585], [0.185, 0.205, 0.10]))), 0.03, 0.004, { floats: true }), part('ink', join(...mir(0.215).map((x) => egg([x, 0.89, -0.672], [0.088, 0.10, 0.045]))), 0.024, 0.003, { floats: true }),
    part('petalWhite', join(...mir(0.215).map((x) => ball([x + 0.03, 0.935, -0.712], 0.026))), 0.014, 0.003, { floats: true }),
    part('cheek', join(...mir(0.385).map((x) => egg([x, 0.62, -0.572], [0.085, 0.07, 0.035]))), 0.026, 0.004, { floats: true }),
    part('ink', path([-2, -1, 0, 1, 2].map((i) => [i * 0.09, 0.505 + 0.021 * i * i, -0.592]), 0.032, 0.01), 0.022, 0.003, { floats: true }),
    part('gold', lumpy(join(...mir(0.68).map((x) => drum(0, [x, 0.80, 0.02], 0.21, 0.10, 0.05))), 0.010, 4), 0.034, 0.006), part('red', join(ball([0.03, 1.74, 0.085], 0.125), ...mir(0.785).map((x) => ball([x, 0.80, 0.02], 0.085))), 0.03, 0.005)];
  const arm = () => [ // hangs from the shoulder, which has a flat top to stand on
    part('teal', lumpy(egg([0, 0, 0], [0.50, 0.40, 0.50]), 0.018, 2.4, 6), 0.045, 0.008), part('dark', lumpy(limb([0, -0.2, 0], [0, -0.95, 0], 0.20, 0.18), 0.010, 4), 0.04, 0.009), part('gold', lumpy(drum(0, [0, -1.02, 0], 0.24, 0.27, 0.07), 0.010, 4), 0.038, 0.007)];
  const fore = () => [ // hangs from the elbow, with a big soft hand
    part('tray', lumpy(blend(0.05, drum(1, [0, -0.52, 0], 0.34, 0.36, 0.13), ...[-0.34, -0.56].map((y) => ring(1, [0, y, 0], 0.325, 0.045))), 0.012, 3), 0.042, 0.008), part('teal', lumpy(drum(1, [0, -0.88, 0], 0.37, 0.11, 0.07), 0.012, 3), 0.042, 0.008),
    part('cream', lumpy(blend(0.05, egg([0, -1.18, 0], [0.28, 0.27, 0.33]), ...[-0.20, 0, 0.20].map((z) => limb([0, -1.28, z], [0.02, -1.52, z * 1.25], 0.115, 0.105)), limb([0, -1.10, -0.24], [0, -1.28, -0.50], 0.115, 0.10)), 0.010, 4), 0.038, 0.007)];
  const boot = () => [ // the middle of the foot, on the ground. The wheels go 0.6 in front and behind
    part('teal', lumpy(blend(0.14, box([0, 1.20, 0.05], [0.37, 0.22, 0.92], 0.20), egg([0, 1.18, -0.78], [0.42, 0.30, 0.46]), drum(1, [0, 1.52, 0.22], 0.42, 0.30, 0.10)), 0.018, 2.4, 9), 0.05, 0.009),
    part('cream', lumpy(join(box([0, 0.97, -0.08], [0.40, 0.075, 1.06], 0.07), box([0, 1.36, -0.66], [0.17, 0.045, 0.30], 0.04)), 0.010, 4), 0.042, 0.008), part('alloy', lumpy(join(...[-0.6, 0.6].flatMap((z) => mir(0.30).map((x) => box([x, 0.70, z], [0.045, 0.28, 0.15], 0.04)))), 0.008, 4), 0.04, 0.008), part('red', lumpy(egg([0, 0.80, 1.06], [0.17, 0.20, 0.13]), 0.008, 4), 0.036, 0.006)];
  const hips = () => [part('dark', lumpy(blend(0.08, drum(0, [0, 0, 0], 0.40, 0.98, 0.12), box([0, 0.12, 0], [0.62, 0.26, 0.50], 0.12)), 0.014, 3), 0.055, 0.012), part('gold', lumpy(join(...mir(1.0).map((x) => drum(0, [x, 0, 0], 0.24, 0.07, 0.05))), 0.008, 4), 0.04, 0.008)];
  const key = () => [part('gold', lumpy(blend(0.05, limb([0, 0, -0.12], [0, 0, 0.62], 0.10), drum(2, [0, 0, 0.12], 0.19, 0.07, 0.04), ...mir(1).map((s) => ring(2, [s * 0.40, 0, 0.72], 0.27, 0.125)), box([0, 0, 0.70], [0.20, 0.13, 0.12], 0.08)), 0.012, 3), 0.036, 0.005, { floats: true })];
  const s = { evenSun: true, near: () => [] };
  return {
    models: { botNose: { parts: nose, ...s }, botCab: { parts: cab, ...s }, botLegL: { parts: leg(-1), ...s }, botLegR: { parts: leg(1), ...s }, botHead: { parts: head, ...s }, botArm: { parts: arm, ...s }, botFore: { parts: fore, ...s }, botBoot: { parts: boot, ...s }, botHips: { parts: hips, ...s }, key: { parts: key, ...s } },
    shadow: () => { // standing up, with its arms out a little, and somebody on its shoulder
      const [x, y, z] = HIP; return [...mir(x).flatMap((q) => [box([q, (y + 1.4) / 2, z], [0.5, (y - 1.4) / 2, 0.4], 0.1), box([q, 1.0, z], [0.38, 0.5, 1.05], 0.2), ...[-0.6, 0.6].map((w) => drum(0, [q, 0.52, z + w], 0.52, 0.18, 0.06))]), box([0, y + 0.8, -0.6], [0.98, 0.85, 1.0], 0.15), box([0, 5.65, -0.62], [0.62, 0.54, 0.52], 0.2), ...mir(1).flatMap((s) => [egg([s * 1.42, 4.5, -0.5], [0.5, 0.4, 0.5]), limb([s * 1.5, 4.4, -0.5], [s * 1.8, 3.5, -0.6], 0.2), limb([s * 1.8, 3.4, -0.6], [s * 1.9, 2.3, -0.9], 0.34)]), ball([-1.42, 6.2, -0.5], 0.36), limb([-1.42, 5.0, -0.5], [-1.42, 5.8, -0.5], 0.3, 0.22)].map((q) => ({ f: (a, b, c) => q.f(a / 0.88, b / 0.88, c / 0.88) * 0.88, b: q.b.map((v) => v * 0.88) }));
    },
  };
}
