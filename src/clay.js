// Loads the baked models and gives everything its clay look.
import * as THREE from 'three';
import { LIGHT } from './baked.js';
import { HILLS, hillAt } from './hills.js';

const lin = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return new THREE.Vector3(c[0] * c[0], c[1] * c[1], c[2] * c[2]); };
export { lin };
export const SUN_DIR = new THREE.Vector3(Math.sin(1.08), 0.1, -Math.cos(1.08)).normalize(); // the sky glows from here: off to the right, the side the light and shadows come from
export const FOG = '#f2b067';

// Each place has its own sky and light. The desert: late afternoon, blue blended down into orange. The garden: a bright morning, blue blended down into pink
const V3 = (...a) => new THREE.Vector3(...a);
export const PLACES = [
  { sky: [V3(0.957, 0.694, 0.396), V3(0.892, 0.700, 0.462), V3(0.725, 0.690, 0.625), V3(0.440, 0.655, 0.735), V3(0.285, 0.615, 0.755), V3(1.0, 0.885, 0.63)], light: { uSunC: V3(1.12, 0.9, 0.66), uSkyC: V3(0.40, 0.42, 0.56), uGndC: V3(0.46, 0.24, 0.16), uRimC: V3(1.0, 0.55, 0.22), uFogC: lin(FOG) }, dust: [0.80, 0.29, 0.12] },
  { sky: [V3(0.985, 0.800, 0.765), V3(0.955, 0.795, 0.800), V3(0.825, 0.790, 0.860), V3(0.555, 0.745, 0.900), V3(0.360, 0.665, 0.880), V3(1.0, 0.945, 0.84)], light: { uSunC: V3(1.10, 0.97, 0.80), uSkyC: V3(0.44, 0.47, 0.60), uGndC: V3(0.30, 0.34, 0.17), uRimC: V3(0.95, 0.66, 0.46), uFogC: lin('#f3cbbd') }, dust: [0.50, 0.25, 0.12] },
  // the jungle: a moonlit evening, deep violet blended down into pink
  { sky: [V3(0.975, 0.620, 0.660), V3(0.830, 0.525, 0.730), V3(0.560, 0.415, 0.760), V3(0.340, 0.335, 0.690), V3(0.185, 0.215, 0.530), V3(0.900, 0.700, 0.860)], light: { uSunC: V3(1.00, 0.93, 0.98), uSkyC: V3(0.46, 0.46, 0.76), uGndC: V3(0.27, 0.27, 0.34), uRimC: V3(0.85, 0.66, 1.0), uFogC: lin('#c08fc4') }, mist: lin('#d3bfdb'), dust: [0.42, 0.21, 0.17] },
  // the sheep farm: a fresh, clear morning in the hills. snow: the sky on a snowy day
  { sky: [V3(0.975, 0.930, 0.815), V3(0.900, 0.915, 0.870), V3(0.745, 0.865, 0.920), V3(0.455, 0.725, 0.925), V3(0.255, 0.590, 0.880), V3(1.0, 0.965, 0.84)], light: { uSunC: V3(1.13, 1.02, 0.82), uSkyC: V3(0.43, 0.50, 0.62), uGndC: V3(0.31, 0.36, 0.18), uRimC: V3(0.95, 0.80, 0.54), uFogC: lin('#dfe5d6') }, dust: [0.56, 0.33, 0.16], dusk: [0.36, 0.26, 0.34],
    snow: [V3(0.930, 0.925, 0.945), V3(0.890, 0.905, 0.940), V3(0.825, 0.865, 0.930), V3(0.690, 0.775, 0.890), V3(0.560, 0.675, 0.840), V3(0.985, 0.960, 0.945)] },
];

export const shared = {
  uL: { value: new THREE.Vector3(...LIGHT) },
  uSunDir: { value: SUN_DIR.clone() },
  uSunC: { value: PLACES[0].light.uSunC.clone() }, uSkyC: { value: PLACES[0].light.uSkyC.clone() }, uGndC: { value: PLACES[0].light.uGndC.clone() }, uRimC: { value: PLACES[0].light.uRimC.clone() }, uFogC: { value: PLACES[0].light.uFogC.clone() },
  uTex: { value: null },
  uDent: { value: null }, // thumb dents, see makeDentTexture
  uBend: { value: 0 }, // how much the land curves away, see BEND
  uHeave: { value: new THREE.Vector4() }, // land that rises and falls: how high, how far along the wave, how fast it drops off to the sides, and a wind that bends whatever stands on it
  uHills: { value: new THREE.Vector2() }, // the farm's hills, see hills.js
  uSnow: { value: 0 }, // 1 on a snowy day at the farm: everything that faces the sky turns white
  uSoft: { value: null }, // the same, small and blurred: brush marks for the sky
  uTime: { value: 0 },
  uAloft: { value: 0 }, // 1 while they're flying a plane: see BEND
  uHigh: { value: 0 }, // from high up, how much higher the rain and the snow start
  uUnder: { value: 0 }, // how far the edge of the land has sunk below eye level, from high up, so the sky starts lower too
  uStorm: { value: 0 }, // 0 sunny ... 1 thunderstorm (see weather.js)
  uFlash: { value: 0 }, // lightning lighting up the sky
  uShade: { value: 1 }, // how strong shadows are
  uDusk: { value: V3(0.36, 0.15, 0.27) }, // and their colour
  uMoon: { value: 0 }, // a soft glow round the moon, painted on the sky behind it
  uWet: { value: 0 }, // wet clay shines
  uMist: { value: 0 }, // 1 on a foggy day: see MIST
  uSky: { value: PLACES[0].sky }, // the colours of the sky, from the horizon up, and last the glow round the sun: see PLACES
};

