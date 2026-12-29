// A tiny clay-sculpting kit: shapes are "distance functions" that can be
// squished together smoothly, then turned into triangles.
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;

const { min, max, abs, sqrt, hypot, floor, cos, sin, PI } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---------- noise ----------
function hash(x, y, z) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
export function noise(x, y, z) {
  const ix = floor(x), iy = floor(y), iz = floor(z);
  let fx = x - ix, fy = y - iy, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const l = (a, b, t) => a + (b - a) * t;
  return 2 * l(
    l(l(hash(ix, iy, iz), hash(ix + 1, iy, iz), fx), l(hash(ix, iy + 1, iz), hash(ix + 1, iy + 1, iz), fx), fy),
    l(l(hash(ix, iy, iz + 1), hash(ix + 1, iy, iz + 1), fx), l(hash(ix, iy + 1, iz + 1), hash(ix + 1, iy + 1, iz + 1), fx), fy), fz) - 1;
}

// ---------- shapes ---------- each is { f(x,y,z) -> distance, b: [min xyz, max xyz] }
const S = (f, b) => ({ f, b });
export const ball = (c, r) => S((x, y, z) => hypot(x - c[0], y - c[1], z - c[2]) - r,
  [c[0] - r, c[1] - r, c[2] - r, c[0] + r, c[1] + r, c[2] + r]);
export const egg = (c, r) => S((x, y, z) => {
  const px = (x - c[0]), py = (y - c[1]), pz = (z - c[2]);
  const k0 = hypot(px / r[0], py / r[1], pz / r[2]);
  const k1 = hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  return k1 < 1e-6 ? -min(...r) : k0 * (k0 - 1) / k1;
}, [c[0] - r[0], c[1] - r[1], c[2] - r[2], c[0] + r[0], c[1] + r[1], c[2] + r[2]]);
export const box = (c, h, r = 0.04) => { r = min(r, h[0], h[1], h[2]); return S((x, y, z) => {
  const qx = abs(x - c[0]) - h[0] + r, qy = abs(y - c[1]) - h[1] + r, qz = abs(z - c[2]) - h[2] + r;
  return hypot(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
}, [c[0] - h[0], c[1] - h[1], c[2] - h[2], c[0] + h[0], c[1] + h[1], c[2] + h[2]]); };
// fat line from a to b, radius can change along it
export const limb = (a, b, ra, rb = ra) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz;
  const R = max(ra, rb);
  return S((x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const t = clamp((px * bx + py * by + pz * bz) / l2, 0, 1);
    return hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
  }, [min(a[0], b[0]) - R, min(a[1], b[1]) - R, min(a[2], b[2]) - R, max(a[0], b[0]) + R, max(a[1], b[1]) + R, max(a[2], b[2]) + R]);
};
export const path = (pts, r, k = 0.02) => blend(k, ...pts.slice(1).map((p, i) => limb(pts[i], p, Array.isArray(r) ? r[i] : r, Array.isArray(r) ? r[i + 1] : r)));
// rounded cylinder along an axis (0=x 1=y 2=z)
export const drum = (axis, c, r, half, round = 0.03) => {
  const o = [[1, 2], [0, 2], [0, 1]][axis];
  const e = [r, r, r]; e[axis] = half;
  return S((x, y, z) => {
    const p = [x - c[0], y - c[1], z - c[2]];
    const dx = hypot(p[o[0]], p[o[1]]) - r + round, dy = abs(p[axis]) - half + round;
    return min(max(dx, dy), 0) + hypot(max(dx, 0), max(dy, 0)) - round;
  }, [c[0] - e[0], c[1] - e[1], c[2] - e[2], c[0] + e[0], c[1] + e[1], c[2] + e[2]]);
};
export const ring = (axis, c, R, r) => {
  const o = [[1, 2], [0, 2], [0, 1]][axis];
  const e = [R + r, R + r, R + r]; e[axis] = r;
  return S((x, y, z) => {
    const p = [x - c[0], y - c[1], z - c[2]];
    return hypot(hypot(p[o[0]], p[o[1]]) - R, p[axis]) - r;
  }, [c[0] - e[0], c[1] - e[1], c[2] - e[2], c[0] + e[0], c[1] + e[1], c[2] + e[2]]);
};

