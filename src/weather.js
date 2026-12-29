// Weather: most drives are sunny, but now and then it rains, or storms, for the whole level. Fog is rarer still. At the farm it can also be windy, or snow.
import * as THREE from 'three';
import { clay, geometry, glue, shared, lin, rise, PLACES, BEND } from './clay.js';
import { saved, keep, nextMist, nextSnow } from './saved.js';
import { roadX } from './world.js';
import * as sound from './sound.js';

const { min, max, sin, cos, random, PI } = Math, clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const V = (...a) => new THREE.Vector3(...a);
const LIGHTS = { uSunC: V(0.56, 0.52, 0.54), uSkyC: V(0.46, 0.48, 0.58), uGndC: V(0.36, 0.25, 0.22), uRimC: V(0.34, 0.33, 0.42), uFogC: lin('#ad948f') }; // under heavy cloud
const FOGGY = { uSunC: V(0.50, 0.46, 0.45), uSkyC: V(0.60, 0.59, 0.62), uGndC: V(0.46, 0.39, 0.36), uRimC: V(0.40, 0.38, 0.40), uFogC: lin('#dccdbb') }; // soft light from everywhere
const SNOWY = { uSunC: V(0.88, 0.88, 0.92), uSkyC: V(0.56, 0.62, 0.76), uGndC: V(0.46, 0.50, 0.60), uRimC: V(0.70, 0.76, 0.95), uFogC: lin('#e3e8ef') }; // bright and cold
let SUNNY = PLACES[0].light; const PALE = FOGGY.uFogC;
const DEEP = 40; // rain repeats every 40 metres, which fits the 480 metre loop of road exactly

