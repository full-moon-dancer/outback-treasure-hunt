// Loads the baked models and gives everything its clay look.
import * as THREE from 'three';
import { LIGHT } from './baked.js';

const lin = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return new THREE.Vector3(c[0] * c[0], c[1] * c[1], c[2] * c[2]); };
export { lin };
export const SUN_DIR = new THREE.Vector3(Math.sin(0.42), 0.17, -Math.cos(0.42)).normalize(); // where the big sun sits in the sky
export const FOG = '#f2b067';

export const shared = {
  uL: { value: new THREE.Vector3(...LIGHT) },
  uSunDir: { value: SUN_DIR },
  uSunC: { value: new THREE.Vector3(1.12, 0.9, 0.66) },
  uSkyC: { value: new THREE.Vector3(0.40, 0.42, 0.56) },
  uGndC: { value: new THREE.Vector3(0.46, 0.24, 0.16) },
  uRimC: { value: new THREE.Vector3(1.0, 0.55, 0.22) },
  uFogC: { value: lin(FOG) },
  uTex: { value: null },
  uTime: { value: 0 },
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

const VERT = /* glsl */`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq; uniform float uHaze;
varying vec3 vN; varying vec3 vC; varying vec3 vV; varying vec3 vS; varying vec2 vUv;
#ifdef NECK
uniform vec3 uP[4];
#endif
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
  vN = normalize(mat3(m) * nor);
  vC = col.rgb * col.rgb * uTint;
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = uHaze;
  #else
    float fog = smoothstep(70.0, 270.0, length(vV)); fog = fog * 0.92;
  #endif
  vS = vec3(col.a, nrm.w, fog);
  #ifdef GROUND
    vUv = w.xz * 0.05;
  #else
    vUv = vec2(position.x + position.z * 0.71, position.y + position.z * 0.53 - position.x * 0.31) * uFreq;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = /* glsl */`
uniform sampler2D uTex; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime;
varying vec3 vN; varying vec3 vC; varying vec3 vV; varying vec3 vS; varying vec2 vUv;
void main() {
  vec3 base = max(vC, 0.0);
  #ifdef GROUND
    vec4 t1 = texture2D(uTex, vUv), t2 = texture2D(uTex, vUv * 4.0);
    vec3 b = (t1.xyz - 0.5) * 0.9 + (t2.xyz - 0.5) * 0.8;
    b.y = 0.0; base *= 0.86 + 0.3 * t1.a;
    #ifdef WATER // ripples like long rolls of pale clay, drifting along the river
      vec2 p = vUv * 20.0; vec4 slow = texture2D(uTex, vUv * 0.35 + vec2(uTime * 0.004, 0.0), 3.0);
      float h = p.y * 2.5 + 1.1 * sin(p.x * 0.42 + uTime * 0.5) + 7.0 * (slow.r - 0.5), row = floor((h + 1.5708) / 6.2832);
      float seg = sin(p.x * 0.62 + row * 2.3 + uTime * 0.4 * (mod(row, 2.0) * 2.0 - 1.0)), d = (1.0 - sin(h)) * 1.25 + max(0.0, 0.35 - seg) * 1.5, aa = max(fwidth(d), 0.02);
      float roll = 1.0 - smoothstep(0.3 - aa, 0.3 + aa, d), shade = 1.0 - smoothstep(0.3, 0.75, d);
      base = mix(base * (1.0 - 0.22 * shade), vec3(0.40, 0.72, 0.92), roll * 0.85); b *= 0.7; b.z -= cos(h) * roll * 1.6;
    #endif
  #else
    vec3 b = texture2D(uTex, vUv).xyz - 0.5;
  #endif
  vec3 N = normalize(vN + b * uLump);
  vec3 V = normalize(vV);
  float sun = clamp(dot(N, uL) * 0.82 + 0.18, 0.0, 1.0) * vS.y;
  vec3 c = base * (uSunC * sun + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) * vS.x + uGlow);
  float f = 1.0 - max(dot(N, V), 0.0);
  #ifndef GROUND
    c += uRimC * (f * f * f * 0.34 * vS.x * clamp(dot(N, uSunDir) + 0.35, 0.0, 1.0));
    float h = max(dot(N, normalize(uL + V)), 0.0); h *= h; h *= h; h *= h; h *= h;
    c += uSunC * (h * 0.10 * vS.y);
  #endif
  c = mix(c, uFogC, clamp(vS.z, 0.0, 1.0));
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`;

export function clay({ tint = [1, 1, 1], lump = 0.5, freq = 0.62, glow = 0, ground = false, water = false, neck = null, backdrop = false, haze = 0.3 } = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, defines: {},
    uniforms: { ...shared, uTint: { value: new THREE.Vector3(...tint) }, uLump: { value: lump }, uFreq: { value: freq }, uGlow: { value: glow }, uHaze: { value: haze } },
  });
  if (ground || water) m.defines.GROUND = 1;
  if (water) m.defines.WATER = 1;
  if (neck) { m.defines.NECK = 1; m.uniforms.uP = { value: neck }; }
  if (backdrop) m.defines.BACKDROP = 1;
  return m;
}

// fluffy dust: the same light, but the edges melt away
export function dustMaterial(tint, strength = 0.8) {
  const m = clay({ tint, lump: 0.25, freq: 0.4, glow: 0.42 });
  m.transparent = true; m.depthWrite = false; m.uniforms.uK = { value: strength };
  m.fragmentShader = FRAG.replace('uniform float uLump', 'uniform float uK; uniform float uLump').replace('sqrt(max(c, 0.0)), 1.0', 'sqrt(max(c, 0.0)), smoothstep(0.05, 0.75, dot(normalize(vN), V)) * uK');
  return m;
}

// soft dark patches laid on the ground
export function shadowMaterial(map, strength = 0.62) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    uniforms: { map: { value: map }, k: { value: strength } },
    vertexShader: /* glsl */`varying vec3 vT; void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); vT = vec3(uv, 1.0 - smoothstep(60.0, 200.0, length(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */`uniform sampler2D map; uniform float k; varying vec3 vT; void main(){ gl_FragColor = vec4(0.36, 0.10, 0.13, texture2D(map, vT.xy).r * k * vT.z); }`,
  });
}