const ub = (s) => s.reduce((b, q) => b.map((v, i) => (i < 3 ? min(v, q.b[i]) : max(v, q.b[i]))), [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]);
const boxDist = (b, x, y, z) => hypot(max(b[0] - x, x - b[3], 0), max(b[1] - y, y - b[4], 0), max(b[2] - z, z - b[5], 0));
export { boxDist };
export const blend = (k, ...s) => S((x, y, z) => {
  let d = 1e9;
  for (let i = 0; i < s.length; i++) {
    if (boxDist(s[i].b, x, y, z) > d + k) continue;
    const e = s[i].f(x, y, z);
    if (k > 0) { const h = max(k - abs(d - e), 0) / k; d = min(d, e) - h * h * k * 0.25; } else d = min(d, e);
  }
  return d;
}, ub(s).map((v, i) => v + (i < 3 ? -k * 0.25 : k * 0.25)));
export const join = (...s) => blend(0, ...s);
export const carve = (a, k, ...cuts) => S((x, y, z) => {
  let d = a.f(x, y, z);
  for (const c of cuts) { if (boxDist(c.b, x, y, z) >= k - d) continue; /* too far away to cut anything here */ const e = -c.f(x, y, z); const h = max(k - abs(d - e), 0) / (k || 1); d = max(d, e) + h * h * k * 0.25; }
  return d;
}, a.b);
export const only = (a, c) => S((x, y, z) => max(a.f(x, y, z), c.f(x, y, z)), a.b.map((v, i) => (i < 3 ? max(v, c.b[i]) : min(v, c.b[i]))));
export const lumpy = (a, amp, freq, seed = 0) => S((x, y, z) => a.f(x, y, z) + amp * noise(x * freq + seed, y * freq + seed * 1.7, z * freq - seed), a.b.map((v, i) => v + (i < 3 ? -amp : amp)));
export const turn = (a, axis, ang, pivot = [0, 0, 0]) => {
  const c = cos(ang), s = sin(ang), i = [[1, 2], [2, 0], [0, 1]][axis];
  const rot = (p, sg) => { const q = p.slice(); q[i[0]] = p[i[0]] * c - sg * p[i[1]] * s; q[i[1]] = sg * p[i[0]] * s + p[i[1]] * c; return q; };
  const nb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
  for (let k = 0; k < 8; k++) {
    const p = rot([a.b[k & 1 ? 3 : 0] - pivot[0], a.b[k & 2 ? 4 : 1] - pivot[1], a.b[k & 4 ? 5 : 2] - pivot[2]], 1);
    for (let j = 0; j < 3; j++) { nb[j] = min(nb[j], p[j] + pivot[j]); nb[j + 3] = max(nb[j + 3], p[j] + pivot[j]); }
  }
  return S((x, y, z) => { const p = rot([x - pivot[0], y - pivot[1], z - pivot[2]], -1); return a.f(p[0] + pivot[0], p[1] + pivot[1], p[2] + pivot[2]); }, nb);
};
export const move = (a, t) => S((x, y, z) => a.f(x - t[0], y - t[1], z - t[2]), a.b.map((v, i) => v + t[i % 3]));
// squeeze a shape thinner from side to side
export const squash = (a, k) => S((x, y, z) => a.f(x * k, y, z) / k, [a.b[0] / k, a.b[1], a.b[2], a.b[3] / k, a.b[4], a.b[5]]);
export const mirrorX = (a) => join(a, S((x, y, z) => a.f(-x, y, z), [-a.b[3], a.b[1], a.b[2], -a.b[0], a.b[4], a.b[5]]));

// ---------- turn a shape into triangles (surface nets) ----------
export function mesh(shape, res) {
  const pad = res * 2, b = shape.b;
  const n = [0, 1, 2].map((i) => Math.ceil((b[i + 3] - b[i] + pad * 2) / res) + 1);
  const o = [b[0] - pad, b[1] - pad, b[2] - pad];
  const [nx, ny, nz] = n, f = shape.f;
  const g = new Float32Array(nx * ny * nz);
  for (let k = 0, q = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, q++) g[q] = f(o[0] + i * res, o[1] + j * res, o[2] + k * res);
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], N = [], I = [];
  const at = (i, j, k) => i + nx * (j + ny * k);
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const v = new Float32Array(8), e = res * 0.4;
  const grad = (x, y, z) => {
    const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e);
    const l = hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l, l / (2 * e)];
  };
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { v[c] = g[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (v[c] < 0) m++; }
    if (m === 0 || m === 8) continue;
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (const [a, c] of E) if (v[a] < 0 !== v[c] < 0) {
      const t = v[a] / (v[a] - v[c]);
      sx += (a & 1) + t * ((c & 1) - (a & 1)); sy += ((a >> 1) & 1) + t * (((c >> 1) & 1) - ((a >> 1) & 1)); sz += (a >> 2) + t * ((c >> 2) - (a >> 2)); cnt++;
    }
    let x = o[0] + (i + sx / cnt) * res, y = o[1] + (j + sy / cnt) * res, z = o[2] + (k + sz / cnt) * res;
    for (let s = 0; s < 2; s++) { const q = grad(x, y, z), d = clamp(f(x, y, z) / max(q[3], 0.3), -res * 0.5, res * 0.5); x -= q[0] * d; y -= q[1] * d; z -= q[2] * d; }
    const q = grad(x, y, z);
    id[at(i, j, k)] = P.length / 3; P.push(x, y, z); N.push(q[0], q[1], q[2]);
  }
  const quad = (a, b2, c, d, flip) => { if (a < 0 || b2 < 0 || c < 0 || d < 0) return; flip ? I.push(a, c, b2, a, d, c) : I.push(a, b2, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[at(i, j, k)] < 0;
    if (s !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s);
  }
  return { P: new Float32Array(P), N: new Float32Array(N), I: new Uint32Array(I) };
}

