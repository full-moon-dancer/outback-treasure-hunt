import * as THREE from 'three';
import { VERSION } from './version.js';
import { WHEELS, TRAY_SPOT, LIGHT, SHADOWS } from './baked.js';
import { clay, dustMaterial, shadowMaterial, unpack, geometry, makeLumpTexture, shared } from './clay.js';
import { buildWorld, roadX, roadSlope, LOOP, ROAD } from './world.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);
const asset = (name) => (window.ASSETS && window.ASSETS[name]) || `${name}?v=${VERSION}`;
const { min, max, abs, sin, cos, exp, atan2, floor, PI, hypot, random } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const mix = (a, b, t) => a + (b - a) * t;
const ease = (rate, dt) => 1 - exp(-rate * dt);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// If anything breaks on the TV, say so in the corner so it can be photographed.
window.addEventListener('error', (e) => { $('stats').textContent = `problem: ${e.message} · v${VERSION}`; });
window.addEventListener('unhandledrejection', (e) => { $('stats').textContent = `problem: ${e.reason && e.reason.message || e.reason} · v${VERSION}`; });

async function start() {
  // ---------- set up the picture ----------
  const canvas = $('view');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false }); }
  catch (e) { $('loading').innerHTML = 'This browser can’t draw 3D pictures.'; $('stats').textContent = `no 3D · v${VERSION} · ${navigator.userAgent}`; return; }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the clay shader does its own colour
  renderer.setPixelRatio(1); renderer.setClearColor(0xf0a868, 1); // sand, never black
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.5, 700);
  shared.uTex.value = makeLumpTexture();

  const [bin, shadowMap] = await Promise.all([
    window.ASSETS ? Uint8Array.from(atob(window.ASSETS['models.bin'].split(',')[1]), (c) => c.charCodeAt(0)).buffer
      : fetch(asset('models.bin')).then((r) => { if (!r.ok) throw new Error('models ' + r.status); return r.arrayBuffer(); }),
    new Promise((ok, bad) => new THREE.TextureLoader().load(asset('shadows.png'), ok, undefined, () => bad(new Error('shadows')))),
  ]);
  const M = unpack(bin), geo = {}; for (const k of ['ute', 'wheel', 'legs', 'body', 'head', 'arm', 'coin', 'puff', 'crumb']) geo[k] = geometry(M[k]);
  const world = buildWorld(scene, M, shadowMap);

  // ---------- the ute and its passengers ----------
  const skin = clay({ lump: 0.42, freq: 0.62 }), small = clay({ lump: 0.4, freq: 1.1 });
  const ute = new THREE.Group(), shell = new THREE.Group(); ute.add(shell); scene.add(ute);
  shell.add(new THREE.Mesh(geo.ute, skin));
  const wheels = WHEELS.map(([x, y, z]) => { const hub = new THREE.Group(), w = new THREE.Mesh(geo.wheel, small); hub.position.set(x, y, z); hub.add(w); ute.add(hub); return { hub, w }; });
  const mate = new THREE.Group(), chest = new THREE.Group(), head = new THREE.Mesh(geo.head, small);
  mate.position.set(...TRAY_SPOT); shell.add(mate); mate.add(new THREE.Mesh(geo.legs, small), chest);
  head.position.y = 0.98; chest.add(new THREE.Mesh(geo.body, small), head);
  const arms = [-1, 1].map((s) => { const a = new THREE.Mesh(geo.arm, small); a.position.set(s * 0.27, 0.9, 0); chest.add(a); return a; });
  const uteShade = (() => {
    const g = new THREE.PlaneGeometry(SHADOWS.ute * 2, SHADOWS.ute * 2); g.rotateX(-PI / 2);
    const u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) / 4, 0.5 + u.getY(i) / 2);
    const m = new THREE.Mesh(g, shadowMaterial(shadowMap, 0.66)); m.position.y = 0.055; m.renderOrder = 7; m.material.polygonOffsetFactor = -5; ute.add(m); return m;
  })();
  for (const o of [ute]) o.traverse((m) => { m.frustumCulled = false; });

  // ---------- coins, dust and gold crumbs ----------
  const COINS = 10, DUST = 56, GOLD = 40;
  const many = (g, mat, n) => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return m; };
  const coinMesh = many(geo.coin, clay({ lump: 0.2, freq: 0.8, glow: 0.07 }), COINS);
  const dustMesh = many(geo.puff, dustMaterial([0.86, 0.40, 0.22], 0.62), DUST); dustMesh.renderOrder = 8;
  const goldMesh = many(geo.crumb, clay({ tint: [1, 0.62, 0.05], lump: 0.4, glow: 0.25 }), GOLD);
  const blob = (() => { const n = 32, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const r = hypot((i % n) - 15.5, floor(i / n) - 15.5) / 15.5; d[i * 4] = 255 * clamp(1 - r, 0, 1) ** 1.3 * 1.0; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2);
  const coinShade = many(flat, shadowMaterial(blob, 0.7), COINS); coinShade.position.y = 0.07; coinShade.renderOrder = 7;
  const coins = [], dust = [], gold = [];
  for (let i = 0; i < DUST; i++) dust.push({ t: 9, life: 1 }); for (let i = 0; i < GOLD; i++) gold.push({ t: 9, life: 1 });

  // ---------- where everything is ----------
  const G = { mode: 'title', s: 20, o: 0, vo: 0, speed: 8, wheel: 0, steer: 0, yaw: 0, lean: 0, count: 0, nextCoin: 0, nextS: 0, grab: 0, party: 0, view: 0, time: 0, camYaw: roadSlope(20), puffT: 0, face: 0.5 };
  const ptr = { x: 0, y: 0, seen: false }, keys = { l: 0, r: 0 };

  function placeCoin(c) {
    const i = G.nextCoin++, drive = G.mode !== 'collect'; c.i = i; c.s = G.nextS; c.fly = -1; c.big = 1; c.pop = 0;
    if (drive) { c.o = 3.4 * sin(i * 0.95) + 0.9 * sin(i * 2.3); c.y = 1.35; G.nextS += 17; }
    else { const sd = i % 2 ? 1 : -1; c.o = sd * (3.3 + 2.9 * abs(sin(i * 1.7))); c.y = 1.9 + 1.7 * abs(sin(i * 2.9 + 1)); G.nextS += 12; }
  }
  function freshCoins(first) { G.nextS = G.s + first; G.nextCoin = 0; coins.length = 0; for (let i = 0; i < COINS; i++) { const c = {}; placeCoin(c); coins.push(c); } }
  freshCoins(40);

  function go(mode) {
    G.mode = mode; document.body.className = mode;
    if (mode !== 'title') { setCount(0); freshCoins(mode === 'drive' ? 34 : 30); stats.fresh(); }
    ptr.x = 0; ptr.seen = false; hover = null;
  }
  const setCount = (n) => { G.count = n; $('count').textContent = n; const c = $('counter'); c.classList.remove('bump'); void c.offsetWidth; if (n) c.classList.add('bump'); };

  function grabCoin(c, quiet) {
    if (c.fly >= 0) return; c.fly = 0; c.from = V(roadX(c.s) + c.o, c.y, -c.s); G.grab = 0.45; G.target = c; if (!quiet) sound.swipe();
  }
  function banked(c, hand) {
    setCount(G.count + 1); sound.ding(G.count - 1);
    burst(hand, 7, 3); if (G.count % 10 === 0) { G.party = 2.2; sound.hooray(); burst(hand, 26, 6); }
    placeCoin(c);
  }
  function burst(at, n, v) { for (const g of gold) { if (!n) break; if (g.t < g.life) continue; n--; const a = random() * 6.283, u = random(); g.t = 0; g.life = 0.6 + random() * 0.5; g.x = at.x; g.y = at.y; g.z = at.z; g.vx = cos(a) * v * u; g.vz = sin(a) * v * u - G.speed * 0.8; g.vy = 2 + random() * v; g.size = 0.12 + random() * 0.14; } }

  // ---------- the remote: a pointer with one button ----------
  const nearest = () => { // which coin is under (or near) the pointer?
    let best = null, bd = 1; const p = V(), a = camera.aspect;
    for (const c of coins) {
      if (c.fly >= 0) continue; const ahead = c.s - G.s; if (ahead > 62) continue;
      p.set(roadX(c.s) + c.o, c.y, -c.s).project(camera); if (p.z > 1 || abs(p.x) > 1.1) continue;
      const depth = hypot(camera.position.x - roadX(c.s) - c.o, camera.position.z + c.s), size = 0.6 / (depth * 0.4245);
      const d = hypot((p.x - ptr.x) * a, p.y - ptr.y) / max(0.17, size * 1.7);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  };
  let hover = null;
  const moved = (e) => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = 1 - e.clientY / innerHeight * 2; ptr.seen = true; keys.l = keys.r = 0; };
  const P = window.PointerEvent ? 'pointer' : 'mouse';
  addEventListener(P + 'move', moved, { passive: true });
  addEventListener(P + 'down', (e) => {
    moved(e); sound.wake();
    if (G.mode !== 'collect' || (e.target.closest && e.target.closest('button'))) return;
    const c = nearest(); if (c) grabCoin(c); else { sound.thud(); G.grab = 0.25; G.target = null; }
  });
  const choose = (mode) => { sound.wake(); sound.click(); if (mode !== 'title') fullScreen(); go(mode); };
  const fullScreen = () => { try { if (!document.fullscreenElement) { const p = document.documentElement.requestFullscreen(); if (p) p.catch(() => {}); } } catch (e) { /* not available: play in the page */ } };
  $('drive').onclick = () => choose('drive'); $('collect').onclick = () => choose('collect'); $('home').onclick = () => choose('title');
  $('pads').onclick = () => { sound.wake(); sound.click(); setTimeout(() => { location.href = `pads.html?v=${VERSION}`; }, 150); };
  addEventListener('keydown', (e) => { // arrow buttons work too, as a backup
    const k = e.key; if (k === 'ArrowLeft') keys.l = 1; else if (k === 'ArrowRight') keys.r = 1; else return;
    e.preventDefault(); if (G.mode === 'title') $(keys.r && k === 'ArrowRight' ? 'collect' : 'drive').focus();
  });
  addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft') keys.l = 0; if (e.key === 'ArrowRight') keys.r = 0; });
  addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------- frame rate, and drawing smaller if the TV needs it ----------
  const SIZES = [360, 450, 540, 630, 720, 810, 900, 1080];
  const forced = +(new URLSearchParams(location.search).get('q')) || 0;
  const stats = {
    size: 4, top: SIZES.length - 1, n: 0, t0: 0, low: 0, skip: 2, slow: 0, fps: 0,
    fresh() { this.low = 0; this.skip = 2; this.slow = 0; },
    tick(now) {
      if (!this.t0) { this.t0 = now; return; } this.n++; const d = now - this.t0; if (d < 1000) return;
      this.fps = this.n * 1000 / d; this.n = 0; this.t0 = now;
      if (this.skip > 0) this.skip--;
      else {
        if (!this.low || this.fps < this.low) this.low = this.fps;
        if (!forced) {
          if (this.fps < 50) { if (++this.slow >= (G.mode === 'title' ? 1 : 2) && this.size > 0) { this.size--; this.top = this.size; this.slow = 0; this.skip = 1; resize(); } }
          else { this.slow = 0; if (G.mode === 'title' && this.fps > 57 && this.size < this.top) { this.size++; this.skip = 1; resize(); } }
        }
      }
      $('stats').textContent = `${Math.round(this.fps)} fps${this.low ? ` · lowest ${Math.round(this.low)}` : ''} · ${canvas.height}p · v${VERSION}`;
    },
  };
  function resize() {
    const a = innerWidth / innerHeight, h = forced || min(SIZES[stats.size], Math.round(innerHeight * (devicePixelRatio || 1)));
    renderer.setSize(Math.round(h * a), h, false); camera.aspect = a; camera.fov = a < 1.4 ? 62 : 46; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();
  document.addEventListener('visibilitychange', () => { sound.sleep(document.hidden); stats.n = 0; stats.t0 = 0; stats.skip = 2; });

  // ---------- one tick of the game ----------
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e3 = new THREE.Euler(), p3 = V(), s3 = V(), hand = V(), dir = V(), DOWN = V(0, -1, 0), look = V();
  const put = (mesh, i, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { mesh.setMatrixAt(i, m4.compose(p3.set(x, y, z), q.setFromEuler(e3.set(rx, ry, rz)), s3.set(sx, sy, sz))); };
  const FOLLOW = 0.55; // how much the camera slides across with the ute

  function step(dt) {
    G.time += dt;
    const playing = G.mode !== 'title';
    G.speed += ((G.mode === 'drive' ? 13 : G.mode === 'collect' ? 7.5 : 8) - G.speed) * ease(1.5, dt);
    // where should the ute be across the road?
    let want = 1.2 * sin(G.time * 0.5);
    if (G.mode === 'drive') {
      if (keys.l || keys.r) { ptr.x = clamp(ptr.x + (keys.r - keys.l) * dt * 1.4, -0.75, 0.75); ptr.seen = true; }
      want = ptr.seen ? clamp(ptr.x * camera.aspect * 0.4245 * 10.5 / (1 - FOLLOW), -7.2, 7.2) : 0; // ends up under the pointer
    }
    const w0 = G.mode === 'drive' ? 6.5 : 2, acc = w0 * w0 * (want - G.o) - 2 * w0 * G.vo;
    G.vo = clamp(G.vo + acc * dt, -11, 11); G.o += G.vo * dt; G.s += G.speed * dt;
    if (G.s > LOOP) { G.s -= LOOP; G.nextS -= LOOP; for (const c of coins) { c.s -= LOOP; if (c.from) c.from.z += LOOP; } for (const d of dust) d.z += LOOP; for (const d of gold) d.z += LOOP; }

    const slope = roadSlope(G.s), x = roadX(G.s) + G.o, z = -G.s, head0 = atan2(slope * G.speed + G.vo, G.speed);
    G.yaw += (head0 - G.yaw) * ease(16, dt);
    G.steer += (clamp((want - G.o) * 0.16 + (roadSlope(G.s + 6) - slope) * 1.2, -0.55, 0.55) - G.steer) * ease(18, dt);
    G.lean += (clamp(-acc * 0.0016, -0.09, 0.09) - G.lean) * ease(9, dt);
    const onDirt = abs(G.o) < ROAD - 0.6, rough = onDirt ? 0.012 : 0.03, t = G.time;
    ute.position.set(x, 0, z); ute.rotation.y = -G.yaw;
    shell.position.y = rough * (sin(t * 21) + sin(t * 33.7)) + 0.012; shell.rotation.set(rough * 0.35 * sin(t * 17), 0, -G.lean + rough * 0.4 * sin(t * 13.3));
    G.wheel -= G.speed * dt / 0.52;
    wheels.forEach((w, i) => { w.w.rotation.x = G.wheel; w.hub.rotation.y = i < 2 ? -G.steer : 0; });

    // ---------- the collector looks at, reaches for and grabs coins ----------
    let aim = G.grab > 0 && G.target ? G.target : null, bestA = 1e9;
    if (!aim) for (const c of coins) { const d = c.s - G.s; if (c.fly < 0 && d > -2 && d < 26 && d < bestA) { bestA = d; aim = c; } }
    G.grab = max(0, G.grab - dt); G.party = max(0, G.party - dt);
    ute.updateMatrixWorld();
    let ang = 0.35 * sin(t * 0.6), up = 0, reach = 0, sideArm = 0;
    if (aim) { dir.set(roadX(aim.s) + aim.o, aim.y, -aim.s); mate.worldToLocal(dir); ang = clamp(atan2(dir.x, -dir.z + 1.5) * 1.15, -1.7, 1.7); reach = clamp(1 - (hypot(dir.x, dir.z) - 3) / 14, 0.25, 1); up = clamp((dir.y - 1) * 0.12, 0, 0.5); }
    if (G.mode === 'title') { ang = PI * 0.0 + sin(t * 0.7) * 0.5; }
    if (G.party > 0) { ang = G.party > 0.5 ? PI - 0.35 : 0; }
    G.face += (ang - G.face) * ease(G.party ? 7 : 8, dt);
    chest.rotation.y = -G.face; head.rotation.set(-up * 0.6, 0, 0.05 * sin(t * 3)); mate.children[0].rotation.y = -G.face * 0.75;
    mate.position.y = TRAY_SPOT[1] + (G.party > 0 ? abs(sin(t * 9)) * 0.28 : 0) + max(0, shell.position.y);
    const snap = G.grab > 0;
    arms.forEach((a, i) => {
      const s = i ? 1 : -1, right = i === 1; sideArm = right;
      if (G.party > 0) dir.set(s * (0.55 + 0.25 * sin(t * 16)), 1, 0.1);
      else if (G.mode === 'title' && right) dir.set(0.75 + 0.35 * sin(t * 7), 1, -0.2);
      else if (right && (reach > 0 || snap)) dir.set(0.25, mix(-0.1, 0.75, snap ? 1 : reach) + up, snap ? -1.1 : -0.75);
      else dir.set(s * 0.85, -0.75 + 0.08 * sin(t * 5), 0.15);
      q2.setFromUnitVectors(DOWN, dir.normalize()); a.quaternion.slerp(q2, ease(snap ? 26 : 9, dt));
    });
    arms[1].updateWorldMatrix(true, false); hand.set(0, -0.55, 0).applyMatrix4(arms[1].matrixWorld);

    // ---------- coins ----------
    hover = G.mode === 'collect' && ptr.seen ? nearest() : null;
    coins.forEach((c, i) => {
      let cx = roadX(c.s) + c.o, cy = c.y + 0.12 * sin(t * 2.6 + c.i), cz = -c.s, sz = 1, spin = 0.55 * sin(t * 2.1 + c.i * 0.8);
      if (c.fly < 0) {
        const d = c.s - G.s - 0.6;
        if (G.mode === 'drive' && abs(d) < 2.3 && abs(c.o - G.o) < 2.7) grabCoin(c, true);
        else if (d < -10) { placeCoin(c); }
        c.big += ((c === hover ? 1.4 : G.mode === 'collect' ? 1.12 : 1) - c.big) * ease(14, dt);
        sz = G.mode === 'title' ? 0 : c.big * clamp((95 - d) / 15, 0, 1); // no coins on the start screen
      }
      if (c.fly >= 0) {
        const far = c.from.distanceTo(hand); c.dur = c.dur && c.fly > 0 ? c.dur : clamp(far * 0.018, 0.2, 0.5);
        c.fly += dt / c.dur; const k = min(1, c.fly), kk = k * k * (3 - 2 * k);
        cx = mix(c.from.x, hand.x, kk); cy = mix(c.from.y, hand.y + 0.35, kk) + sin(k * PI) * 0.8; cz = mix(c.from.z, hand.z, kk); sz = mix(c.big, 0.55, kk); spin = k * 9;
        G.grab = max(G.grab, 0.1); G.target = c;
        if (c.fly >= 1) { c.fly = -1; c.dur = 0; banked(c, hand); sz = 0; }
      }
      put(coinMesh, i, cx, cy, cz, sz, sz, sz, 0, -G.camYaw + spin, 0);
      const k = cy / LIGHT[1]; put(coinShade, i, cx - LIGHT[0] * k, 0, cz - LIGHT[2] * k, 1.5 * sz, 1, 1.15 * sz);
    });
    coinMesh.instanceMatrix.needsUpdate = coinShade.instanceMatrix.needsUpdate = true;

    // ---------- dust, only on the dirt road ----------
    G.puffT -= dt;
    if (G.puffT <= 0 && onDirt) {
      G.puffT = 0.34 / G.speed; G.side = !G.side; const free = dust.find((d) => d.t >= d.life);
      if (free) { const sd = G.side ? 1 : -1, c = cos(G.yaw), n = sin(G.yaw), lx = sd * 0.98, lz = 1.75 + random() * 0.3; Object.assign(free, { t: 0, life: 0.75 + random() * 0.5, x: x + lx * c - lz * n, y: 0.16, z: z + lz * c + lx * n, vx: sd * (0.9 + random() * 1.9) + G.vo * 0.4, vy: 0.5 + random() * 1.0, vz: -G.speed * 0.8, size: 0.3 + random() * 0.32, r: random() * 6 }); }
    }
    dust.forEach((d, i) => {
      d.t += dt; if (d.t >= d.life) { put(dustMesh, i, 0, -9, 0, 0, 0, 0); return; }
      const k = d.t / d.life, sz = d.size * min(1, k * 5) * (0.45 + k * 1.5) * min(1, (1 - k) * 2.2); d.vz *= exp(-1.5 * dt); d.vx *= exp(-1.2 * dt); d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      put(dustMesh, i, d.x, d.y, d.z, sz, sz * 0.86, sz, d.r + k * 1.5, d.r, k);
    });
    dustMesh.instanceMatrix.needsUpdate = true;
    gold.forEach((d, i) => {
      d.t += dt; if (d.t >= d.life) { put(goldMesh, i, 0, -9, 0, 0, 0, 0); return; }
      d.vy -= 9 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const sz = d.size * min(1, (1 - d.t / d.life) * 3); put(goldMesh, i, d.x, d.y, d.z, sz, sz, sz, d.t * 7, d.t * 5, 0);
    });
    goldMesh.instanceMatrix.needsUpdate = true;

    // ---------- camera: out in front on the title, behind the ute when playing ----------
    const want2 = atan2(roadX(G.s + 16) - roadX(G.s), 16); G.camYaw += (want2 - G.camYaw) * ease(3, dt);
    G.view += ((playing ? 1 : 0) - G.view) * ease(2.6, dt); if (abs(G.view - (playing ? 1 : 0)) < 0.002) G.view = playing ? 1 : 0;
    const v = G.view, orbit = mix(PI + 0.86 + 0.1 * sin(t * 0.25), 0, v), dist = mix(10.4, 9.3, v) + sin(v * PI) * 2.5, up2 = mix(2.3, 4.7, v), follow = mix(1, FOLLOW, v);
    const ax = roadX(G.s) + follow * G.o, ca = G.camYaw + orbit; // stand here...
    camera.position.set(ax - sin(ca) * dist, up2, z + cos(ca) * dist);
    const fwd = mix(0, 7, v); look.set(ax + sin(G.camYaw) * fwd, mix(0.1, 1.15, v), z - cos(G.camYaw) * fwd); camera.lookAt(look);
    camera.updateMatrixWorld();
    world.update(G.s, camera.position, t);
    sound.motor(playing, clamp(abs(G.vo) / 8, 0, 1));
  }

  // ---------- go ----------
  world.showAll(true); step(0.016); renderer.compile(scene, camera); renderer.render(scene, camera); world.showAll(false); // warm everything up so nothing hitches later
  document.body.className = 'title'; $('loading').remove();
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame); const dt = clamp((now - last) / 1000, 0.001, 0.05); last = now;
    step(dt); renderer.render(scene, camera); stats.tick(now);
  }
  requestAnimationFrame(frame);
  const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info'), chrome = /Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);
  $('about').textContent = `${chrome ? 'Chromium ' + chrome[1] : 'browser ?'} · ${dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?'} · ${innerWidth}×${innerHeight}`;
  window.__game = { G, coins, renderer, stats, ptr, camera, step, scene }; // for testing

  // TVs hang on to old copies, so check whether a newer one has been published
  if (!window.ASSETS) fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then(({ version }) => {
    if (version !== VERSION && new URLSearchParams(location.search).get('v') !== String(version)) location.replace(`?v=${version}`);
  }).catch(() => {});
}
start();