// a small repeating "lumpiness" picture, made once at start-up
export function makeLumpTexture() {
  const N = 256, d = new Uint8Array(N * N * 4), layers = [[8, 0.55], [21, 0.3], [47, 0.15]];
  const rnd = new Float32Array(4096); let s = 7; for (let i = 0; i < 4096; i++) { s = (s * 16807) % 2147483647; rnd[i] = s / 2147483647; }
  const at = (x, y, c) => rnd[(x * 57 + y * 911 + c * 1733 + ((x * y) % 13) * 71) & 4095];
  const acc = new Float32Array(N * N * 4);
  for (const [f, amp] of layers) for (let y = 0; y < N; y++) {
    const v = y / N * f, y0 = Math.floor(v), y1 = (y0 + 1) % f; let ty = v - y0; ty = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < N; x++) {
      const u = x / N * f, x0 = Math.floor(u), x1 = (x0 + 1) % f; let tx = u - x0; tx = tx * tx * (3 - 2 * tx);
      for (let c = 0; c < 4; c++) {
        const a = at(x0, y0, c + f), b = at(x1, y0, c + f), e = at(x0, y1, c + f), g = at(x1, y1, c + f), t = a + (b - a) * tx;
        acc[(y * N + x) * 4 + c] += amp * (t + (e + (g - e) * tx - t) * ty);
      }
    }
  }
  for (let i = 0; i < acc.length; i++) d[i] = Math.max(0, Math.min(255, acc[i] * 255));
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true;
  return t;
}

// Thumb dents and faint fingerprints, as a small repeating picture made once at start-up.
// red, green: which way the surface leans; blue: how high it is; alpha: slow changes in colour
const soft = (v) => (v < 0 ? 0 : v > 1 ? 1 : v * v * (3 - 2 * v));
export function makeDentTexture() {
  const N = 512, M = N - 1, h = new Float32Array(N * N), slow = new Float32Array(N * N), d = new Uint8Array(N * N * 4); let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const waves = (out, f, amp) => { const g = Float32Array.from({ length: f * f }, R); for (let y = 0; y < N; y++) { const v = y / N * f, y0 = v | 0, y1 = (y0 + 1) % f; let ty = v - y0; ty = ty * ty * (3 - 2 * ty); for (let x = 0; x < N; x++) { const u = x / N * f, x0 = u | 0, x1 = (x0 + 1) % f; let tx = u - x0; tx = tx * tx * (3 - 2 * tx); const a = g[y0 * f + x0], b = g[y0 * f + x1], c = g[y1 * f + x0], e = g[y1 * f + x1], t = a + (b - a) * tx; out[y * N + x] += amp * (t + (c + (e - c) * tx - t) * ty - 0.5); } } };
  waves(slow, 5, 0.75); waves(slow, 13, 0.45); waves(h, 7, 9); waves(h, 19, 2.2);
  const print = Array.from({ length: 6 }, () => R() * 9);
  for (let i = 0; i < 120; i++) { // each press squashes what was there before into a soft shallow dip. A few are long strokes, and now and then there's a faint fingerprint
    const a = R() * 6.283, c = Math.cos(a), q = Math.sin(a), stroke = i % 9 === 2, rx = stroke ? 48 + R() * 30 : 24 + R() * 30, ry = stroke ? 19 + R() * 9 : rx * (0.6 + R() * 0.3), cx = Math.floor(R() * N), cy = Math.floor(R() * N), deep = 2.3 + R() * 2.4, lean = (R() - 0.5) * 2.6, odd = R() * 9, inked = i % 11 === 3, r = Math.ceil(rx * 1.35), was = h[cy * N + cx];
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const u = (x * c + y * q) / rx, v = (y * c - x * q) / ry, wob = 1 + 0.10 * Math.sin(Math.atan2(v, u) * 2 + odd) + 0.06 * Math.sin(Math.atan2(v, u) * 3 + odd * 2), e = Math.sqrt(u * u + v * v) / wob; if (e > 1.34) continue; const o = ((cy + y) & M) * N + ((cx + x) & M), on = soft((1.12 - e) / 0.62) * 0.82, lip = Math.exp(-(e - 1.06) * (e - 1.06) * 26);
      h[o] += (was - deep * (1 - e * e * 0.8) + lean * u - h[o]) * on + 0.42 * lip;
      if (inked && e < 0.7) h[o] += 0.17 * soft((0.7 - e) / 0.4) * Math.sin(y * 1.15 + 5 * Math.exp(-x * x / 160) + Math.sin(x * 0.2 + print[i % 6]) * 1.4) * soft(0.5 + 0.7 * Math.sin(x * 0.31 + odd) + 0.6 * Math.sin(y * 0.23 + odd * 2));
    }
  }
  for (let i = 0; i < 16; i++) { // little nicks from a fingernail
    let x = R() * N, y = R() * N, a = R() * 6.283; const turnBy = (R() - 0.5) * 0.12, long = 7 + R() * 16;
    for (let t = 0; t < long; t++) { a += turnBy; x += Math.cos(a); y += Math.sin(a); const fade = Math.sin((t + 0.5) / long * Math.PI); for (let q = -4; q <= 4; q++) for (let p = -4; p <= 4; p++) { const dx = Math.round(x) + p - x, dy = Math.round(y) + q - y, d2 = dx * dx + dy * dy; h[((Math.round(y) + q) & M) * N + ((Math.round(x) + p) & M)] -= 0.16 * fade * Math.exp(-d2 / 2.6); } }
  }
  waves(h, 59, 0.40); waves(h, 101, 0.16); // and it's never perfectly smooth
  const tame = (v) => v / (1 + Math.abs(v) * 1.7); // no deep pits
  const put = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = y * N + x, gx = h[y * N + ((x + 1) & M)] - h[y * N + ((x - 1) & M)], gy = h[((y + 1) & M) * N + x] - h[((y - 1) & M) * N + x]; d[o * 4] = put(0.5 + tame(gx * 0.44)); d[o * 4 + 1] = put(0.5 + tame(gy * 0.44)); d[o * 4 + 2] = put(0.55 + h[o] * 0.045); d[o * 4 + 3] = put(0.5 + slow[o]); }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true;
  const n = N / 4, e = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let k = 0; k < 4; k++) { let v = 0; for (let q = -2; q < 6; q++) for (let p = -2; p < 6; p++) v += d[(((y * 4 + q) & M) * N + ((x * 4 + p) & M)) * 4 + k]; e[(y * n + x) * 4 + k] = Math.round(v / 64); }
  const sky = new THREE.DataTexture(e, n, n, THREE.RGBAFormat); sky.wrapS = sky.wrapT = THREE.RepeatWrapping; sky.magFilter = sky.minFilter = THREE.LinearFilter; sky.needsUpdate = true; shared.uSoft.value = sky; return t;
}

