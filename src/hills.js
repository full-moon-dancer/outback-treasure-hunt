// The shape of the sheep farm: one road that splits in two, and joins up again before the treasure. The left road goes up and down over big hills, and the right
// one through the paddocks. The heights are worked out twice, by the same sums: here for the game, and in HILLS (below) for the graphics chip.
// run: metres from the start of the level. u: metres to the right of the middle line, which carries on straight between the two roads.
const { sin, cos, abs, PI } = Math, step = (a, b, v) => { const t = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return t * t * (3 - 2 * t); };
const LOOP = 480, W = 2 * PI / LOOP;
export const BEND3 = [[8, 1, 0.9], [2.6, 3, 2.2]]; // the farm's own gentle bends
export const GAP = 34, SPLIT = [180, 330], JOIN = [870, 1020], CHOOSE = 204; // how far each road is from the middle, where they part and meet, and where the ute has to be on one side or the other
export const CREST = (n) => 375 + 90 * n, HIGH = 5.6; // the tops of the six big hills, and how high they are
export const gap = (run) => (run <= SPLIT[0] || run >= JOIN[1] ? 0 : GAP * (step(SPLIT[0], SPLIT[1], run) - step(JOIN[0], JOIN[1], run)));
export const mid = (s) => BEND3[0][0] * sin(BEND3[0][1] * W * s + BEND3[0][2]) + BEND3[1][0] * sin(BEND3[1][1] * W * s + BEND3[1][2]);
export const laneX = (run, lane) => mid(run) + lane * gap(run);

// which road the ute is on. on: is there a split at all? (Not on the start screen.) shift: how far run is ahead of the place on the loop. lane: -1 left, 1 right. m: the same, but it glides from one to the other
export const fork = { on: false, shift: 0, m: 0, lane: 0 };

export function hill(run, u) { // how high the land is
  const inside = fork.on && run > 330 && run < 870, g = fork.on ? gap(run) : 0, e = abs(u) - g; let h = 0;
  if (inside) h = step(0, 0.9, 0.5 + 0.5 * cos((run - 375) / 90 * 2 * PI)) * HIGH * (1 - step(-22, -3, u)) * (1 - step(34, 106, e)) + (0.5 - 0.5 * cos((run - 330) / 60 * 2 * PI)) * 0.9 * step(3, 22, u) * (1 - step(30, 70, e));
  if (e > 15 && e < 104) { const side = u < 0 ? 0 : 2.1; h += step(15, 58, e) * (1 - step(62, 104, e)) * (5.2 + 3.1 * sin(run * W * 3 + side) + 1.5 * sin(run * W * 7 + side * 2.3)); }
  return h;
}
export const hillAt = (x, z) => { const run = fork.shift - z; return hill(run, x - mid(run)); };

const f = (v) => { const s = v.toFixed(9).replace(/0+$/, ''); return s.endsWith('.') ? s + '0' : s; };
export const HILLS = `
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${f(BEND3[0][0])} * sin(${f(BEND3[0][1] * W)} * s + ${f(BEND3[0][2])}) + ${f(BEND3[1][0])} * sin(${f(BEND3[1][1] * W)} * s + ${f(BEND3[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${f(GAP)} * (smoothstep(${f(SPLIT[0])}, ${f(SPLIT[1])}, run) - smoothstep(${f(JOIN[0])}, ${f(JOIN[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${f(2 * PI / 90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${f(2 * PI / 60)});
  return inside * (big * ${f(HIGH)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${f(W * 3)} + side) + 1.5 * sin(run * ${f(W * 7)} + side * 2.3));
}
`;