export function skyMesh() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uTex: shared.uTex, uSunDir: shared.uSunDir },
    vertexShader: /* glsl */`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: /* glsl */`varying vec3 vD; uniform vec3 uSunDir; uniform sampler2D uTex;
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        vec3 c = mix(vec3(0.949,0.690,0.404), vec3(0.878,0.690,0.450), smoothstep(0.0, 0.10, y));
        c = mix(c, vec3(0.700,0.678,0.640), smoothstep(0.07, 0.20, y));
        c = mix(c, vec3(0.440,0.655,0.730), smoothstep(0.17, 0.30, y));
        c = mix(c, vec3(0.300,0.630,0.745), smoothstep(0.28, 0.48, y));
        float s = max(dot(d, uSunDir), 0.0);
        c += vec3(0.30, 0.16, 0.02) * pow(s, 14.0) * 0.55;
        float a = atan(d.y - uSunDir.y, d.x - uSunDir.x);
        float edge = 0.9918 + 0.00035 * sin(a * 3.0 + 1.0) + 0.0002 * sin(a * 7.0);
        c = mix(c, vec3(1.0, 0.925, 0.640) - (1.0 - s) * 4.0 * vec3(0.0, 0.8, 2.0), smoothstep(edge, edge + 0.0006, s));
        c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0;
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = -10; return m; // always painted first, see world.js
}

// ---------- models.bin -> geometry ----------
export function unpack(buf) {
  const len = new Uint32Array(buf, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))), o = 4 + len, out = {};
  for (const k in head) {
    const h = head[k], q = new Int16Array(buf, o + h.p, h.n * 4), pos = new Float32Array(h.n * 3), s = h.s / 32767;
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
  g.setIndex(new THREE.BufferAttribute(m.idx, 1));
  g.computeBoundingSphere();
  return g;
}
// glue many placed copies into one object so the TV draws them in one go
export function glue(items) { // [{m, x,y,z, s, r, tint}]
  let n = 0, t = 0; for (const i of items) { n += i.m.n; t += i.m.idx.length; }
  const out = { n, pos: new Float32Array(n * 3), nrm: new Int8Array(n * 4), col: new Uint8Array(n * 4), idx: n > 65535 ? new Uint32Array(t) : new Uint16Array(t) };
  let v = 0, w = 0;
  for (const { m, x = 0, y = 0, z = 0, s = 1, r = 0, tint = 1 } of items) {
    const c = Math.cos(r) * s, d = Math.sin(r) * s, c1 = Math.cos(r), d1 = Math.sin(r);
    for (let i = 0; i < m.n; i++) {
      const j = v + i, px = m.pos[i * 3], pz = m.pos[i * 3 + 2], nx = m.nrm[i * 4], nz = m.nrm[i * 4 + 2];
      out.pos[j * 3] = px * c + pz * d + x; out.pos[j * 3 + 1] = m.pos[i * 3 + 1] * s + y; out.pos[j * 3 + 2] = pz * c - px * d + z;
      out.nrm[j * 4] = nx * c1 + nz * d1; out.nrm[j * 4 + 1] = m.nrm[i * 4 + 1]; out.nrm[j * 4 + 2] = nz * c1 - nx * d1; out.nrm[j * 4 + 3] = m.nrm[i * 4 + 3];
      for (let k = 0; k < 3; k++) out.col[j * 4 + k] = Math.min(255, m.col[i * 4 + k] * tint); out.col[j * 4 + 3] = m.col[i * 4 + 3];
    }
    for (let i = 0; i < m.idx.length; i++) out.idx[w + i] = m.idx[i] + v;
    v += m.n; w += m.idx.length;
  }
  return out;
}