// A clay set is small. The tabletop curves away, so the far land dips out of sight behind a close horizon, and trees, the river
// and the dinosaur rise up from behind it in full colour as you drive. (Computer games hide the far edge in fog, and it shows.)
export const FLAT = 25, CURVE = 0.00036; // level this far from the camera, then curving
export const brow = (h) => (shared.uAloft.value ? 2 * Math.sqrt(Math.max(1, h) * shared.uBend.value) : 0); // how steeply down you look to see the edge of the land
export const dip = (x, z, cam) => shared.uBend.value * Math.max(0, Math.hypot(x - cam.x, z - cam.z) - FLAT) ** 2;
// Fog, on the rare foggy day: clear around the ute, then thicker and thicker, and nothing at all to see past 44 metres, so things loom up out of it
export const MURK = 44, MIST = `uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${MURK}.0, d)); }`;
// In the jungle the land is a crocodile's back: it falls away on both sides, and rises and falls in long gentle hills as it breathes.
// Everything that stands on it is lifted by the same sum here, so nothing else in the game needs to know, apart from the camera, which asks heave()
export const WAVE = 6 * 2 * Math.PI / 480; // six hills to a lap, so they join up
export const heave = (z) => { const h = shared.uHeave.value; return h.x * (0.5 - 0.5 * Math.cos(z * WAVE + h.y)); };
export const rise = (x, z, cam) => heave(z) + (shared.uHills.value.x ? hillAt(x, z) : 0) - shared.uHeave.value.z * Math.min(50, Math.max(0, Math.abs(x - cam.x) - 14)) ** 2, lift = (x, z, cam) => rise(x, z, cam) - dip(x, z, cam); // how far up or down something is moved, for anything not drawn by the shaders here
// Wind only ever leans things along the road, all by the same rule, so nothing is squashed or stretched. hang: vines, which are tied up at the top and swing from there, their ends the most
// The farm's land has its hills sculpted in already (BAKED), so only the things that move about on it are lifted here. STIFF: too heavy for the wind to bend
// uAloft: up in a plane, the hills don't lift them (only things made with `rider` ever have this: whoever is aboard, and the coins)
export const BEND = `uniform float uBend, uAloft; uniform vec4 uHeave; ${HILLS}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${FLAT}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
  #ifndef STIFF
    float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0);
    if (uHills.x > 0.5) { if (uHeave.w != 0.0) {
      #ifdef HIGH
        float y = high * 16.0; /* worked out beforehand: summing the hills again for every dot of every flower was most of the farm's work */
      #elif defined(BAKED)
        float y = w.y - hill(w.xz);
      #else
        float y = w.y;
      #endif
      up = clamp(y - 0.25, 0.0, 9.0); up += min(up, 1.1) * 1.3; } } /* flowers nod as well */
    w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03;
  #endif
  #ifndef BAKED
    if (uHills.x > 0.5 && uAloft < 0.5) w.y += hill(w.xz);
  #endif
  w.y += (1.0 - uAloft) * uHeave.x * (0.5 - 0.5 * cos(w.z * ${WAVE.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - (1.0 - uAloft) * uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`;

