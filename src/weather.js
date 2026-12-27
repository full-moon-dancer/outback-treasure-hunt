// Weather: most drives are sunny, but now and then a shower or a thunderstorm rolls over and clears again.
import * as THREE from 'three';
import { clay, geometry, shared, lin, FOG } from './clay.js';
import { saved, keep } from './saved.js';
import * as sound from './sound.js';

const { min, max, sin, cos, random } = Math, clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const V = (...a) => new THREE.Vector3(...a);
const LIGHTS = { uSunC: V(0.56, 0.52, 0.54), uSkyC: V(0.46, 0.48, 0.58), uGndC: V(0.36, 0.25, 0.22), uRimC: V(0.34, 0.33, 0.42), uFogC: lin('#ad948f') }; // under heavy cloud
const SUNNY = Object.fromEntries(Object.keys(LIGHTS).map((k) => [k, k === 'uFogC' ? lin(FOG) : shared[k].value.clone()]));
const DEEP = 40; // rain repeats every 40 metres, which fits the 480 metre loop of road exactly

// little pieces that move by themselves on the graphics chip, so they cost the game nothing
function many(shape, count, vertex) {
  const g = new THREE.InstancedBufferGeometry(); g.index = shape.index; g.setAttribute('position', shape.attributes.position); g.setAttribute('normal', shape.attributes.normal); g.instanceCount = count;
  const s = new Float32Array(count * 4); let n = 11; for (let i = 0; i < s.length; i++) { n = (n * 16807) % 2147483647; s[i] = i % 4 === 3 ? (((i - 3) / 4) + 0.5) / count : n / 2147483647; } g.setAttribute('seed', new THREE.InstancedBufferAttribute(s, 4));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime, uL: shared.uL, uSunC: shared.uSunC, uSkyC: shared.uSkyC, uRain: { value: 0 } },
    vertexShader: `attribute vec4 seed; uniform float uTime, uRain; varying vec3 vN; vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${DEEP}.0) - 35.0 + cameraPosition.z); }\nvoid main(){ vec3 w; ${vertex} vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: 'uniform vec3 uL, uSunC, uSkyC; varying vec3 vN; void main(){ vec3 N = normalize(vN); gl_FragColor = vec4(sqrt(vec3(0.42, 0.66, 0.88) * (uSunC * (0.35 + 0.65 * max(dot(N, uL), 0.0)) + uSkyC * (0.9 + 0.3 * N.y))), 1.0); }' }));
  m.frustumCulled = false; m.visible = false; return m;
}

export function buildWeather({ scene, M, world, camera }) {
  const rain = many(new THREE.SphereGeometry(1, 7, 6), 360, `
    vec2 q = around(seed.xz * vec2(40.0, ${DEEP}.0)); float y = mod(seed.y * 15.0 - uTime * (15.0 + 4.0 * fract(seed.x * 7.0)), 15.0);
    w = vec3(q.x + y * 0.10, y, q.y); float near = smoothstep(2.0, 5.0, distance(w, cameraPosition)), k = near * step(seed.w, uRain) * (0.8 + 0.5 * fract(seed.z * 9.0));
    float fat = 0.62 - 0.38 * position.y; vec3 p = position * vec3(0.062 * fat, 0.20, 0.062 * fat) * k; w += p + vec3(p.y * 0.10, 0.0, 0.0);`);
  const plops = many(new THREE.TorusGeometry(1, 0.34, 4, 9).rotateX(-Math.PI / 2), 90, `
    float t = uTime * 1.9 + seed.w * 7.0, id = floor(t), f = fract(t); vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85); vec2 q = around(h * vec2(40.0, ${DEEP}.0));
    float k = step(seed.w, uRain) * sin(min(f * 1.4, 1.0) * 3.1416); w = vec3(q.x, 0.06, q.y) + position * vec3(0.05 + 0.17 * f, 0.12 * k, 0.05 + 0.17 * f) * step(0.001, k);`);
  // low, dark clay clouds, and the lightning that jumps out of them. They keep their distance from the camera
  const far = new THREE.Group(), grey = clay({ backdrop: true, lump: 0.6, freq: 0.09, haze: 0.1, tint: [0.36, 0.37, 0.46], glow: 0.04 }), puff = [geometry(M.cloud1), geometry(M.cloud2)]; scene.add(rain, plops, far); far.visible = false;
  const SPOTS = [[-74, 26, 1.5], [-49, 24, 1.3], [-24, 25.5, 1.45], [-4, 28, 1.25], [15, 24.5, 1.4], [38, 26.5, 1.5], [63, 25, 1.35]];
  const banks = SPOTS.map(([a, h, s], i) => { const m = new THREE.Mesh(puff[i % 2], grey), r = 132 + (i * 37) % 23; a *= Math.PI / 180; m.position.set(sin(a) * r, h, -cos(a) * r); m.rotation.y = -a; m.frustumCulled = false; m.userData = { s, y: h }; far.add(m); return m; });
  const bolt = new THREE.Mesh(geometry(M.bolt), clay({ backdrop: true, haze: 0, lump: 0.3, freq: 0.2, glow: 0.75, tint: [1.15, 1.1, 0.9] })); bolt.frustumCulled = false; bolt.visible = false; far.add(bolt);

  rain.renderOrder = 8; plops.renderOrder = -2; for (const m of [...banks, bolt]) m.renderOrder = -8.5; // back to front, see world.js
  const aim = V(), off = (b) => Math.abs(Math.atan2(b.position.x, -b.position.z) - Math.atan2(aim.x, -aim.z));
  const S = { kind: 'sun', at: 0, left: 0, cloud: 0, wet: 0, next: 0, flash: 9, boom: 0, last: 'sun' };
  const paint = (cloud, flash, wet) => { // mix the light between sunny and stormy
    for (const k in LIGHTS) shared[k].value.lerpVectors(SUNNY[k], LIGHTS[k], cloud);
    shared.uSkyC.value.addScalar(flash * 0.30); shared.uSunC.value.addScalar(flash * 0.16); shared.uStorm.value = cloud; shared.uFlash.value = flash; shared.uShade.value = 1 - 0.6 * cloud;
    const w = 1 - 0.30 * wet; world.ground.uniforms.uTint.value.set(w, w * 0.99, 1 - 0.24 * wet); const c = 1 - 0.45 * cloud; world.clouds.uniforms.uTint.value.set(c, c, c * 1.04);
  };
  return {
    S,
    plan(playing) { // called at the start of each drive
      Object.assign(S, { kind: 'sun', at: 0, left: 0, cloud: 0, wet: 0, flash: 9, boom: 0 }); if (!playing) return;
      if (!saved.storm) { S.kind = 'storm'; S.at = 70; S.left = 34; return; } // the very first time, so nobody has to wait for one
      const r = random(); let k = r < 0.5 ? 'sun' : r < 0.78 ? 'rain' : 'storm'; if (k === S.last && k !== 'sun') k = 'sun'; S.last = S.kind = k; S.at = 60 + random() * 420; S.left = 24 + random() * 16;
    },
    force(kind) { S.kind = kind; S.at = 0; S.left = 1e9; }, // for testing
    clear() { paint(0, 0, 0); sound.rain(0); }, // the dressing-up screen is always sunny
    step(dt, run, end) {
      const on = S.kind !== 'sun' && run >= S.at && S.left > 0 && run < end - 150; if (on) S.left -= dt; const to = on ? (S.kind === 'storm' ? 1 : 0.62) : 0;
      S.cloud += clamp(Math.abs(to - S.cloud) / (dt / 4.5)) * (to > S.cloud ? 1 : -1) * dt / 4.5; if (Math.abs(to - S.cloud) < 0.002) S.cloud = to;
      const c = smooth(S.cloud), wetness = smooth((S.cloud - 0.32) / 0.3) * (S.kind === 'storm' ? 1 : 0.6); S.wet += (wetness > 0.1 ? dt / 5 : -dt / 14); S.wet = clamp(S.wet);
      // lightning: one soft glow at a time, at least seven seconds apart, and the thunder follows a moment later
      S.flash += dt; if (S.kind === 'storm' && on && S.cloud > 0.95) { if (!saved.storm) { saved.storm = true; keep(); } if ((S.next -= dt) <= 0) { S.next = 7 + random() * 6; S.flash = 0; S.boom = 0.9 + random() * 0.9; camera.getWorldDirection(aim); const near = [...banks].sort((p, q) => off(p) - off(q)), b = near[Math.floor(random() * 3)]; /* a cloud you can see */ bolt.position.set(b.position.x, 0, b.position.z); bolt.rotation.y = b.rotation.y; bolt.scale.set((random() < 0.5 ? -1 : 1) * 2.2, b.userData.y / 10, 2.2); } } else S.next = min(S.next, 1.5);
      if (S.boom > 0 && (S.boom -= dt) <= 0) sound.thunder(0.9);
      const f = S.flash, glow = f < 0.12 ? smooth(f / 0.12) : Math.exp(-(f - 0.12) * 4.2), pop = f < 0.1 ? smooth(f / 0.1) : f < 0.55 ? 1 : 1 - smooth((f - 0.55) / 0.25);
      paint(c, f < 2 ? glow : 0, S.wet);
      const r = wetness; rain.visible = plops.visible = r > 0.01; rain.material.uniforms.uRain.value = plops.material.uniforms.uRain.value = r; sound.rain(r);
      far.visible = c > 0.01; if (far.visible) { far.position.set(camera.position.x, 0, camera.position.z); banks.forEach((b, i) => { const k = smooth(S.cloud * 1.7 - 0.1 * i); b.scale.setScalar(max(0.001, k * b.userData.s * (1 + 0.015 * sin(shared.uTime.value * 1.3 + i)))); b.position.y = b.userData.y + (1 - k) * 10; }); }
      bolt.visible = pop > 0.01; if (bolt.visible) { bolt.scale.x = Math.sign(bolt.scale.x) * 2.2 * pop; bolt.scale.z = 2.2 * pop; }
    },
    get wet() { return S.wet; }, get rain() { return rain; },
    showAll(on) { for (const m of [rain, plops, far, bolt]) m.visible = on; },
  };
}