// ---------- shading that is worked out here so the TV doesn't have to ----------
const DIRS = Array.from({ length: 40 }, (_, i) => { const u = (i + 0.5) / 40, a = i * PI * (3 - sqrt(5)), r = sqrt(u); return [r * cos(a), r * sin(a), sqrt(1 - u)]; });
export function scene(shapes, ground = true) {
  return (x, y, z) => { let d = ground ? y : 1e9; for (const s of shapes) { if (boxDist(s.b, x, y, z) >= d) continue; d = min(d, s.f(x, y, z)); } return d; };
}
// the same scene, but quicker well away from everything: each spot remembers how far off the nearest thing is, which is enough to know how far it's safe to look
export function quick(f, [x0, y0, z0, x1, y1, z1], s = 0.12) {
  const nx = Math.ceil((x1 - x0) / s) + 1, ny = Math.ceil((y1 - y0) / s) + 1, nz = Math.ceil((z1 - z0) / s) + 1, G = new Float32Array(nx * ny * nz).fill(NaN);
  return (x, y, z) => {
    const i = Math.round((x - x0) / s), j = Math.round((y - y0) / s), k = Math.round((z - z0) / s); if (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz) return f(x, y, z);
    const n = (k * ny + j) * nx + i, a = x0 + i * s, b = y0 + j * s, c = z0 + k * s; let g = G[n]; if (g !== g) g = G[n] = f(a, b, c); const safe = g - hypot(x - a, y - b, z - c); return safe > 0.22 ? safe : f(x, y, z);
  };
}
export function shade(m, f, L, { reach = 1.4, start = 0.03, soft = 9, far = 7, near = f } = {}) {
  const n = m.P.length / 3, ao = new Float32Array(n), sun = new Float32Array(n);
  for (let v = 0; v < n; v++) {
    const nx = m.N[v * 3], ny = m.N[v * 3 + 1], nz = m.N[v * 3 + 2];
    const px = m.P[v * 3] + nx * start, py = m.P[v * 3 + 1] + ny * start, pz = m.P[v * 3 + 2] + nz * start;
    const s = nz < 0 ? -1 : 1, a = -1 / (s + nz), b = nx * ny * a;
    const T = [1 + s * nx * nx * a, s * b, -s * nx], B = [b, s + ny * ny * a, -ny];
    let open = 0;
    for (const d of DIRS) {
      const dx = T[0] * d[0] + B[0] * d[1] + nx * d[2], dy = T[1] * d[0] + B[1] * d[1] + ny * d[2], dz = T[2] * d[0] + B[2] * d[1] + nz * d[2];
      let t = 0.01, hit = 1;
      for (let i = 0; i < 24 && t < reach; i++) { const q = near(px + dx * t, py + dy * t, pz + dz * t); if (q < 0.004) { hit = t / reach; break; } t += max(q, 0.01); }
      open += hit;
    }
    ao[v] = open / DIRS.length;
    sun[v] = nx * L[0] + ny * L[1] + nz * L[2] < -0.25 ? 0.5 : sunAt(f, px, py, pz, L, soft, far);
  }
  m.ao = ao; m.sun = sun; return m;
}
export function sunAt(f, x, y, z, L, soft = 9, far = 7, steps = 90) {
  let t = 0.03, r = 1;
  for (let i = 0; i < steps && t < far; i++) { const q = f(x + L[0] * t, y + L[1] * t, z + L[2] * t); if (q < 0.002) return 0; r = min(r, soft * q / t); t += clamp(q * 0.8, 0.015, 0.4); }
  return r * r * (3 - 2 * r);
}

// ---------- throw away triangles nobody will notice ----------
export function thin(m, error, target = 0, care = 6) {
  const n = m.P.length / 3, A = new Float32Array(n * 8);
  for (let i = 0; i < n; i++) { A.set([m.N[i * 3], m.N[i * 3 + 1], m.N[i * 3 + 2], m.C[i * 3], m.C[i * 3 + 1], m.C[i * 3 + 2], m.ao[i], m.sun[i]], i * 8); }
  const w = error * care;
  const [I] = MeshoptSimplifier.simplifyWithAttributes(m.I, m.P, 3, A, 8, [w * .35, w * .35, w * .35, w, w, w, w * 0.8, w * 0.6], null, target * 3, error, ['ErrorAbsolute']);
  const map = new Map(), out = { P: [], N: [], C: [], ao: [], sun: [], I: [] };
  for (const v of I) {
    if (!map.has(v)) { map.set(v, out.ao.length); for (const k of ['P', 'N', 'C']) out[k].push(m[k][v * 3], m[k][v * 3 + 1], m[k][v * 3 + 2]); out.ao.push(m.ao[v]); out.sun.push(m.sun[v]); }
    out.I.push(map.get(v));
  }
  return out;
}