const VERT = /* glsl */`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${MIST}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef AFAR
varying vec3 vR;
#endif
#ifdef COAT
attribute vec2 coat; varying vec2 vW;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${BEND}
void main() {
  mat4 m = modelMatrix; vec3 pos = position, nor = nrm.xyz;
  #ifdef NECK // wrap a straight 8 metre tube around a curve
    float t = clamp(position.y / 8.0, 0.0, 1.0), k = 1.0 - t;
    vec3 mid = uP[0] * (k * k * k) + uP[1] * (3.0 * k * k * t) + uP[2] * (3.0 * k * t * t) + uP[3] * (t * t * t);
    vec3 along = normalize((uP[1] - uP[0]) * (k * k) + (uP[2] - uP[1]) * (2.0 * k * t) + (uP[3] - uP[2]) * (t * t));
    vec3 side = normalize(vec3(1.0, 0.0, 0.0) - along * along.x), back = cross(side, along);
    pos = mid + side * position.x + back * position.z + along * (position.y - t * 8.0);
    nor = side * nrm.x + along * nrm.y + back * nrm.z;
  #endif
  #ifdef USE_INSTANCING
    m = m * instanceMatrix;
  #endif
  vec4 w = m * vec4(pos, 1.0);
  #ifdef FOAM
    w.x += 0.5 * sin(uTime * 0.45 + w.z * 0.7); w.y += 0.03 * sin(uTime * 1.3 + w.x * 0.5);
  #endif
  vN = normalize(mat3(m) * nor);
  vC = col.rgb * col.rgb * uTint;
  #ifndef UP
    w.xyz = bend(w.xyz, nrm.w < 0.0 ? 1.0 : 0.0);
  #endif
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = max(uHaze + 0.22 * uStorm, uMist);
  #else
    float fog = smoothstep(60.0, 260.0, length(vV)) * (0.10 + 0.34 * uStorm); fog = max(fog, murk(length(vV))); // hardly any haze: clay keeps its colour however far away it is
  #endif
  vS = vec3(col.a, abs(nrm.w), fog); /* less than nothing marks a vine */
  #ifdef GROUND
    vUv = w.xz * 0.05; // (bending leaves x and z alone)
  #else
    vUv = vec2(position.x - position.z * 0.3, position.y - position.z * 0.9) * uFreq; // laid on from above and behind, where it is seen from, so dents stay round
    #ifdef BACKDROP
      vUv += modelMatrix[0].xz * 3.7; // different dents in every slice
    #endif
  #endif
  #ifdef ROUND
    vO = position; vM = nrm.xyz;
  #endif
  #ifdef AFAR
    float turn = atan(position.x, abs(position.z) + 1e-3), out1 = length(position.xz); vUv = vec2(turn * out1, position.y + out1 * 0.45) * uFreq; vR = mat3(modelMatrix) * vec3(cos(turn), 0.0, position.z < 0.0 ? sin(turn) : -sin(turn));
  #endif
  #ifdef COAT
    vW = coat;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = /* glsl */`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef AFAR
