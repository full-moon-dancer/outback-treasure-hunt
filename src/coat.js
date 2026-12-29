// A fresh coat of clay for whatever they drive. Each ride has some clay of its own that the paint pots change (its `coat`, in cars.js): the first colour named is the
// main one, and any others stay as much lighter or darker than it as they always were. Everything else, like its lights, seats and spots, is left alone.
import * as THREE from 'three';
import { clay } from './clay.js';
import { CLAY } from './baked.js';
import { PAINTS, rgb } from './people.js';

export const OWN = 'own'; // the colours it was made in
const linear = (c) => c.map((v) => (v / 255) ** 2), light = (c) => { const [r, g, b] = linear(c); return 0.3 * r + 0.55 * g + 0.15 * b; };

// marks which dots of a model are the painted clay, and how light or dark they are beside the main colour. names: clay names, or colours as [r, g, b]. trim: clay that only joins in when there are flames
export function coated(g, names, trim) {
  const own = names.map((n) => (typeof n === 'string' ? rgb(CLAY[n]) : n)), main = light(own[0]), col = g.attributes.col.array, n = col.length / 4, coat = new Uint8Array(n * 2), known = new Map(own.map((c) => [c.join(), [255, shade(light(c) / main)]])); if (trim) known.set(rgb(CLAY[trim]).join(), [118, 128]);
  for (let i = 0; i < n; i++) { const c = [col[i * 4], col[i * 4 + 1], col[i * 4 + 2]], id = c.join(); let k = known.get(id); if (!k) known.set(id, k = between(c, own) ? [255, shade(light(c) / main)] : [0, 128]); coat[i * 2] = k[0]; coat[i * 2 + 1] = k[1]; }
  const h = new THREE.BufferGeometry(); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setAttribute('coat', new THREE.BufferAttribute(coat, 2, true)); h.setIndex(g.index); h.boundingSphere = g.boundingSphere; return h;
}
const shade = (k) => Math.round(Math.max(0.35, Math.min(1.35, k)) / 2 * 255);
const between = (c, own) => own.some((a, i) => own.some((b, j) => { // two of them rolled together
  if (j <= i) return false; const d = b.map((v, k) => v - a[k]), t = Math.max(0, Math.min(1, d.reduce((s, v, k) => s + v * (c[k] - a[k]), 0) / d.reduce((s, v) => s + v * v, 0))); return a.every((v, k) => Math.abs(v + d[k] * t - c[k]) < 5); }));

// one ride's paint. shape: { front, back, low, high }: where flames start, and how far up they lick. mat() makes clay that can be painted; at: where that piece is fixed on, so patterns carry on from one piece to the next. The last list is for flames that go up instead of back: how high they start, how far up they go, how many there are, and (to go all the way round) where the middle of the piece is and how much it leans. rows: for a few rows of flames, where the second and the third start, how long they are, and how long the third is
export function makeCoat({ front = 2.8, back = 2.8, low = 0.6, high = 1.3, rows = [0, 0, 0, 0], trim } = {}) {
  const u = { uCoat: { value: new THREE.Vector3(1, 1, 1) }, uKind: { value: 0 }, uBare: { value: 1 }, uShape: { value: new THREE.Vector4(-front, (front + back) * 0.8, low, high) }, uRows: { value: new THREE.Vector4(...rows) }, uTrim: { value: trim ? 1 : 0 } };
  const coat = { id: OWN, mat(o, [x, y, z] = [0, 0, 0], size = 1, [from, up, many, ...wrap] = [0, 0, 0]) { const m = clay({ round: true, ...o, coat: true, rider: true }); Object.assign(m.uniforms, u, { uAt: { value: new THREE.Vector4(x, y, z, size) }, uClimb: { value: new THREE.Vector3(from, up, many) }, uWrap: { value: new THREE.Vector3(wrap[0] || 0, wrap[1] || 0, wrap.length) } }); return m; },
    set(id) { const p = PAINTS.find((q) => q.id === id); coat.id = p ? id : OWN; u.uBare.value = p ? 0 : 1; u.uKind.value = p ? p.kind || 0 : 0; if (p) u.uCoat.value.set(...linear(rgb(p.c))); } }; return coat;
}