// Little pieces of clay that move by themselves on the graphics chip, so they cost the game nothing.
// They get the same thumb dents and the same soft light as everything else, and each is a slightly different colour, between dark and pale
function many(model, count, vertex, dark = 'vec3(0.055, 0.21, 0.44)', pale = 'vec3(0.13, 0.36, 0.58)') {
  const shape = geometry(model), g = new THREE.InstancedBufferGeometry(); g.index = shape.index; g.setAttribute('position', shape.attributes.position); g.setAttribute('nrm', shape.attributes.nrm); g.instanceCount = count;
  const s = new Float32Array(count * 4); let n = 11; for (let i = 0; i < s.length; i++) { n = (n * 16807) % 2147483647; s[i] = i % 4 === 3 ? ((i - 3) / 4 + 0.5) / count : n / 2147483647; } g.setAttribute('seed', new THREE.InstancedBufferAttribute(s, 4));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uTime: shared.uTime, uL: shared.uL, uSunC: shared.uSunC, uSkyC: shared.uSkyC, uGndC: shared.uGndC, uFogC: shared.uFogC, uDent: shared.uDent, uBend: shared.uBend, uHeave: shared.uHeave, uHills: shared.uHills, uHigh: shared.uHigh, uRain: { value: 0 } },
    vertexShader: `attribute vec4 seed, nrm; uniform float uTime, uRain, uHigh; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${BEND}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${DEEP}.0) - 35.0 + cameraPosition.z); }
      vec2 close(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 20.0) - 10.0 + cameraPosition.x, mod(p.y - cameraPosition.z, 20.0) - 14.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${vertex} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${dark}, ${pale}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: `uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }` }));
  m.frustumCulled = false; m.visible = false; return m;
}

export function buildWeather({ scene, M, world, camera }) {
  // further off, each is a small disc that always faces you, lit as if it were round: rounder to look at than a ball with ten times as many corners
  const PIP = (() => { const n = 14, r = 0.5, at = Array.from({ length: n }, (_, i) => { const a = (i + 0.5) / n * 2 * PI, x = 0.15 * cos(a), y = 0.28 * sin(a), d = Math.hypot(x, y); return [x / d, y / d]; }), /* the corners are spaced so that it's evenly round once it has been stretched */ pos = [0, 0, 0], nrm = [0, 0, 127, 127], idx = []; at.forEach(([x, y], i) => { const k = r * (1 + 0.03 * sin(i * 0.9)); pos.push(x * k, y * k, 0); nrm.push(x * 122, y * 122, 34, 127); idx.push(0, i + 1, (i + 1) % n + 1); });
    return { n: n + 1, pos: Float32Array.from(pos), nrm: Int8Array.from(nrm), col: new Uint8Array(n * 4 + 4).fill(255), idx: Uint16Array.from(idx) }; })();
  // drops are little rolled pellets of clay, each a bit different and a bit crooked. Bigger ones fill the distance
  const NEAR = 'smoothstep(7.0, 9.6, distance(q, cameraPosition.xz))'; // the few right in front of you are the finest ones, and only those
  const fall = (wide, high, near, size) => `float big = fract(seed.x * 53.0); vec2 q = ${wide === 20 ? 'close(seed.xz * 20.0)' : wide === 40 ? 'around(seed.xz * 40.0)' : `vec2(mod(seed.x * ${wide}.0 - cameraPosition.x, ${wide}.0) - ${wide / 2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${high}.0 - uTime * (14.0 + 5.0 * big), ${high}.0);
    float k = ${near} * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${size}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); vec3 c = vec3(q.x + y * 0.16, y + uHigh, q.y); ${wide === 20 ? '' : 'vec3 to = normalize(cameraPosition - c), side = normalize(vec3(to.z, 0.0, -to.x)), top = cross(to, side); mat3 face = mat3(side, top, to);'}
    ${wide === 20 ? 'p.xz = spin * p.xz; N.xz = spin * N.xz;' : ''} p.xy = tip * p.xy; N.xy = tip * N.xy; ${wide === 20 ? '' : 'p = face * p; N = face * N;'} w = c + p * k;`;
  const close = many(M.crumb, 48, fall(20, 16, `smoothstep(2.5, 6.0, distance(q, cameraPosition.xz)) * (1.0 - ${NEAR})`, '1.0')), rain = many(PIP, 190, fall(40, 16, NEAR, '1.0')), distant = many(PIP, 460, fall(120, 30, 'smoothstep(28.0, 40.0, distance(q, cameraPosition.xz))', '2.2'));
  // where one lands it squashes into a little splat, holds, and shrinks away: a few poses a second, like clay moved by hand
  const [splats, blots] = [[M.splat, 23, 20, `smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)) * (1.0 - ${NEAR})`], [M.splatFar, 90, 40, NEAR]].map(([model, count, wide, near]) => many(model, count, `float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = ${wide === 20 ? 'close(h * 20.0)' : `around(h * vec2(40.0, ${DEEP}.0))`};
    float on = step(seed.w, uRain) * ${near}, out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`));

  // snow: soft little balls of white clay, wandering down
  const flakes = (wide, near, size) => `float big = fract(seed.x * 53.0); vec2 q = ${wide === 40 ? 'around(seed.xz * 40.0)' : `vec2(mod(seed.x * ${wide}.0 - cameraPosition.x, ${wide}.0) - ${wide / 2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${wide === 40 ? '15.0' : '30.0'}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${near}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${size}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y + uHigh, q.y + 0.6 * cos(a * 0.8)) + p * k;`;
  const round = new THREE.OctahedronGeometry(0.55).attributes.position, BALL = { n: round.count, pos: round.array, nrm: Int8Array.from({ length: round.count * 4 }, (_, i) => (i % 4 === 3 ? 127 : round.array[(i >> 2) * 3 + i % 4] * 254)), col: new Uint8Array(round.count * 4).fill(255), idx: Uint16Array.from({ length: round.count }, (_, i) => i) }; // tiny round flakes, far away
  const WHITE = ['vec3(0.74, 0.80, 0.92)', 'vec3(0.94, 0.96, 1.0)'], snow = [many(M.crumbFar, 200, flakes(40, '2.0, 5.0', '1.0'), ...WHITE), many(BALL, 420, flakes(120, '28.0, 40.0', '1.2'), ...WHITE)];
  // wind: petals and leaves tumbling across the road
  const petals = many(M.jungleLeafDot, 34, `vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y + uHigh, q.y) + p;`, 'vec3(0.90, 0.28, 0.46)', 'vec3(1.0, 0.80, 0.36)');

  // a blanket of heavy clay clouds, three rows deep, that fills the sky ahead. All one piece, so it is quick to draw
  const far = new THREE.Group(), grey = clay({ backdrop: true, up: true, afar: true, lump: 0.7, freq: 0.05, haze: 0.12, tint: [0.33, 0.345, 0.43], glow: 0.03 }), puffs = []; let n = 7; const R = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (const [r, h, k, step] of [[215, 33, 1.75, 0.15], [170, 32.5, 1.6, 0.17], [128, 31, 1.35, 0.20]]) for (let a = -1.75 + R() * 0.1; a < 1.75; a += step * (0.85 + 0.3 * R())) { const d = r + R() * 14, y = h + (R() - 0.5) * 5; puffs.push({ m: M[R() < 0.5 ? 'cloud1Far' : 'cloud2Far'], x: sin(a) * d, y, z: -cos(a) * d, s: k * (0.85 + 0.4 * R()), r: -a + (R() - 0.5) * 0.5, tint: 0.80 + R() * 0.2 }); }
  const bank = new THREE.Mesh(geometry(glue(puffs)), grey); bank.frustumCulled = false;

  // lightning: a hand-rolled strand of yellow clay that shoots down from the clouds, lit from one side
  const hot = { uDown: { value: 0 } }, bolts = ['bolt1', 'bolt2'].map((k) => new THREE.Mesh(geometry(M[k]), new THREE.ShaderMaterial({ uniforms: hot,
    vertexShader: 'attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }' })));
  const wetThings = [close, rain, distant, splats, blots], strike = new THREE.Group(); strike.add(...bolts); strike.visible = false; far.add(bank, strike); far.visible = false; scene.add(...wetThings, ...snow, petals, far); for (const m of [...snow, petals]) m.renderOrder = 8;
  for (const m of bolts) m.frustumCulled = false;
  bolts.forEach((b) => { b.renderOrder = -8.4; }); bank.renderOrder = -8.3; splats.renderOrder = blots.renderOrder = -2; close.renderOrder = rain.renderOrder = distant.renderOrder = 8; // back to front, see world.js

  // banks of fog: puffs of pale clay that lie beside the road and creep about
  const BANKS = 12, GAP = 6, puffMat = clay({ up: true, round: true, lump: 0.6, freq: 0.10, tint: [0.98, 0.95, 0.94], glow: 0.16 }), banks = new THREE.InstancedMesh(geometry(M.cloud1Far), puffMat, BANKS); banks.frustumCulled = false; banks.visible = false; scene.add(banks);
  const m4 = new THREE.Matrix4(), pos = V(), size = V(), turn = new THREE.Quaternion(), UP = V(0, 1, 0), odd = (n, k) => { const v = sin(n * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
  const creep = (time) => { const first = Math.floor(-camera.position.z / GAP) - 1; for (let i = 0; i < BANKS; i++) { const n = first + i, id = ((n % 80) + 80) % 80, side = n % 2 ? 1 : -1, s = n * GAP, o = side * (11 + 9 * odd(id, 1)) + 1.8 * sin(time * 0.16 + id), k = 0.22 + 0.13 * odd(id, 2); banks.setMatrixAt(i, m4.compose(pos.set(roadX(s) + o, k * 3.1 + 0.2 * sin(time * 0.3 + id * 2) + rise(roadX(s) + o, -s, camera.position), -s), turn.setFromAxisAngle(UP, odd(id, 3) * 6.28), size.set(k * 1.15, k * 1.45, k * 1.5))); } banks.instanceMatrix.needsUpdate = true; };

  const aim = V();
  const S = { kind: 'sun', cloud: 0, wet: 0, mist: 0, snow: 0, wind: 0, place: 0, next: 0, flash: 9, boom: 0 };
  const paint = (cloud, flash, wet, mist = 0) => { // mix the light between sunny, stormy and foggy
    for (const k in LIGHTS) { shared[k].value.lerpVectors(SUNNY[k], LIGHTS[k], cloud); if (mist) shared[k].value.lerp(FOGGY[k], mist); if (S.snow) shared[k].value.lerp(SNOWY[k], S.snow); } shared.uMist.value = mist;
    shared.uSkyC.value.addScalar(flash * 0.30); shared.uSunC.value.addScalar(flash * 0.16); shared.uStorm.value = cloud; shared.uFlash.value = flash; shared.uShade.value = (1 - 0.55 * cloud) * (1 - 0.45 * mist); shared.uWet.value = wet; grey.uniforms.uGlow.value = 0.03 + 0.22 * flash;
    const w = 1 - 0.30 * wet; world.ground.uniforms.uTint.value.set(w, w * 0.99, 1 - 0.24 * wet); const c = 1 - 0.5 * cloud; world.clouds.uniforms.uTint.value.set(c, c, c * 1.04);
  };
  const set = (kind) => { S.kind = kind; S.mist = kind === 'fog' ? 1 : 0; S.wet = kind === 'rain' || kind === 'storm' ? 1 : 0; S.cloud = !S.wet ? 0 : kind === 'storm' ? 1 : 0.78; S.snow = kind === 'snow' ? 1 : 0; S.wind = kind === 'wind' ? 1 : 0; shared.uSnow.value = S.snow; shared.uSky.value = (S.snow && PLACES[S.place].snow) || PLACES[S.place].sky; world.snowy(S.snow > 0); S.next = 3; S.flash = 9; S.boom = 0; world.rainy(S.wet > 0); world.foggy(S.mist > 0); };
  return {
    S,
    plan(playing) { // called at the start of each drive: whatever is picked lasts until the end of it
      if (!playing) return set('sun'); const due = (k) => { if (saved[k] > 0) { saved[k]--; return false; } return true; }, rain = due('dry'), fog = due('mist'), snow = S.place === 3 && due('snow'); // anything that has to wait comes on the next drive
      if (snow) { saved.snow = nextSnow(); set('snow'); } // once every five to seven drives at the farm
      else if (fog) { saved.mist = nextMist(); set('fog'); } // once every twelve or thirteen drives
      else if (rain) { saved.dry = random() < 0.5 ? 4 : 5; set(random() < 0.55 ? 'rain' : 'storm'); } // once every five or six drives
      else if (S.place === 3 && random() < 0.22) set('wind'); // and it's often windy there: that's why it has windmills
      else set('sun'); keep();
    },
    go(place) { S.place = place; SUNNY = PLACES[place].light; FOGGY.uFogC = PLACES[place].mist || PALE; shared.uSky.value = PLACES[place].sky; }, // a different place has different light
    force: set, // for testing
    clear() { const was = S.snow; S.snow = 0; paint(0, 0, 0); S.snow = was; sound.rain(0); }, // the dressing-up screen is always sunny
    step(dt) {
      // lightning: one soft glow at a time, at least eight seconds apart, and the thunder follows a moment later
      S.flash += dt; if (S.kind === 'storm' && (S.next -= dt) <= 0) {
        S.next = 8 + random() * 7; S.flash = 0; S.boom = 0.9 + random() * 0.9; camera.getWorldDirection(aim); const a = Math.atan2(aim.x, -aim.z) + (random() - 0.5) * 0.75, tall = 36, r = 176, w = tall * (1.15 + random() * 0.3), one = random() < 0.5; // somewhere you can see it
        strike.position.set(sin(a) * r, -0.075 * r, -cos(a) * r); strike.rotation.y = -a; strike.scale.set(random() < 0.5 ? -w : w, tall + 0.075 * r - 1, w); bolts.forEach((b, i) => { b.visible = (i === 0) === one; });
      }
      if (S.boom > 0 && (S.boom -= dt) <= 0) sound.thunder(0.9);
      const f = S.flash, glow = f < 0.12 ? smooth(f / 0.12) : Math.exp(-(f - 0.12) * 4.2); hot.uDown.value = smooth(f / 0.13) * (f < 0.5 ? 1.1 : max(0, 1.1 * (1 - smooth((f - 0.5) / 0.3))));
      paint(smooth(S.cloud), f < 2 ? glow : 0, S.wet, S.mist); banks.visible = S.mist > 0; if (S.mist) creep(shared.uTime.value);
      const wet = S.wet > 0, r = S.kind === 'storm' ? 1 : wet ? 0.7 : 0; for (const m of wetThings) { m.visible = wet; m.material.uniforms.uRain.value = r; } sound.rain(r); for (const m of snow) m.visible = S.snow > 0; petals.visible = S.wind > 0;
      far.visible = wet; if (wet) far.position.set(camera.position.x, shared.uHigh.value ? shared.uHigh.value - 34 : 0 /* from a plane you look down on the land, so the clouds have to come down into the picture */, camera.position.z); strike.visible = f < 1.6;
    },
    get wet() { return S.wet; }, get slip() { return S.wet || S.snow * 0.6; }, // slip: how slippery the road is get rain() { return rain; },
    showAll(on) { for (const m of [...wetThings, ...snow, petals, banks, far, strike, ...bolts]) m.visible = on; },
  };
}