varying vec3 vR;
#endif
#ifdef COAT // a ride with a coat that can be painted, see coat.js
uniform vec3 uCoat, uClimb, uWrap; uniform float uBare, uTrim; uniform vec4 uShape, uAt, uRows; varying vec2 vW;
#endif
#ifdef PAINT // patterns pressed into the ute's panels: 1 rainbow, 2 flames, 3 spots, 4 gold
uniform float uKind;
vec3 seam; // the soft groove where two colours of clay meet, and which way it leans
float lick(float v, float h, float n, float seed) { // how far a row of flames reaches, at height v
  float a = v * n + seed + 0.10 * sin(h * 5.0 + seed), i = floor(a), f = abs(fract(a) - 0.5) * 2.0, l = 0.62 + 0.38 * sin(i * 2.4 + seed * 1.7);
  return l * pow(1.0 - f, 1.5);
}
vec3 pattern(vec3 plain) {
  vec3 n = abs(normalize(vM)); vec3 p = vO; seam = vec3(1.0, 0.0, 0.0);
  #ifdef COAT
    p = vO * uAt.w + uAt.xyz;
  #endif
  if (uKind < 0.5 || uKind > 3.5) return plain;
  if (uKind < 1.5) {
    float u = (n.z > 0.75 ? 2.3 - 1.05 * length(vec2(p.x * 0.72, p.y - 0.2)) : 2.52 - p.y + abs(p.x) * 0.9 - 0.9) + 0.022 * sin(p.z * 3.1) + 0.015 * sin(p.x * 5.0 + p.z * 1.3);
    float a = u * 4.1, i = floor(a), f = fract(a), w = max(fwidth(a), 0.001); i = mod(i, 6.0);
    vec3 c0 = i < 0.5 ? vec3(0.80, 0.045, 0.03) : i < 1.5 ? vec3(0.92, 0.27, 0.02) : i < 2.5 ? vec3(0.95, 0.58, 0.03) : i < 3.5 ? vec3(0.12, 0.42, 0.07) : i < 4.5 ? vec3(0.05, 0.25, 0.72) : vec3(0.29, 0.12, 0.62);
    float e = min(f, 1.0 - f); seam = vec3(mix(0.62, 1.0, smoothstep(0.0, 0.10 + w, e)), (f < 0.5 ? 1.0 : -1.0) * (1.0 - smoothstep(0.0, 0.16, e)), 0.0); return c0;
  }
  if (uKind < 2.5) {
    float side = step(0.6, n.z), top = step(0.72, n.y); float v = mix(mix(p.y, p.x, top), p.x, side);
    float from = p.z < 0.08 ? -2.8 : 0.08, len = p.z < 0.08 ? 2.75 : 2.5; float h = mix((p.z - from) / len, (p.y - 0.95) / (p.z < 0.08 ? 1.35 : 0.62), side);
    #ifdef COAT
      h = mix((p.z - uShape.x) / uShape.y, (p.y - uShape.z) / uShape.w, side);
      if (uRows.z > 0.0) { v = p.y - abs(p.x); h = p.z < uRows.x ? (p.z - uShape.x) / uRows.z : p.z < uRows.y ? (p.z - uRows.x) / uRows.z : (p.z - uRows.y) / uRows.w; } // a few rows of them, one behind the other, over the top and down the sides without a break
      if (uClimb.y > 0.0) { h = (p.y - uClimb.x) / uClimb.y; v = uWrap.z > 0.0 ? (atan(vO.x, uWrap.x + uWrap.y * vO.y - vO.z) * 0.159155 * uClimb.z - 0.3) / 3.6 : (p.z - abs(p.x) * 0.6) * uClimb.z; } // up from the ground instead, and all the way round, for something with legs
    #endif
    float k1 = 0.30 + 0.62 * lick(v, h * 3.0, 3.6, 0.3) - h, k2 = 0.16 + 0.60 * lick(v, h * 3.0, 3.6, 0.3) - h * 1.12, k3 = 0.02 + 0.55 * lick(v, h * 3.0, 3.6, 0.3) - h * 1.25;
    float w1 = fwidth(k1), w2 = fwidth(k2), w3 = fwidth(k3); vec3 c = mix(plain, vec3(0.83, 0.09, 0.02), smoothstep(-w1, w1, k1)); c = mix(c, vec3(0.97, 0.36, 0.02), smoothstep(-w2, w2, k2)); c = mix(c, vec3(1.0, 0.72, 0.09), smoothstep(-w3, w3, k3));
    seam = vec3(mix(0.7, 1.0, smoothstep(0.0, 0.035 + w1, abs(k1))), 0.0, 0.0); return c;
  }
  vec3 q = vec3(p.x * 0.8 + p.z * 0.6, p.y * 0.94 + p.x * 0.34, p.z * 0.8 - p.x * 0.6) * 2.55, cell = floor(q), r = fract(sin(vec3(dot(cell, vec3(12.7, 31.1, 7.4)), dot(cell, vec3(26.9, 18.3, 24.6)), dot(cell, vec3(11.3, 27.2, 12.4)))) * 437.5453);
  float d = length(fract(q) - 0.5 - (r - 0.5) * 0.22) - 0.30 - 0.09 * r.x, w = max(fwidth(d), 0.001); seam = vec3(mix(0.72, 1.0, smoothstep(0.0, 0.05 + w, abs(d))), 0.0, 0.0);
  return mix(plain, vec3(0.075, 0.27, 0.045), smoothstep(w, -w, d));
}
#endif
#ifdef MELT
uniform vec3 uMelt; // how far from the camera the change begins and ends, and 1 for the copy that's going, 0 for the one that's coming
#endif
void main() {
  #ifdef MELT
  float melt = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))); // one shape melts into another: this one shows in some dots, the other in the rest
  if ((melt < (abs(vV.z) - uMelt.x) / (uMelt.y - uMelt.x)) == (uMelt.z > 0.5)) discard;
  #endif
  vec3 base = clamp(vC, 0.0, 1.2), lit = clamp(vS, 0.0, 1.0); // (and centroid, above) at the edge of a triangle the chip would otherwise guess past its end, which made white specks
  #ifdef PAINT
    #ifdef COAT
      if (uBare < 0.5) { vec3 fresh = pattern(uCoat) * seam.x * (vW.y * 2.0); base = mix(base, clamp(fresh, 0.0, 1.2), uTrim < 0.5 ? vW.x : uKind > 1.5 && uKind < 2.5 ? smoothstep(0.0, 0.4, vW.x) : smoothstep(0.5, 1.0, vW.x)); }
    #else
    base = pattern(base) * seam.x;
    #endif
  #endif
  #ifdef GROUND
    vec4 t1 = texture2D(uDent, vUv), t2 = texture2D(uDent, vUv * 3.0);
    vec2 g = (0.5 - t1.xy) * 1.2 + (0.5 - t2.xy) * 1.1; vec3 b = vec3(g.x, 0.0, g.y) * 2.0;
    base *= (0.84 + 0.32 * t1.a) * (0.87 + 0.26 * t2.z);
    #ifdef TRACKS // chunky tyre marks along the wheel ruts, which fade out before they get thinner than a dot
      vec2 p = vUv * 20.0; float rut = clamp((1.0 - lit.y) * 5.0, 0.0, 1.0), h = p.y * 9.0 + abs(fract(p.x * 1.6 + 0.8 * t1.a) - 0.5) * 4.5 + 1.5 * t1.a, fine = rut * (1.0 - smoothstep(0.8, 2.2, fwidth(h))), bar = smoothstep(-0.25, 0.45, sin(h));
      base *= 1.0 - (0.10 * rut + 0.15 * bar * fine); b.z += cos(h) * fine * 0.55; lit.y = 1.0;
    #endif
    #ifdef WATER // two blues of clay, smeared together along the river
      vec2 p = vUv * 20.0;
      #ifdef ALONG
        p = p.yx * vec2(12.5 / 13.0, 1.0); // (so that it meets itself again after one time round the loop)
      #endif
      vec4 s1 = texture2D(uDent, vec2(p.x * 0.013 + uTime * 0.004, p.y * 0.075)); float swirl = smoothstep(0.30, 0.72, s1.a + (t2.a - 0.5) * 0.35);
      base = mix(vec3(0.020, 0.165, 0.43), vec3(0.075, 0.37, 0.66), swirl) * (0.80 + 0.40 * s1.z); vec3 rip = vec3(0.5 - s1.x, 0.0, 0.5 - s1.y) * vec3(2.0, 0.0, 5.0);
      #ifdef ALONG // this one runs along the road, not across it
        rip = rip.zyx;
      #endif
      b += rip;
    #endif
  #else
    #ifdef ROUND // dents pressed in from the side, the top and the front, for things that turn and are seen from all around
      vec3 q = vM * vM; q *= q; q /= q.x + q.y + q.z + 1e-5; vec3 o = vO * uFreq;
      vec4 tx = texture2D(uDent, o.zy), ty = texture2D(uDent, o.xz + 0.37), tz = texture2D(uDent, o.xy + 0.71), t = tx * q.x + ty * q.y + tz * q.z;
      vec3 b = mat3(modelMatrix) * (vec3(0.0, 0.5 - tx.y, 0.5 - tx.x) * q.x + vec3(0.5 - ty.x, 0.0, 0.5 - ty.y) * q.y + vec3(0.5 - tz.x, 0.5 - tz.y, 0.0) * q.z) * 2.0;
    #else
      vec4 t = texture2D(uDent, vUv); vec2 g = 1.0 - 2.0 * t.xy;
      #ifdef AFAR
        vec3 b = vR * g.x + vec3(0.0, g.y, 0.0);
      #else
        vec3 b = vec3(g.x, g.y, -0.3 * g.x - 0.9 * g.y);
        #ifdef BACKDROP
          b = mat3(modelMatrix) * b;
        #endif
      #endif
    #endif
    base *= (0.88 + 0.24 * t.z) * (0.93 + 0.14 * t.a);
    #ifdef FOAM
      base = mix(base, vec3(0.045, 0.265, 0.55), smoothstep(40.0, 105.0, length(vV)));
    #endif
  #endif
  vec3 N = normalize(vN + b * uLump);
  #ifdef SNOWY // a thick white blanket on whatever faces the sky
  if (uSnow > 0.0) {
    #ifdef GROUND
      float bare = smoothstep(-0.01, 0.05, base.r - base.g), lie = uSnow * smoothstep(0.02, 0.30, t2.z + 0.55 * t1.a - 0.42 * bare - 0.25); /* thinner on the road, where it's been driven on */
      #ifdef TRACKS
        lie *= 1.0 - 0.80 * rut;
      #endif
    #else
      float lie = uSnow * smoothstep(0.30, 0.56, normalize(vN).y + (t.z - 0.55) * 0.55);
    #endif
    base = mix(base, vec3(0.80, 0.86, 0.95) * (0.86 + 0.24 * (
    #ifdef GROUND
      t2.z
    #else
      t.z
    #endif
    )), lie);
  }
  #endif
  vec3 V = normalize(vV);
  vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0) * lit.y; // light sinks a little way into clay, so its shady edge glows warm
  vec3 c = base * (uSunC * sun + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) * lit.x + uGlow);
  float f = 1.0 - max(dot(N, V), 0.0);
  #ifndef GROUND
    c += uRimC * (f * f * f * 0.34 * lit.x * clamp(dot(N, uSunDir) + 0.35, 0.0, 1.0));
    float h = max(dot(N, normalize(uL + V)), 0.0); h *= h; h *= h; h *= h; h *= h;
    c += uSunC * (h * 0.10 * lit.y);
    #ifdef PAINT // gold shines
      #ifdef COAT
      if (uKind > 3.5 && vW.x > 0.5) {
      #else
      if (uKind > 3.5) {
      #endif
 float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`;

const GROUNDED = { value: 0 };
export function clay({ tint = [1, 1, 1], lump = 0.5, freq = 0.62, glow = 0, ground = false, water = false, neck = null, paint = false, coat = false, round = paint, afar = false, backdrop = false, up = false, haze = 0.3, tracks = false, foam = false, melt = false, baked = false, stiff = false, snowy = false, high = false, rider = false, along = false } = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, defines: {},
    uniforms: { ...shared, uAloft: rider ? shared.uAloft : GROUNDED, uTint: { value: new THREE.Vector3(...tint) }, uLump: { value: lump }, uFreq: { value: freq }, uGlow: { value: glow }, uHaze: { value: haze } },
  });
  if (ground || water) m.defines.GROUND = 1;
  if (water) m.defines.WATER = 1; if (along) m.defines.ALONG = 1;
  if (neck) { m.defines.NECK = 1; m.uniforms.uP = { value: neck }; }
  if (paint || coat) { m.defines.PAINT = 1; m.uniforms.uKind = { value: 0 }; } if (coat) m.defines.COAT = 1;
  if (round) m.defines.ROUND = 1;
  if (afar) m.defines.AFAR = 1; // a ring of things a long way off, all round you: dents pressed in once, from where you are, instead of three times
  if (backdrop) m.defines.BACKDROP = 1;
  if (up) m.defines.UP = 1; // hangs in the sky, so it doesn't sink with the land
  if (tracks) m.defines.TRACKS = 1;
  if (foam) m.defines.FOAM = 1;
  if (baked) m.defines.BAKED = 1; if (stiff) m.defines.STIFF = 1; if (snowy) m.defines.SNOWY = 1; if (high) m.defines.HIGH = 1; // for the farm, see BEND
  if (melt) { m.defines.MELT = 1; m.uniforms.uMelt = { value: new THREE.Vector3(...melt) }; }
  return m;
}

// soft dark patches laid on the ground, fading out before the land dips out of sight. They count as solid, so they can be painted straight after the ground and before
// whatever stands on them (see the note about painting order in world.js)
export function shadowMaterial(map, strength = 0.62, baked = false) {
  return new THREE.ShaderMaterial({ defines: baked ? { BAKED: 1, STIFF: 1 } : {},
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthWrite: false, // darkens the clay underneath, so its dents still show. The picture itself must stay solid, or the page shows through
    polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    uniforms: { map: { value: map }, k: { value: strength }, uShade: shared.uShade, uDusk: shared.uDusk, uBend: shared.uBend, uHeave: shared.uHeave, uHills: shared.uHills, uMist: shared.uMist },
    vertexShader: /* glsl */`varying vec3 vT; ${BEND} ${MIST}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }`,
  });
}

// The sky is a painted backdrop, as in most clay films: blue blended down into orange by hand, with faint soft brush marks. The sun and clouds are clay
export function skyMesh() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.72), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uSoft: shared.uSoft, uSunDir: shared.uSunDir, uFogC: shared.uFogC, uStorm: shared.uStorm, uFlash: shared.uFlash, uMist: shared.uMist, uSky: shared.uSky, uMoon: shared.uMoon, uUnder: shared.uUnder },
    vertexShader: /* glsl */`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist, uMoon, uUnder; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; if (d.y + uUnder < -0.09) { gl_FragColor = vec4(mix(uSky[0], sqrt(uFogC), max(uStorm * 0.94, uMist)), 1.0); return; } // behind the land: no need for brush marks nobody will see
        vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + uUnder + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(uSky[0], uSky[1], smoothstep(0.0, 0.07, y));
        c = mix(c, uSky[2], smoothstep(0.05, 0.14, y));
        c = mix(c, uSky[3], smoothstep(0.115, 0.215, y));
        c = mix(c, uSky[4], smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, uSky[5], s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        float w = 2.0 - 2.0 * dot(normalize(vD), uSunDir); c = mix(c, vec3(1.0, 0.88, 0.84), uMoon * (0.46 * exp(-w / 0.014) + 0.40 * exp(-w / 0.050)) * (0.90 + 0.25 * t.z)); // moonlight
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c = mix(c, sqrt(uFogC) * (1.0 + smoothstep(0.03, 0.30, y) * (0.09 * s - 0.09 + (t.a - 0.5) * 0.20)), uMist); float still = 1.0 - uMist * (1.0 - smoothstep(0.10, 0.35, y)); // no brush marks low down in fog, where the land melts into it
        c *= 1.0 + (dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05) * still;
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = -10; return m; // always painted first, see world.js
}

// ---------- models.bin -> geometry ----------
export function unpack(buf) {
  const len = new Uint32Array(buf, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))), o = 4 + len, out = {};
  for (const k in head) {
    if (k === '_spots') continue; const h = head[k], q = new Int16Array(buf, o + h.p, h.n * 4), pos = new Float32Array(h.n * 3), s = h.s / 32767;
    for (let i = 0; i < h.n; i++) { pos[i * 3] = q[i * 4] * s; pos[i * 3 + 1] = q[i * 4 + 1] * s; pos[i * 3 + 2] = q[i * 4 + 2] * s; }
    out[k] = { n: h.n, pos, nrm: new Int8Array(buf, o + h.r, h.n * 4), col: new Uint8Array(buf, o + h.c, h.n * 4), idx: new Uint16Array(buf, o + h.i, h.t) };
  }
  return out;
}
export function geometry(m) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3));
  g.setAttribute('nrm', new THREE.BufferAttribute(m.nrm, 4, true));
  g.setAttribute('col', new THREE.BufferAttribute(m.col, 4, true));
  if (m.high) g.setAttribute('high', new THREE.BufferAttribute(m.high, 1, true)); g.setIndex(new THREE.BufferAttribute(m.idx, 1));
  g.computeBoundingSphere();
  return g;
}
// glue many placed copies into one object so the TV draws them in one go
export function glue(items) { // [{m, x,y,z, s, r, tint, foot}] foot: how high the ground is there, if the wind needs to know how far above it each bit is
  let n = 0, t = 0; for (const i of items) { n += i.m.n; t += i.m.idx.length; }
  const out = { n, pos: new Float32Array(n * 3), nrm: new Int8Array(n * 4), col: new Uint8Array(n * 4), idx: n > 65535 ? new Uint32Array(t) : new Uint16Array(t) }; if (items.some((i) => i.foot !== undefined)) out.high = new Uint16Array(n);
  let v = 0, w = 0;
  for (const { m, x = 0, y = 0, z = 0, s = 1, r = 0, tint = 1, foot = 0 } of items) {
    const c = Math.cos(r) * s, d = Math.sin(r) * s, c1 = Math.cos(r), d1 = Math.sin(r);
    for (let i = 0; i < m.n; i++) {
      const j = v + i, px = m.pos[i * 3], pz = m.pos[i * 3 + 2], nx = m.nrm[i * 4], nz = m.nrm[i * 4 + 2];
      out.pos[j * 3] = px * c + pz * d + x; out.pos[j * 3 + 1] = m.pos[i * 3 + 1] * s + y; out.pos[j * 3 + 2] = pz * c - px * d + z; if (out.high) out.high[j] = Math.max(0, Math.min(1, (out.pos[j * 3 + 1] - foot) / 16)) * 65535;
      out.nrm[j * 4] = nx * c1 + nz * d1; out.nrm[j * 4 + 1] = m.nrm[i * 4 + 1]; out.nrm[j * 4 + 2] = nz * c1 - nx * d1; out.nrm[j * 4 + 3] = m.nrm[i * 4 + 3];
      for (let k = 0; k < 3; k++) out.col[j * 4 + k] = Math.min(255, m.col[i * 4 + k] * tint); out.col[j * 4 + 3] = m.col[i * 4 + 3];
    }
    for (let i = 0; i < m.idx.length; i++) out.idx[w + i] = m.idx[i] + v;
    v += m.n; w += m.idx.length;
  }
  return out;
}

// ---------- drawing only what can be seen ----------
// Things along the road are glued together in the order you come to them, and marks remembers where each one starts and how far along the road it reaches. So any stretch of them can be drawn by itself, without the ones behind the camera
export function row(items) { // key: where along the road it stands, if that isn't its z
  const l = items.slice().sort((a, b) => (b.key ?? b.z ?? 0) - (a.key ?? a.z ?? 0)), all = glue(l), n = l.length, marks = { z0: new Float32Array(n), z1: new Float32Array(n), x0: new Float32Array(n), x1: new Float32Array(n), at: new Uint32Array(n + 1) }; let v = 0, w = 0;
  l.forEach(({ m }, i) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let j = v; j < v + m.n; j++) { const x = all.pos[j * 3], z = all.pos[j * 3 + 2]; if (z < a) a = z; if (z > b) b = z; if (x < c) c = x; if (x > d) d = x; } marks.x0[i] = c; marks.x1[i] = d; marks.z0[i] = a; marks.z1[i] = b; v += m.n; marks.at[i + 1] = w += m.idx.length; }); const g = geometry(all); g.marks = marks; return g;
}
export function rows(m, step = 3) { // the same for one big thing, like the ground: its triangles are sorted into strips across the road
  const T = m.idx.length / 3, key = new Int16Array(T), far = new Float32Array(T); let lo = 1e9, hi = -1e9; for (let t = 0; t < T; t++) { const [a, b, c] = [0, 1, 2].map((i) => m.pos[m.idx[t * 3 + i] * 3 + 2]); far[t] = Math.min(a, b, c); key[t] = Math.floor(-Math.max(a, b, c) / step); lo = Math.min(lo, key[t]); hi = Math.max(hi, key[t]); }
  const n = hi - lo + 1, marks = { z0: new Float32Array(n).fill(1e9), z1: new Float32Array(n), at: new Uint32Array(n + 1) }, idx = new m.idx.constructor(m.idx.length); for (let t = 0; t < T; t++) marks.at[key[t] - lo + 1] += 3; for (let i = 0; i < n; i++) marks.at[i + 1] += marks.at[i];
  const next = marks.at.slice(); for (let t = 0; t < T; t++) { const k = key[t] - lo; idx.set(m.idx.subarray(t * 3, t * 3 + 3), next[k]); next[k] += 3; marks.z0[k] = Math.min(marks.z0[k], far[t]); } for (let i = 0; i < n; i++) marks.z1[i] = -(i + lo) * step;
  const g = geometry({ ...m, idx }); g.marks = marks; return g;
}
const span = [0, 0], reach = ({ z0, z1 }, a, b, s = 0, e = z0.length) => { while (s < e && (z0[s] > b || z1[s] < a)) s++; while (e > s && (z0[e - 1] > b || z1[e - 1] < a)) e--; span[0] = s; span[1] = e; return e > s; }; // which of them reach into the stretch from a to b
const wide = ({ x0, x1, z0, z1 }, i, at, sides) => { for (const [nx, nz, d] of sides) if (nx * (nx > 0 ? x1[i] : x0[i]) + nz * ((nz > 0 ? z1[i] : z0[i]) + at) + d < -2.5) return false; return true; }, narrow = (k, at, { sides }) => { let [s, e] = span; while (s < e && !wide(k, s, at, sides)) s++; while (e > s && !wide(k, e - 1, at, sides)) e--; span[0] = s; span[1] = e; return e > s; }; // and leave out the ones at either end that are off the side of the screen
const corner = new THREE.Vector3(), front = new THREE.Vector3();
export function sight(cam, far, out) { // how far along the road the camera can see, both ways
  const z = cam.position.z; let lo = z, hi = z; cam.updateMatrixWorld(); cam.getWorldDirection(front); for (const x of [-1, 1]) for (const y of [-1, 1]) { corner.set(x, y, 0.5).unproject(cam).sub(cam.position); const e = z + corner.z * far / corner.dot(front); lo = Math.min(lo, e); hi = Math.max(hi, e); } out.lo = lo - 3; out.hi = hi + 3; out.z = z; const { x, y } = cam.position; for (const s of [0, 1]) { let nx = 0, nz = 0, d = -1e9; /* the plane down each side of the picture, tipped upright so it clears both the top and the bottom of it */ for (const v of [-1, 1]) { corner.set(s ? 1 : -1, v, 0.5).unproject(cam).sub(cam.position); const l = Math.hypot(corner.x, corner.z), a = (s ? corner.z : -corner.z) / l, b = (s ? -corner.x : corner.x) / l, e = a * front.x + b * front.z; if (e > d) { d = e; nx = a; nz = b; } } const p = out.sides[s]; p[0] = nx; p[1] = nz; p[2] = -(nx * x + nz * z); } return out;
}
export function trim(m, at, { lo, hi }) { if (reach(m.geometry.marks, lo - at, hi - at)) { const { at: w } = m.geometry.marks; m.geometry.setDrawRange(w[span[0]], w[span[1]] - w[span[0]]); m.visible = true; } else m.visible = false; }
// from, to: how far from the camera this copy is drawn. in: where it takes over from a finer one, out: where a rougher one takes over ([begins, ends], or null)
export function window1(m, at, see, ahead, from, to, coming, going) {
  const g = m.geometry, k = g.marks, z = see.z - at, a = Math.max(see.lo - at, from && !ahead ? z + from : z - to), b = Math.min(see.hi - at, from && ahead ? z - from : z + to); if (!reach(k, a, b) || !narrow(k, at, see)) { m.visible = false; return; }
  const [s, e] = span; let c0 = e, c1 = e, d0 = e, d1 = e; if (coming && reach(k, ahead ? z - coming[1] : -1e9, ahead ? 1e9 : z + coming[1], s, e)) [c0, c1] = span; if (going && (ahead ? reach(k, -1e9, z - going[0], s, e) : reach(k, z + going[0], 1e9, s, e))) [d0, d1] = span;
  const pool = m.pool ||= Array.from({ length: 5 }, () => ({ start: 0, count: 0, materialIndex: 0 })), list = g.groups; let n = 0, p = s; list.length = 0;
  while (p < e && n < 5) { const inC = p >= c0 && p < c1, inD = !inC && p >= d0 && p < d1, kind = inC ? 1 : inD ? (m.material.length > 2 ? 2 : 1) : 0; let q = e; for (const v of [c0, c1, d0, d1]) if (v > p && v < q) q = v; const o = pool[n]; if (n && pool[n - 1].materialIndex === kind) pool[n - 1].count += k.at[q] - k.at[p]; else { o.start = k.at[p]; o.count = k.at[q] - k.at[p]; o.materialIndex = kind; list.push(o); n++; } p = q; }
  m.visible = true;
}
