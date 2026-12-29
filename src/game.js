import * as THREE from 'three';
import { VERSION } from './version.js';
import { WHEELS, TRAY_SPOT, LIGHT, SHADOWS, BIG_SHADOWS } from './baked.js';
import { clay, shadowMaterial, skyMesh, unpack, geometry, makeLumpTexture, makeDentTexture, shared, lift, dip, brow, heave, CURVE, PLACES, SUN_DIR } from './clay.js';
import { buildWorld, bends, roadX, roadSlope, LOOP, ROAD, HELLO } from './world.js';
import { fork, gap, mid, laneX, hillAt, CHOOSE } from './hills.js';
import { buildGarden, GRUBS } from './garden.js';
import { buildJungle, VINES } from './jungle.js';
const DUSK = [0.36, 0.15, 0.27]; // the colour of shadows, apart from at the farm
import { makeStream, TIDE } from './stream.js';
import { buildFarm, COUNTERS, GATE, SHED, RIDES, BIG, BOUNCE } from './farm.js';
import { buildLevel, rivers, stalls, DINOS, STALLS, END } from './level.js';
import { makeRobot, KEY_AT, KEY_SIZE } from './robot.js';
import { carOf, CARS, HELMETS } from './cars.js';
import { makeGarage } from './garage.js';
import { makeKit, makePerson, splitUte, utePaint, rgb, hatOf, hatLike, HATS, HAT_MODELS, PAINTS, TOYS, JAR, FILL } from './people.js';
import { makeRide, SEATS } from './ride.js';
import { makeBaby } from './baby.js';
import { makeToys, fleece } from './toys.js';
import { saved, keep, keepNow, paintOf } from './saved.js';
import { OWN } from './coat.js';
import { makeBooth } from './booth.js';
import { makeBuilder } from './builder.js';
import { putNumber } from './numbers.js';
import { buildWeather } from './weather.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);
const asset = (name) => (window.ASSETS && window.ASSETS[name]) || `${name}?v=${VERSION}`;
const { min, max, abs, sin, cos, exp, atan2, floor, PI, hypot, random } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const mix = (a, b, t) => a + (b - a) * t;
const ease = (rate, dt) => 1 - exp(-rate * dt);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// If anything breaks on the TV, say so in the corner so it can be photographed. The first thing to break stays there, because the rest usually follow from it.
const broken = (what) => { if (!$('problem').textContent) $('problem').textContent = `problem: ${what} · v${VERSION}`; };
window.addEventListener('error', (e) => broken(e.message));
window.addEventListener('unhandledrejection', (e) => broken(e.reason && e.reason.message || e.reason));

async function start() {
  // ---------- set up the picture ----------
  const canvas = $('view');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false }); }
  catch (e) { $('loading').classList.add('no'); $('stats').textContent = `no 3D · v${VERSION} · ${navigator.userAgent}`; return; }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the clay shader does its own colour
  renderer.setPixelRatio(1); renderer.setClearColor(0xf0a868, 1); // sand, never black
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.5, 700);
  shared.uTex.value = makeLumpTexture(); shared.uDent.value = makeDentTexture(); shared.uBend.value = CURVE;

  const fetchFile = async (name) => {
    if (window.ASSETS) { if (!window.ASSETS[name]) throw new Error(name); return Uint8Array.from(atob(window.ASSETS[name].split(',')[1]), (c) => c.charCodeAt(0)).buffer; }
    for (let go = 1; ; go++) { // a TV's wifi can drop out for a moment, or go quiet halfway through a file, so have three goes at each one
      const stop = new AbortController(); let timer = 0; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), 30000); };
      try {
        alive(); const r = await fetch(asset(name), { signal: stop.signal }); if (!r.ok) throw new Error(r.status);
        const from = r.body.getReader(), parts = []; for (;;) { const { done, value } = await from.read(); if (done) break; alive(); parts.push(value); } return await new Blob(parts).arrayBuffer();
      } catch (e) { if (go === 3) throw new Error(`${name} didn't arrive (${e.message})`); } finally { clearTimeout(timer); }
      await new Promise((ok) => { setTimeout(ok, go * 1000); });
    }
  };
  const box = async (name) => unpack(await fetchFile(name)), sheet = async (name) => { const url = URL.createObjectURL(new Blob([await fetchFile(name)], { type: 'image/png' })); try { return await new THREE.TextureLoader().loadAsync(url); } catch (e) { throw new Error(`${name} can't be read`); } finally { URL.revokeObjectURL(url); } };
  const [common, green, jungle, country, shadowMap, bigShadow, greenShadow, wildShadow, farmShadow] = await Promise.all([box('models.bin'), box('garden.bin'), box('jungle.bin'), box('farm.bin'), sheet('shadows.png'), sheet('shadows2.png'), sheet('shadows3.png'), sheet('shadows4.png'), sheet('shadows5.png')]);
  const M = { ...common, ...green, ...jungle, ...country }, geo = {}; for (const k of ['coin', 'coinFar', 'puff', 'loon']) geo[k] = geometry(M[k]);
  const kit = makeKit(M); for (const k of HAT_MODELS) geo[k] = kit.get(k);
  const lands = [buildWorld(scene, M, shadowMap), buildGarden(scene, M, greenShadow), buildJungle(scene, M, wildShadow), buildFarm(scene, M, farmShadow)]; let land = lands[0]; scene.onBeforeRender = (_, __, cam) => land.focus?.(cam); // the places they can drive in
  scene.add(skyMesh()); const weather = buildWeather({ scene, M, camera, world: { get ground() { return land.ground; }, get clouds() { return land.clouds; }, rainy: (on) => land.rainy(on), foggy: (on) => land.foggy(on), snowy: (on) => { if (land.snowy) land.snowy(on); } } });

  // ---------- the ute and its passengers ----------
  const skin = clay({ lump: 0.45, freq: 0.36, round: true }), small = clay({ lump: 0.4, freq: 0.7, round: true, rider: true });
  const ute = new THREE.Group(); ute.name = 'ute'; scene.add(ute); // built in two halves, because of the shark
  const parts = splitUte(kit, M), paint = utePaint(); paint.set(saved.ute);
  const halves = [['panels', 'front'], ['tray', 'back']].map((n, i) => { const g = new THREE.Group(), shell = new THREE.Group(); shell.add(new THREE.Mesh(parts[n[0]], paint.mats[i]), new THREE.Mesh(parts[n[1]], skin)); g.add(shell); ute.add(g); return { g, shell }; }), shell = halves[1].shell;
  const wheels = WHEELS.map(([x, y, z], i) => { const hub = new THREE.Group(), w = new THREE.Mesh(kit.get('wheel'), small); hub.position.set(x, y, z); hub.add(w); halves[i < 2 ? 0 : 1].g.add(hub); return { hub, w, x, y, z, up: 0 }; });
  // The tyres ride over whatever they roll across: the fat edge of the road, and the pads and scales beside it. The ute tips a little with them, and each wheel moves up and down by itself for the rest
  const spring4 = { y: 0, pitch: 0, roll: 0 }, ground = (x, z, on) => { let h = 0; for (const k of [-0.24, 0, 0.24, on]) for (const w of [-0.11, 0.11]) h = max(h, land.under.at(k - z, x + w - roadX(k - z)) - (abs(k) === 0.24 ? 0.05 : 0)); return h; };
  const feet = [[-0.8, -1.3], [0.8, -1.3], [-0.8, 1.3], [0.8, 1.3]].map(([x, z]) => ({ x, y: 0, z, up: 0 })); // for the ones without wheels
  // On the wind turbine's tray: rock with it, with every foot flat on it. (The hills lift each dot of clay on its own, which would bend the legs, so that's taken away again here)
  const lean4 = new THREE.Matrix4(), flat4 = new THREE.Matrix4(), rock = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), sit = (fly) => {
    ute.matrixAutoUpdate = !fly || !fly.flat; if (ute.matrixAutoUpdate) return; const { x, y, z } = ute.position, k = fly.flat, d = 1.1, gx = k * (hillAt(x + d, z) - hillAt(x - d, z)) / (2 * d), gz = k * (hillAt(x, z + d) - hillAt(x, z - d)) / (2 * d);
    ute.updateMatrix(); rock.setFromUnitVectors(UP, p3.copy(UP).lerp(fly.lean, k).normalize()); lean4.makeRotationFromQuaternion(rock); ute.matrix.setPosition(0, 0, 0).premultiply(lean4).premultiply(flat4.set(1, 0, 0, 0, -gx, 1, -gz, 0, 0, 0, 1, 0, 0, 0, 0, 1)).setPosition(x, y, z); ute.matrixWorldNeedsUpdate = true;
  };
  const tread = (x, z, turned, k, dt) => {
    const wheels = car.wheels.length ? car.wheels : feet, c = cos(turned), n = sin(turned), on = G.speed * 0.045 * (cos(G.spin) < 0 ? -1 : 1); for (const w of wheels) { const h = k * ground(x + w.x * c + w.z * n, z - w.x * n + w.z * c, on); w.up += (h - w.up) * ease(h > w.up ? 30 : 12, dt); }
    let mean = 0, zm = 0, sx = 0, sxx = 0, sz = 0, szz = 0; for (const w of wheels) { mean += w.up / wheels.length; zm += w.z / wheels.length; sx += w.x * w.up; sxx += w.x * w.x; } for (const w of wheels) { sz += (w.z - zm) * w.up; szz += (w.z - zm) ** 2; } const side = sxx ? sx / sxx : 0, back = sz / szz, mid = mean - zm * back; spring4.y = mid; spring4.roll = 0.6 * side; spring4.pitch = -0.6 * back;
    if (car.wheels.length) for (const w of wheels) w.hub.position.y = w.y + clamp(w.up - mid - 0.6 * (side * w.x + back * w.z), -0.14, 0.14);
  };
  let closeUp = null, fine = false; const mateKit = { get: (n, swap) => (fine && closeUp ? closeUp : kit).get(n, swap) }; // people: smoother models, once they have arrived, for when they're seen up close
  const buddy = makePerson(mateKit, small), { root: mate, chest, head, arms } = buddy; mate.position.set(...TRAY_SPOT); shell.add(mate); // the collector, in the tray
  const DIM = [0.74, 0.7, 0.72], dim = clay({ lump: 0.4, freq: 0.7, round: true, tint: DIM, rider: true }), driver = makePerson(kit, dim, { seated: true }); // the driver always faces the road
  const toys = makeToys(kit, M, [halves[0].shell, shell]), ride = makeRide(kit); ute.add(ride.root); // presents for the ute, and the dinosaur they ride now and then
  const garage = makeGarage({ kit, M, ute, scene, fetchFile }); // everything else they can drive (each is fetched when it's picked)
  const THEUTE = { id: 'ute', c: carOf('ute'), halves, wheels, mate: TRAY_SPOT, driver: [0.44, 0.85, -0.5], mateIn: shell, driverIn: halves[0].shell, coat: paint, small: 0.82, dim: true, front: 2.8, back: 2.8, perch: [0, 1.42, -1.75], fleece: null }, DINO = { id: 'dino', c: carOf('dino'), halves: [], wheels: [], mate: SEATS.mate, driver: SEATS.driver, mateIn: ride.deck, driverIn: ride.deck, coat: ride.coat, small: 1, dim: false, front: 3, back: 3, perch: [0, 3, 1.6], fleece: null, head: ride.head, seatFor: (on) => (on === 'head' ? ride.head : ride.deck), surface: (on) => (on === 'head' ? M.dinoHead : (DINO.hide ||= ride.hide(M))) };
  DINO.fleece = new THREE.Mesh(fleece(M, ride.hide(M), { low: 1.5, n: 60, size: 1.35, keep: [SEATS.mate, SEATS.driver, [0, 2.7, 0.3, 1.0]] }), small); DINO.fleece.frustumCulled = DINO.fleece.visible = false; ride.deck.add(DINO.fleece);
  const bring = (id) => (id === 'dino' ? Promise.resolve(DINO) : id === 'ute' ? Promise.resolve(THEUTE) : garage.load(id)), quick = (id) => (id === 'dino' ? DINO : garage.made[id] || THEUTE); // quick: without waiting, for one that's already here
  let shownHat, car = THEUTE, seat = TRAY_SPOT, riding = false; const worn = () => (G.mode === 'title' ? saved.toys : G.toys); // which presents are on the ute: they start again with every drive. riding: they're in or on something other than the ute
  let flatten = () => {}; // (the robot has to be a ute again first)
  const blanket = (id) => { const c = (PAINTS.find((p) => p.id === id) || PAINTS[0]).c; ride.colour([1, 3, 5].map((i) => parseInt((id === 'rainbow' ? '#f07db0' : c).slice(i, i + 2), 16))); };
  const recolour = (id = paintOf(car.id)) => { car.coat.set(id); if (id === OWN) id = saved.ute; paint.set(id); blanket(id === ride.coat.id ? id === 'yellow' ? 'red' : 'yellow' : id); }; // the robot matches whatever it was a moment ago, and the dinosaur's blanket always shows up
  const RACE = HELMETS.map((_, i) => 'raceHelmet' + i);
  const mount = (to) => { // out of one and into another
    const c0 = to.c; flatten(); if (car.fleece) car.fleece.visible = false; car = to; G.car = to.id; G.whole = to.c.cut === undefined; G.reach = [to.front + 0.6, to.back + 0.4]; G.body = [to.front + (c0.walks && to !== DINO ? 1 : c0.nose || 0), to.back, to.wide || 1.25]; G.perch = to.perch; toys.fit(to); riding = to !== THEUTE; const c = to.c, dark = to.dim ?? c.dim; halves.forEach((h) => { h.g.visible = !riding; }); ride.root.visible = to === DINO; for (const k in garage.made) garage.made[k].root.visible = garage.made[k] === to; if (to.shadow) garage.dress(to);
    recolour(); seat = to.mate; to.mateIn.add(mate); to.driverIn.add(driver.root); mate.position.set(...seat); driver.root.position.set(...to.driver); driver.root.scale.setScalar(to.small ?? c.small); dim.uniforms.uTint.value.set(...(dark ? DIM : [1, 1, 1])); driver.open = !dark; driver.astride(c.legs ? c.legs : null); if (driver.look) heads();
  };
  function heads() { // what they have on their heads: their own hats, or race helmets in the racing car
    const { helmets } = car.c, [a, b] = (helmets || []).map((q) => kit.get('carRacerHelmet', Object.fromEntries(Object.entries(q).map(([k, h]) => [k, rgb(h)])))); geo.mine = a || hatOf(mateKit, saved.looks[0]); buddy.wear(saved.looks[0]); driver.wear(driver.look);
    if (a) RACE.forEach((n, i) => { geo[n] = geo[n + 'Far'] ||= kit.get('carRacerHelmet', { helmet1: rgb(HELMETS[i][0]), helmet2: rgb(HELMETS[i][1]) }); });
    if (a) { buddy.setHat(a, 'all'); driver.setHat(b, 'all'); } if (!G.lost && (!G.hat || G.hat === 'mine' || RACE.includes(G.hat) === !a)) G.hat = geo.mine ? 'mine' : null; shownHat = undefined;
  }
  const gateAt = () => (G.place === 3 ? GATE : HELLO); // where the welcome sign is
  const G = { stage: 'go', run: 20, hat: null, lost: false, y: 0, vy: 0, gap: 0, shock: 0, slowT: 0, slowV: 0, peek: 0, dodge: 1, wet: false, plan: { hat: 0, cut: 1 }, tally: {}, toys: [], mode: 'title', s: 20, o: 0, vo: 0, skid: 0, drift: 0, place: 0, nose: 0, tilt: 0, speed: 8, wheel: 0, steer: 0, yaw: 0, lean: 0, count: 0, grab: 0, party: 0, view: 0, time: 0, camYaw: roadSlope(20), puffT: 0, face: 0.5,
    fly: null, f: 1, turn: 0, spin: 0, look: 0, from0: 0, swing: 1, tapped: -9, whirl: 0, quake: 0, high: 0, brace: false, five: 0, bump: 0, asked: 0, roam: 0, slew: 0, bang: 0, bangWay: 1, squeal: 0, facing: 0, siren: 0, sky: null, left: 1, alt: 0, zoom: 1, roll: 1 }; // bang: how much longer the dodgem spins for. slew: how fast its tail is swinging. siren: how much longer it's on for. f: which way they're driving; -1 is back for the coins they missed. turn: how much of the turn is left. spin and look: how far round the ute and the camera have come
  mount(THEUTE);
  const polish = (on) => { on = on && !!closeUp; if (on === fine) return; fine = on; for (const k of HAT_MODELS) geo[k] = mateKit.get(k); heads(); }; // at the hat stall
  const dress = () => { driver.look = saved.looks[1]; heads(); driver.arms.forEach((a, i) => { const s = i ? 1 : -1; a.quaternion.setFromUnitVectors(V(0, -1, 0), V(-s * 0.06, -0.16, -1).normalize()); }); recolour(); toys.show(worn()); };
  dress();
  const uteShade = (() => {
    const g = new THREE.PlaneGeometry(SHADOWS.ute * 2, SHADOWS.ute * 2, 5, 5); g.rotateX(-PI / 2);
    const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 4, 0.75 + u.getY(i) / 4);
    const m = new THREE.Mesh(g, shadowMaterial(shadowMap, 0.66)); m.position.y = 0.055; m.renderOrder = -3; m.material.depthTest = false; m.frustumCulled = false; scene.add(m); return m;
  })();
  const [rideShade, botShade, babyShade] = ['ride', 'robot', 'baby'].map((name) => {
    const h = BIG_SHADOWS[name], g = new THREE.PlaneGeometry(h * 2, h * 2, 5, 5), i = Object.keys(BIG_SHADOWS).indexOf(name), u = g.attributes.uv; g.rotateX(-PI / 2); for (let j = 0; j < u.count; j++) u.setXY(j, (i % 4 + u.getX(j)) / 4, (1 - floor(i / 4) + u.getY(j)) / 2);
    const m = new THREE.Mesh(g, shadowMaterial(bigShadow, 0.66)); m.position.y = 0.055; m.renderOrder = -3; m.material.depthTest = false; m.frustumCulled = false; m.visible = false; scene.add(m); return m;
  });
  const wool = new THREE.Mesh(geometry(M.woolly), small); wool.visible = false; wool.t = 9; halves[0].shell.add(wool); THEUTE.fleece = wool; // what it wears after the shearing shed
  const gift = new THREE.Mesh(kit.get('gift'), small); gift.visible = false; ute.add(gift); // what comes out of a full coin jar
  // The robot. k: how far it has unfolded. to: which way it's going. left: how much longer it can stand. wind: how far the key has been wound up again. show: the big moment at the farm's treasure chest
  const bot = makeRobot(kit, M, paint, skin, small), B = { k: 0, to: 0, left: 0, wind: 1, rate: 1, show: -1, clicks: 0, spin: 0, dash: 0, quake: 0, five: 0, fiveT: 0, face: 0, wiggle: 0, up: false }; ute.add(bot.root); G.bot = B; Object.defineProperty(G, 'tall', { get: () => car === DINO || B.k > 0.5 });
  const tailKey = new THREE.Mesh(kit.get('key'), small); tailKey.position.set(...KEY_AT); tailKey.scale.setScalar(KEY_SIZE); tailKey.visible = false; shell.add(tailKey); const flyKey = new THREE.Mesh(tailKey.geometry, small); flyKey.visible = false; flyKey.frustumCulled = false; scene.add(flyKey);
  const embody = (on) => { // the ute's two halves are swapped for the robot's pieces, which look just the same until they start to move
    if (on === B.up) return; B.up = on; bot.root.visible = on; halves.forEach((h) => { h.g.visible = !on; }); (on ? bot.torso : shell).add(mate); (on ? bot.torso : halves[0].shell).add(driver.root); seat = on ? bot.seat : TRAY_SPOT; mate.position.set(...seat); driver.root.position.set(0.44, on ? 0.32 : 0.85, on ? -0.2 : -0.5);
    if (!on) { toys.show(worn()); for (const id of worn()) toys.pop(id); }
  };
  flatten = () => { B.k = B.to = B.dash = B.face = 0; B.show = -1; flyKey.visible = false; embody(false); };
  for (const o of [ute]) o.traverse((m) => { m.frustumCulled = false; });

  // ---------- coins, dust and gold crumbs ----------
  const SPARE = 14, SHOWN = 64, DUST = 56, GOLD = 40, DROPS = 56;
  const many = (g, mat, n) => { const m = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return m; };
  const coinMesh = many(geo.coin, clay({ lump: 0.5, freq: 0.62, glow: 0.07, rider: true }), SHOWN), coinFar = many(geo.coinFar, coinMesh.material, SHOWN), coinTiny = many(geometry(M.coinTiny), coinMesh.material, SHOWN);
  const loonMat = clay({ lump: 0.4, freq: 0.4, round: true, rider: true }), loonMesh = ['loon', 'loonFar'].flatMap((n) => [null, [150, 104, 214], [84, 156, 226]].map((c) => many(kit.get(n, c ? { pink: c } : undefined), loonMat, 6))); // clay balloons, to jump up and pop
  const dustMesh = many(geo.puff, clay({ tint: [0.80, 0.29, 0.12], lump: 0.6, freq: 0.32, glow: 0.12 }), DUST); // dust is little lumps of clay too, nothing see-through
  const goldMesh = many(geometry(M.crumb), clay({ tint: [0.93, 0.50, 0.012], lump: 0.8, freq: 0.3, glow: 0.12, rider: true }), GOLD); // pinched-off bits
  const blob = (() => { const n = 32, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const r = hypot((i % n) - 15.5, floor(i / n) - 15.5) / 15.5; d[i * 4] = 255 * clamp(1 - r, 0, 1) ** 1.3 * 1.0; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2);
  const coinShade = many(flat, shadowMaterial(blob, 0.7), SHOWN); coinShade.position.y = 0.07; coinShade.renderOrder = -3; coinShade.material.depthTest = false;
  const dropMesh = many(geometry(M.crumb), clay({ tint: [0.10, 0.31, 0.54], lump: 0.8, freq: 0.3, glow: 0.12 }), DROPS);
  const coins = [], dust = [], gold = [], drops = [];
  for (let i = 0; i < DROPS; i++) drops.push({ t: 9, life: 1 }); for (let i = 0; i < DUST; i++) dust.push({ t: 9, life: 1 }); for (let i = 0; i < GOLD; i++) gold.push({ t: 9, life: 1 });

  // ---------- where everything is ----------
  // s is the place on the looping road, run is how far we are from the start of the level
  G.hat = geo.mine ? 'mine' : null;
  const ptr = { x: 0, y: 0, seen: false }, keys = { l: 0, r: 0 };

  // High up in a plane (G.sky) everything that flies is bigger and further apart, but run and o are counted the same way, so the rest of the game needn't know. altAt: how high it flies. aside: how many metres one step to the side is
  const aside = () => (G.sky ? G.sky.wide : 1), altAt = (run, left) => G.sky.high[G.place] + (G.place === 3 ? G.sky.climb * left * smooth((run - 245) / 95) * (1 - smooth((run - 890) / 90)) : 0), coinY = (c) => (G.sky ? altAt(c.run, c.lane === -1 ? 1 : 0) + G.sky.k * c.y : c.y), lifted = (x, z) => (G.sky ? -dip(x, z, camera.position) : lift(x, z, camera.position));
  const fresh = (c) => Object.assign(c, { fly: -1, big: 1, drop: 1, pay: -1, dur: 0, wait: 0, by: 0, gone: !!c.extra }), coinS = (c) => G.s + c.run - G.run, coinX = (c) => (c.lane ? laneX(c.run, c.lane) : roadX(coinS(c))) + c.o * aside(), ours = (c) => !c.lane || !fork.lane || c.lane === fork.lane, ahead = (c) => (c.run - G.run) * G.f, high = (c) => !c.low && (c.kind === 'high' || c.kind === 'loon'); // low: for the baby dinosaur
  function layCoins() { // every coin in the level is put out at the start, so the ones you miss are still there if you go back for them
    coins.length = 0; for (let i = 0; i < SPARE; i++) coins.push(fresh({ extra: true, i, run: 0, o: 0, y: 1.35 })); if (G.mode === 'title') return; // the spare ones are for spills and rewards
    let lane = 0; const HIGH = seat[1] + 3.5, add = (run, o, y, kind) => coins.push(fresh({ i: coins.length, run, o, y, kind, lane })), clear = (a, b = a) => !!G.sky || !level.tight(a, lane) && !level.tight(b, lane) && !rivers(G).some((r) => a < r.at + 13 && b > r.at - 13) && !(G.place === 3 ? COUNTERS.filter((q) => !q.lane || q.lane === lane) : STALLS).some((r) => a < r.at + 8 && b > r.at - 8); // leave room around the river and the hat stall, and stop before the chest
    const road = (run, i) => level.coinAt(run) || 3.4 * sin(i * 0.95) + 0.9 * sin(i * 2.3); // near a creature the coins show the safe side
    for (const [on, from, to] of G.place === 3 ? [[0, 34, 208], [-1, 214, 1004], [1, 214, 1004], [0, 1012, END - 26]] : [[0, 34, END - 26]]) { lane = on; for (let run = from, i = 0, k = 0; run < to; i++) { // where the road splits in two, there are coins along both
      if (!clear(run)) { run += 3; i--; continue; } if (G.mode !== 'collect') { if (car.bucket && i % 4 === 2 && !level.busy(run, lane) && clear(run, run + 6)) { const o = 0.6 * road(run, i); [-0.15, 0.15, -0.15].forEach((h, j) => add(run + j * 2.2, o, 4.35 + h, 'high')); run += 4.4 + 15; continue; } /* up high, for the digger's arm */ add(run, road(run, i), G.sky ? 3.2 : 1.35, 'road'); run += 17; continue; }
      const what = 'ccaccl'[k % 6], own = !level.busy(run, lane) && clear(run, run + 6); k++; // c: a coin by itself. a: three overhead in an arch. l: a balloon. Near a hungry creature the collector's button is for feeding it
      if (what === 'a' && own) { [-0.2, 0.15, -0.2].forEach((h, j) => add(run + j * 2.7, 0.25 * (j - 1), HIGH + h, 'high')); run += 5.4 + 14; }
      else if (what === 'l' && own) { add(run, 0.3 * sin(i), HIGH + 1.15, 'loon'); run += 15; }
      else { add(run, (i % 2 ? 1 : -1) * (3.3 + 2.9 * abs(sin(i * 1.7))), (G.sky ? 3.2 : 1.9) + 1.7 * abs(sin(i * 2.9 + 1)), 'side'); run += 13; }
    } } if (pal.on) treats(0);
  }
  function treats(from) { // coins and low balloons out at the sides of the road, for the baby dinosaur
    for (const [lane, a, b] of G.place === 3 ? [[0, 30, 200], [-1, 262, 940], [1, 262, 940], [0, 1036, END - 30]] : [[0, 30, END - 30]]) for (let run = a, i = 0; run < b; run += 15, i++) {
      if (run < from || !G.sky && (level.tight(run, lane) || level.coinAt(run) || rivers(G).some((r) => abs(run - r.at) < 13) || (G.place === 3 ? COUNTERS.filter((q) => !q.lane || q.lane === lane) : STALLS).some((r) => abs(run - r.at) < 10) || abs(run - gateAt()) < 8 || (G.place === 3 && abs(run - BOUNCE) < 14))) continue; // plenty of room, or none at all
      const side = i % 2 ? 1 : -1, far = 4.5 + 1.3 * abs(sin(i * 1.9)), low = G.sky ? 3.2 : 1.15, put1 = (r, o, y, kind) => coins.push(fresh({ i: coins.length, run: r, o, y, kind, lane, baby: true, low: kind === 'loon' })); if (i % 3 === 1) put1(run, side * far, low + 1.85, 'loon'); else if (i % 3 === 2) { put1(run, side * (far - 0.4), low, 'road'); put1(run + (G.sky ? 5 : 2.4), side * far, low, 'road'); } else put1(run, side * far, low, 'road');
    }
  }

  // At the farm the road splits. Whichever side of the middle they're on when they get there is the way they go
  let turnabout = random() < 0.5 ? 1 : -1; function split(dt) {
    const farm = G.place === 3; fork.on = farm && G.mode !== 'title'; fork.shift = G.run - G.s; shared.uHills.value.set(farm ? (fork.on ? 2 : 1) : 0, fork.shift); if (!fork.on) { fork.m = fork.lane = 0; return; }
    const g = gap(G.run), u = fork.m * g + G.o * aside(), driven = G.mode !== 'collect'; if (G.run < CHOOSE - 14) fork.lane = 0;
    else if (G.run >= CHOOSE && G.run < 1020 && (!fork.lane || (driven && G.run < CHOOSE + 10 && u * fork.lane < -0.5))) { const was = fork.lane; fork.lane = driven && abs(u) > 0.6 ? Math.sign(u) : was || G.plan.lane; if (!was) turnabout = -fork.lane; } // turnabout: when nobody steers, they take turns
    const m = fork.m + clamp(fork.lane - fork.m, -dt / 0.6, dt / 0.6); G.o -= (m - fork.m) * g / aside(); pal.o -= (m - fork.m) * gap(pal.run) / aside(); fork.m = m;
  }

  function settle(place) { // move to the desert (0), the giant garden (1), the jungle (2) or the farm (3)
    G.place = place; bends(place); land = lands[place]; G.river = car.c.river || null; if (stream.show(place, !!G.river)) renderer.compile(scene, camera); lands.forEach((l) => { l.root.visible = l === land; }); weather.go(place); shared.uDusk.value.set(...(PLACES[place].dusk || DUSK)); dustMesh.material.uniforms.uTint.value.set(...PLACES[place].dust); for (const m of [uteShade, rideShade, botShade, babyShade, coinShade]) m.material.depthTest = place === 3; // a hill can hide them there
    const h = document.documentElement.classList; lands.forEach((l, i) => h.toggle('in' + i, i === place)); // in: where they are. go: where the place button leads
  }
  function go(mode, through = false) { // through: out of one treasure chest and into the next place, with the same hat
    const { hat, lost } = G, trip = through && G.place < lands.length - 1; { const mine = quick(saved.car); if (mine !== car) mount(mine); } if (through) { saved.place = trip ? G.place + 1 : 0; saved.found = max(saved.found, saved.place); keep(); } settle(saved.place); // the last chest leads round to the first place, and a new trip
    G.paused = false; G.mode = mode; G.stage = 'go'; document.body.className = mode; const play = mode !== 'title';
    flatten(); G.sky = (play && car.c.sky) || null; G.alt = 0; G.zoom = 0; shared.uAloft.value = G.sky ? 1 : 0; shared.uBend.value = G.sky ? 0.0008 : CURVE; shared.uUnder.value = shared.uHigh.value = 0; /* from high up, the land curves away sooner */ Object.assign(jets, { t: 0, k: 0, cool: 0, auto: 0, due: 0 }); B.wind = 1; B.dash = B.quake = B.think = 0; if (G.gift) { G.gift = null; gift.visible = false; } $('prize').className = ''; $('counter').classList.remove('full'); tip(); if (!trip) G.toys = [...saved.toys]; toys.show(worn()); // a bare ute again: the presents are there to be won
    Object.assign(G, { s: play ? 0 : 20, run: play ? 0 : 20, o: 0, vo: 0, skid: 0, drift: 0, yaw: 0, y: 0, vy: 0, gap: 0, shock: 0, slowT: 0, peek: 0, party: 0, grab: 0, nose: 0, tilt: 0, f: 1, turn: 0, spin: 0, look: 0, tapped: -9, whirl: 0, quake: 0, bump: 0, asked: 0, roam: 0, slew: 0, bang: 0, squeal: 0, siren: 6, brace: false, chestT: 0, target: null, hat: geo.mine ? 'mine' : null, lost: false, view: play ? 1 : 0, speed: play ? 2 : 8, tally: {}, plan: { hat: random() < 0.6 ? 0 : 1, cut: random() < 0.4 ? 0 : 1, bee: floor(random() * 3), grub: floor(random() * 3), lane: turnabout }, fly: null });
    if (trip) Object.assign(G, { hat, lost }); if (through) { Object.assign(G, G.sky ? { party: 1.6 } : { y: 10.5, vy: -1, party: 1.6 }); sound.drop(); } // they drop in out of the sky
    fork.m = fork.lane = 0; split(0); G.camYaw = roadSlope(G.s); if (play && G.next) weather.force(G.next); else weather.plan(play); if (G.sky && weather.S.mist) weather.force('sun'); /* you'd see nothing at all from up there */ if (weather.S.snow) dustMesh.material.uniforms.uTint.value.set(0.86, 0.90, 0.98); /* the wheels throw up snow */ if (play) { G.next = null; about(); } for (const l of [dust, gold, drops]) for (const d of l) d.t = 9; if (level) level.fresh(); act.price(0); spring.t = -1; spring.long = LONG; if (!play) { pal.player = false; joined = false; } pal.fresh(!!G.river || mode === 'both' || (play ? joined : stick.on), through);
    setCount(trip ? G.count : 0, true); layCoins(); stats.fresh(); ptr.x = 0; ptr.seen = false; ptr.steer = using !== 'pad'; hover = null; ute.visible = true; ute.scale.setScalar(G.sky ? G.sky.k : 1);
  }
  const jar = (el, n, most) => { el.style.transform = `translateY(${(100 - 96 * min(1, n / most) ** 0.9).toFixed(1)}%)`; }; // the heap of coins rises
  const purse = (d) => { saved.coins = clamp(saved.coins + d, 0, JAR); keep(); jar($('heap2'), saved.coins, JAR); }; // what they have saved up to spend on hats and costumes
  const setCount = (n, quiet) => { G.count = n; if (G.gift && G.gift.t < 1.3) n = FILL; putNumber($('count'), n); jar($('heap'), n, FILL); const c = $('counter'); c.classList.remove('bump'); void c.offsetWidth; if (n && !quiet) c.classList.add('bump'); };

  // things the level can ask for
  const act = {
    pole: (v) => car.tow.getWorldPosition(v), wash(x, z, yaw, k) { const { ring } = stream; if (!ring) return; if (!(k > 0.03)) { ring.visible = false; ring.forget(); return; } ring.visible = true; ring.position.set(x, TIDE - 0.02, z); ring.scale.y = k * (1 + 0.1 * sin(G.time * 8)); ring.lay(x, G.run - G.s - z, yaw, 0.8 + 0.2 * k, 0.4 + 0.6 * k); }, // the speedboat's rope, and the ripples round the doughnut
    under(run, x) { const s = G.s + run - G.run; return G.river ? stream.floor(x - roadX(G.s + END - G.run), run - END) : land.under.at(s, x - roadX(s)); }, // how high the road's clay is there
    travel() { choose(() => go(G.mode, true), true); }, // asked again and again until the curtain is free
    mateHead(v, exact) { head.updateWorldMatrix(true, false); v.set(0, exact ? 0 : 0.3, 0).applyMatrix4(head.matrixWorld); },
    leap(tb) { spring.t = 0; spring.got = true; spring.kind = 0; spring.long = clamp(tb + LONG / 2, LONG, 1.9); sound.hop(); act.count('jump'); }, // a big slow jump, highest in tb seconds
    hang(tb) { if (spring.t >= 0) spring.long = max(spring.long, spring.t + tb + LONG / 2); }, // stay up there until it has gone by
    bump() { G.bump = 14; G.speed = 0; G.vy = 3.4; G.y = max(G.y, 0.01); G.nose = 0.10; G.shock = 0.9; sound.boing(); }, // into something soft, and bounced back off it
    slow(v, t) { G.slowV = v; G.slowT = t; }, shove(o, v) { G.o += o; G.vo = clamp(G.vo + v, -11, 11); }, // pushed sideways by the other dodgem
    knock(v, k) { const room = max(0, level.edge(Math.sign(v)) - abs(G.o) * (G.o * v > 0 ? 1 : -1)); G.vo = clamp(v, -room * 3, room * 3); G.speed *= k; }, spinOut(way) { G.bang = 1.25; G.bangWay = way; G.shock = 0.9; act.slow(max(6.5, G.speed * 0.75), 0.4); }, hop(v) { G.vy = v; G.y = max(G.y, 0.01); },
    party(t) { G.party = t; }, count(k) { G.tally[k] = (G.tally[k] || 0) + 1; },
    stock: () => (car.c.helmets ? RACE : HAT_MODELS), // what the hat stall has for them
    price(n) { $('price').style.display = n ? '' : 'none'; putNumber($('cost'), n); },
    spill() { // a few coins fly out and land up ahead, ready to be picked up again
      const n = min(5, G.count); if (!n) { sound.oops(); return; } let k = 0; act.mateHead(p3);
      for (const c of spares(n)) { Object.assign(fresh(c), { gone: false, run: G.run + 14 + k * 5, o: clamp(G.o * 0.5 + (k % 2 ? 1 : -1) * (0.6 + random() * 2.4), -4, 4), y: 1.35, drop: 0, wait: k * 0.05, from: p3.clone() }); k++; }
      setCount(G.count - k); purse(-k); sound.oops(); sound.scatter(k);
    },
    pay(n, to) { let k = 0; act.mateHead(p3); for (const c of spares(n)) { Object.assign(fresh(c), { gone: false, pay: 0, wait: k * 0.11, from: p3.clone(), to: to.clone() }); k++; } setCount(max(0, G.count - n)); purse(-n); },
    treat(from, n, by = 0) { let k = 0; for (const c of spares(n)) { Object.assign(fresh(c), { by, gone: false, run: G.run, fly: 0, dur: 0.45 + k * 0.16, from: V(from.x + (k - (n - 1) / 2) * (by ? 0.8 : 0.5), from.y + 0.3 * (k % 2), from.z) }); if (by) pal.bite(c, c.from, G.sky ? 0.5 : 0.6, e3.set(0, -G.camYaw, 0)); k++; } }, // coins that fly straight to the collector's hand, or into the baby's mouth
    puffs(at, n) { if (G.river) { act.drops(p3.set(at.x, TIDE + 0.12, at.z), n + 2, 2.6); return; } /* out on the water nothing throws up dust */ for (const d of dust) { if (!n) break; if (d.t < d.life) continue; n--; const a = random() * 6.283; Object.assign(d, { t: 0, life: 0.7 + random() * 0.4, x: at.x + cos(a) * 0.4, y: 0.25, z: at.z + sin(a) * 0.4, vx: cos(a) * 3, vy: 0.8 + random(), vz: sin(a) * 3, size: 0.45 + random() * 0.4, r: random() * 6 }); } },
    drops(at, n, v, gentle) { for (const d of drops) { if (!n) break; if (d.t < d.life) continue; n--; const a = random() * 6.283, u = 0.4 + random() * 0.6; Object.assign(d, { t: 0, life: gentle ? 0.45 : 0.8, x: at.x, y: at.y, z: at.z, vx: cos(a) * v * u, vz: sin(a) * v * u, vy: (gentle ? 1.6 : 3) + random() * v, size: (gentle ? 0.1 : 0.16) + random() * 0.14 }); } },
    wool(on) { wool.t = on ? 0 : 9; if (car.fleece) car.fleece.visible = on; }, woolly: () => !!car.fleece && car.fleece.visible, sky: () => weather.S, mills: (v) => { if (land.windy) land.windy(v); },
    reveal() { B.show = 0; if (!saved.robot) { saved.robot = 1; keep(); } return riding ? 4.4 : SHOWN2; }, // the golden key is theirs straight away, even if they stop now
    fold() { B.show = -1; B.face = 0; shiver = 0; G.party = 0; flyKey.visible = false; if (B.up) foldUp(0.45); },
    five(side) { B.five = side; B.fiveT = 1.1; sound.clap(); }, burst: (...a) => burst(...a), hand: (v) => v.copy(palm),
    ended() { const row = $('won'); row.innerHTML = ''; G.toys.forEach((id) => { const i = TOYS.findIndex((q) => q.id === id), e = document.createElement('i'); e.style.backgroundPosition = `${(i % 7) * 100 / 6}% ${floor(i / 7) * 100}%`; row.appendChild(e); }); $('end').classList.toggle('loot', G.toys.length > 0); }, // everything they won on this trip
  };

  const FOLLOW = 0.5; // how much the camera slides across with the ute
  const pal = makeBaby(kit, { G, ute, scene, shade: babyShade, camera, coins, coinX, coinS, ours, ahead, roadX, roadSlope, gap, fork, act, sound, level: () => level, rivers, FOLLOW, END }); pal.light(LIGHT); // the second player
  const spares = (n) => { const l = coins.filter((c) => c.extra && c.fly < 0 && c.pay < 0 && c.drop >= 1); return [...l.filter((c) => c.gone), ...l.filter((c) => !c.gone && ahead(c) < -14)].slice(0, n); };
  function grabCoin(c, quiet, by = 0) { // by: 1 if it was the baby dinosaur
    if (c.gone || c.fly >= 0 || c.drop < 1) return; const s = coinS(c), y0 = coinY(c); if (high(c)) act.count('high'); if (c.kind === 'loon') { c.gone = true; at.set(coinX(c), y0, -s); burst(at, 16, 5, by ? pal.out : null); sound.pop(); act.treat(at.setY(y0 - (by ? 0.4 : 1.2) * (G.sky ? 2.3 : 1)), 2, by); act.count('pop'); if (by) pal.happy = 0.8; return; }
    c.fly = 0; c.dur = by ? 0.24 : 0; c.from = V(coinX(c), y0, -s); c.by = by; if (by) { act.count('baby'); return; } G.grab = 0.45; G.target = c; if (!quiet) sound.swipe();
  }
  // Every twenty coins the jar bursts into a present for the ute, and starts again from nothing.
  function full() {
    const all = TOYS.map((q) => q.id), off = all.filter((id) => !G.toys.includes(id)), new1 = off.filter((id) => !saved.won.includes(id)), l = new1.length && random() < 0.6 ? new1 : off.length ? off : all, id = l[floor(random() * l.length)]; // any that isn't on the ute yet, and more often one they've never had
    if (!saved.won.includes(id)) saved.won.push(id); if (!G.toys.includes(id)) G.toys.push(id); G.gift = { id, t: 0 }; setCount(max(0, G.count - FILL), true); keep(); sound.drum(); $('counter').classList.add('full'); // it's theirs straight away, even if they stop now
  }
  function stepGift(dt, t) {
    const g = G.gift; if (!g) return; const was = g.t; g.t += dt; const a = g.t, top = seat[1] + 2.65, now = (at) => was < at && a >= at;
    if (now(1.3)) { $('counter').classList.remove('full'); setCount(G.count, true); act.party(3.2); }
    gift.visible = a > 1.0 && a < 2.5; if (gift.visible) { const k = min(1, (a - 1.0) / 0.45), b = max(0, a - 1.45), sq = 0.22 * exp(-b * 6) * cos(b * 24) * (a > 1.45 ? 1 : 0), big = a > 2.25 ? 1 + (a - 2.25) * 1.6 : 1; gift.position.set(0, mix(top + 7, top, k * k), G.sky ? seat[2] : 0.6); gift.scale.set(big * (1 + sq * 0.6), big * (1 - sq), big * (1 + sq * 0.6)); gift.rotation.set(0, 0.5, a > 1.6 ? 0.13 * sin((a - 1.6) * 34) * min(1, (a - 1.6) * 2) : 0); }
    if (now(1.45)) sound.thud();
    if (now(2.5)) { gift.getWorldPosition(p3); act.burst(p3.clone(), 40, 8); sound.present(); sound.hooray(); toys.show(worn()); toys.pop(g.id); const i = TOYS.findIndex((q) => q.id === g.id); $('prize').firstElementChild.style.backgroundPosition = `${(i % 7) * 100 / 6}% ${floor(i / 7) * 100}%`; $('prize').className = 'on'; }
    if (now(2.7)) { sound.boing(); if (g.id === 'rockets') jets.due = 9; } if (a > 5.4) { $('prize').className = ''; G.gift = null; }
  }
  function banked(c, hand) {
    setCount(G.count + 1); purse(1); sound.ding(G.count - 1); c.gone = true;
    const out = c.by ? pal.out : null; burst(hand, 7, 3, out); if (G.count >= FILL && !G.gift) full(); else if (G.count % 10 === 0) { G.party = 2.2; sound.hooray(); burst(hand, 26, 6, out); }
  }
  function burst(at, n, v, out) { /* out: only this way, and keeping up, so no crumbs go through the baby dinosaur's face */ const K = G.sky ? 2.4 : 1; v *= K; for (const g of gold) { if (!n) break; if (g.t < g.life) continue; n--; const a = random() * 6.283, u = random(); g.t = 0; g.life = 0.6 + random() * 0.5; g.x = at.x; g.y = at.y; g.z = at.z; g.vx = cos(a) * v * u; g.vz = sin(a) * v * u; if (out) { const k = g.vx * out.x + g.vz * out.z; if (k < 0.5) { g.vx += out.x * (0.5 - 2 * k); g.vz += out.z * (0.5 - 2 * k); } } g.vz -= G.speed * G.f * (out ? 1 : 0.8); g.vy = 2 * K + random() * v; g.size = (0.12 + random() * 0.14) * (out ? 0.7 : 1) * K; } }

  // ---------- the remote: a pointer with one button ----------
  const nearest = () => { // which coin is under (or near) the pointer?
    let best = null, bd = 1; const p = V(), a = camera.aspect;
    for (const c of coins) {
      if (c.gone || c.fly >= 0 || c.drop < 1 || !ours(c)) continue; const d0 = ahead(c), s = coinS(c), cx = coinX(c); if (d0 > (G.sky ? 125 : weather.S.mist ? 40 : 62) || d0 < (G.sky ? 4 : -9)) continue;
      p.set(cx, coinY(c) + lifted(cx, -s), -s).project(camera); if (p.z > 1 || abs(p.x) > 1.1) continue;
      const depth = hypot(camera.position.x - cx, camera.position.z + s), size = 0.6 * (G.sky ? 2.3 : 1) / (depth * 0.4245);
      const d = hypot((p.x - ptr.x) * a, p.y - ptr.y) / max(0.17, size * 1.7);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  };
  let hover = null;
  let using = 'remote'; // what was touched last: 'remote' or 'pad'
  const wave = { t: 0, sum: 0 }, moved = (e, sure) => {
    if (echo()) return; const x = e.clientX / innerWidth * 2 - 1, y = 1 - e.clientY / innerHeight * 2;
    if (sure !== true && stick.on && ptr.steer === false && (G.mode === 'drive' || G.mode === 'both') && !builder.S.on) { // a controller is driving. The remote only has to be nudged on the sofa to move, so it must be waved about or clicked before it takes the wheel
      const now = performance.now(), far = Math.hypot(x - ptr.x, y - ptr.y); if (now - wave.t > 500) wave.sum = 0; else wave.sum += far; wave.t = now; ptr.x = x; ptr.y = y; if (menus() || G.stage !== 'go') { using = 'remote'; ptr.seen = true; return; } if (wave.sum < 1.8 || stick.t - stick.drove < 2.5) return;
    }
    using = 'remote'; ptr.x = x; ptr.y = y; ptr.seen = ptr.steer = true; keys.l = keys.r = 0;
  };
  const P = window.PointerEvent ? 'pointer' : 'mouse';
  addEventListener(P + 'move', moved, { passive: true });
  addEventListener(P + 'down', (e) => {
    moved(e, true); sound.wake(); if (builder.S.on || G.paused || echo()) return;
    if ((e.target.closest && e.target.closest('button')) || level.press(true)) return; tap('pointer');
  });
  // ---------- the collector's one button: OK or a click with the remote, or the big buttons on a controller ----------
  // If a creature is hungry it throws a snack. Pointing at a coin grabs it. Anything else is a jump, and a jump catches whatever is overhead.
  const spring = { t: -1, kind: 3, land: 9, got: false }, LONG = 0.9, TALL = 1.55;
  function tap(by) {
    if (G.mode === 'title' || G.stage !== 'go' || G.paused || builder.S.on || (G.tapBy !== by && G.time - G.tapped < 0.3)) return; G.tapped = G.time; G.tapBy = by; if (saved.robot && !riding && (G.mode !== 'collect' || by === 'driver')) { if (robotPress() || by === 'driver') return; } else if (G.mode !== 'collect' || by === 'driver') { fire(); if (!(G.fun > 0)) { G.fun = 1.6; G.roll = abs(G.vo) > 0.6 ? Math.sign(G.vo) : -G.roll; if (sound.isSiren(car.c.voice)) G.siren = G.siren > 0 ? 0 : 12; /* on, or off again */ else sound.voice(car.c.voice); } if (by === 'driver') return; } /* everything has a voice, and something funny it can do */ if ((G.mode === 'both' || G.river) && !pal.player) pal.press++; /* nobody has the second controller: the baby dinosaur jumps too */ // the TV may pass on one press twice, once as the controller and once as the remote
    if (level.feed(palm)) { G.grab = 0.35; G.target = null; return; }
    if (by === 'pointer' && G.mode === 'collect') { const c = nearest(); if (c && !high(c)) { grabCoin(c); return; } }
    if (spring.t < 0 && !(G.sky && G.mode !== 'collect')) { /* hold on tight while the plane rolls! */ spring.t = 0; spring.got = false; spring.long = LONG; spring.kind = (spring.kind + 1) % 4; sound.hop(); act.count('jump'); }
  }
  // Turning round, to go back for the coins you missed: pull the stick back, press down on the remote, or click the button. The same again to carry on
  const turnTime = () => (G.sky ? 2.4 : 1.5), lastTurn = () => END - (G.sky ? 175 : 58), missed = () => coins.some((c) => !c.gone && ours(c) && c.fly < 0 && ahead(c) < -5 && ahead(c) > -170);
  const canTurn = () => G.mode !== 'title' && G.stage === 'go' && !G.paused && !(G.turn > 0) && G.y < 0.2 && G.run < lastTurn() && !level.cutting && !level.tied && (G.f < 0 || G.run > 14);
  const askTurn = () => { if (!(G.turn > 0)) { G.asked = 1.6; tryTurn(); } }, tryTurn = () => { if (canTurn()) { const back = G.f > 0; G.asked = 0; turnRound(); G.roam = back && !missed() ? 7 : 0; } }; // asked for in the middle of a bounce, say? It turns as soon as it can. roam: turned round with nothing to go back for, so let them drive that way for a while
  function turnRound() {
    if (!canTurn()) return; G.turn = turnTime(); G.from0 = G.spin; G.swing = G.o * G.f > 0 ? 1 : -1; ptr.steer = false; ptr.x = 0; if (G.river) sound.splash(); else sound.skid(); act.count('turn'); // it swings towards the middle of the road
  }
  $('bot').onclick = () => { tap('driver'); $('bot').blur(); };
  $('turn').onclick = () => { askTurn(); $('turn').blur(); };
  // For the grown-ups: clicking the small numbers on the start screen picks what the next drive will be like, instead of waiting weeks for it
  let machine = ''; const about = () => { $('about').textContent = G.next ? `next drive: ${{ fog: 'fog', rain: 'rain', storm: 'thunderstorm', wind: 'windy', snow: 'snow' }[G.next]}` : machine; };
  $('corner').onclick = () => { if (G.mode !== 'title' || busy) return; const all = [null, 'fog', 'rain', 'storm', ...(G.place === 3 ? ['wind', 'snow'] : [])]; G.next = all[(all.indexOf(G.next || null) + 1) % all.length]; sound.wake(); sound.click(); about(); };
  const tip = () => { const on = G.mode !== 'title' && stick.on; $('tip').className = on ? 'on' : ''; G.tip = on ? 8 : 0; }; // which button pauses, for the first few seconds
  let busy = false;
  const choose = (mode, quiet) => { // a quick sandy wipe hides the jump to the start of the road
    if (busy) return; busy = true; if (!quiet) { sound.wake(); sound.click(); if (mode !== 'title') fullScreen(); } $('wipe').className = 'on';
    setTimeout(() => { if (typeof mode === 'function') mode(); else go(mode); setTimeout(() => { $('wipe').className = ''; busy = false; }, 90); }, 230);
  };
  const fullScreen = () => { try { if (!document.fullscreenElement) { const p = document.documentElement.requestFullscreen(); if (p) p.catch(() => {}); } } catch (e) { /* not available: play in the page */ } };
  $('drive').onclick = () => choose('drive'); $('collect').onclick = () => choose('collect'); $('both').onclick = () => choose('both'); $('build').onclick = $('me').onclick = () => choose(() => builder.open(G.mode === 'drive' ? 1 : 0)); $('home').onclick = () => choose('title'); $('again').onclick = () => { if (level.choosing) choose(G.mode); else level.poke(); }; $('next').onclick = () => { if (!level.choosing || busy) { level.poke(); return; } sound.click(); level.dive(); $('next').blur(); };
  lands.forEach((l, i) => { $('to' + i).onclick = () => { if (i === G.place) { sound.wake(); sound.boing(); G.party = 1.2; } else choose(() => { saved.place = i; saved.found = max(saved.found, i); keep(); go('title'); }); }; }); // any place you like, right from the start
  $('pads').onclick = () => { sound.wake(); sound.click(); setTimeout(() => { location.href = `pads.html?v=${VERSION}`; }, 150); };
  // ---------- the garage ---------- a screen full of things to drive. Everything is fetched the first time the door goes up
  const yard = { on: false }, spot = (i) => `${(i % 7) * 100 / 6}% ${floor(i / 7) * 100 / 3}%, center` /* its place in the picture of all of them */, stalled = CARS.map((c, i) => { const b = document.createElement('button'), e = document.createElement('i'); b.className = 'tile'; b.setAttribute('aria-label', c.name); e.style.backgroundPosition = spot(i); b.appendChild(e); b.onclick = () => pickCar(c.id, b); $('garage').insertBefore(b, $('shut')); return b; });
  const parked = () => { stalled.forEach((b, j) => b.classList.toggle('on', CARS[j].id === saved.car)); portrait($('cars').lastElementChild, saved.car); };
  // Pictures of what they drive, in its new colours if it has been painted
  const booth = makeBooth(renderer), shots = new Map(), photograph = (it, list, turn) => { const id = it.coat.id, saw = [mate, driver.root, gift, wool, it.fleece, bot.root, ...Object.values(toys.all).map((a) => a.seat)].filter(Boolean); if (it.move) it.move(0.5, 1, { speed: 0, steer: 0, lean: 0, up: 0, look: null, dive: 0, fun: 0 }); else if (it === DINO) for (let i = 0; i < 60; i++) ride.step(0.05, 1, { speed: 0, steer: 0, up: 0, look: null }); const done = booth({ things: it === THEUTE ? halves.map((h) => h.g) : it === DINO ? [ride.root] : [it.root], hide: saw, list, turn, set: (p) => it.coat.set(p) }); it.coat.set(id); return done; };
  function portrait(e, id = saved.car, p = paintOf(id)) { // e: the picture on a button
    const i = max(0, CARS.findIndex((c) => c.id === id)), k = id + p, show = (c) => { let mine = e.firstChild; if (!mine) { mine = document.createElement('canvas'); [mine.width, mine.height] = [c.width, c.height]; e.appendChild(mine); } const g = mine.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(c, 0, 0); e.classList.add('snapped'); };
    e.style.backgroundPosition = spot(i); e.dataset.of = k; e.classList.remove('snapped'); if (p === OWN || (id === 'ute' && p === 'teal')) return; const it = quick(id); if (shots.has(k)) return show(shots.get(k)); if (it.id !== id) return;
    photograph(it, [p], -0.86).then( /* facing the same way as the others in the garage */([c]) => { shots.set(k, c); if (e.dataset.of === k) show(c); }, () => {});
  }
  const door = (up) => { yard.on = up; document.body.classList.toggle('garage', up); if (document.activeElement) document.activeElement.blur(); if (up) { hush(); parked(); if (!yard.all) yard.all = CARS.reduce((p, c) => p.then(() => bring(c.id)).catch(() => {}), Promise.resolve()); } }; // everything in the garage is shown in its own colours. Whatever colour they last painted it is waiting on the next screen
  async function pickCar(id, tile) {
    if (busy || yard.wait) return; yard.wait = true; sound.wake(); sound.click(); sound.voice(carOf(id).voice); tile.classList.remove('picked'); void tile.offsetWidth; tile.classList.add('picked'); stalled.forEach((b) => b.classList.toggle('on', b === tile));
    try { await Promise.all([bring(id), new Promise((ok) => { setTimeout(ok, 750); })]); saved.car = id; keep(); choose(() => { door(false); go('title'); yard.fresh = true; builder.open(2); }, true); } catch (e) { sound.thud(); parked(); } yard.wait = false; // couldn't fetch it: stay here
  }
  $('cars').onclick = () => { sound.wake(); sound.shutter(); choose(() => door(true), true); }; $('shut').onclick = () => choose(() => door(false)); parked();
  const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, menus = () => builder.S.on || G.paused || G.mode === 'title' || G.stage === 'end';
  const hush = () => { sound.siren(null, 0); sound.jets(0); sound.motor(false, 0); sound.rain(0); sound.buzz(0); sound.wind(0); };
  const pause = (on) => { if (on === !!G.paused || (on && (busy || builder.S.on || G.mode === 'title' || G.stage === 'end'))) return; G.paused = on; document.body.classList.toggle('paused', on); if (on) { hush(); keys.l = keys.r = 0; } else { ptr.seen = false; ptr.steer = using !== 'pad'; if (document.activeElement) document.activeElement.blur(); } sound.click(); };
  $('onward').onclick = () => pause(false); $('home3').onclick = () => choose('title'); $('halt').onclick = () => pause(true); $('me3').onclick = $('me').onclick;
  addEventListener('keydown', (e) => { // arrow buttons work too, as a backup
    if (echo()) { e.preventDefault(); return; } const d = DIRS[e.key]; if (e.key === 'Enter' && !menus() && !(document.activeElement && document.activeElement.closest('button')) && !e.repeat) { e.preventDefault(); if (!level.press(false)) tap('key'); return; } if (!d) return;
    if (d[1] > 0 && !menus() && !e.repeat && !(stick.on && abs(stick.y) > 0.3)) askTurn(); e.preventDefault(); if (menus()) { using = 'pad'; if (!e.repeat) nav(...d); return; } if (!d[0] || (stick.on && performance.now() - stick.at < 1500)) return; /* that's the TV passing on what the controller has already said */ keys.t = performance.now(); if (d[0] < 0) keys.l = 1; else keys.r = 1; if (!e.repeat) level.pick(d[0]);
  });
  function nav(dx, dy) { // the nearest button in that direction
    const at = document.activeElement, all = [...document.querySelectorAll('button')].filter((b) => b.offsetWidth && getComputedStyle(b).visibility !== 'hidden'), mid = (b) => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    if (!all.includes(at)) { const first = yard.on ? stalled.find((b) => b.classList.contains('on')) : builder.S.on ? $('shelf').querySelector('.on') || $('shelf').firstChild : G.paused ? $('onward') : G.stage === 'end' ? $('next') : dx > 0 ? $('collect') : $('drive'); first.focus({ focusVisible: true }); return; }
    const [x, y] = mid(at); let best = null, bd = 1e9; for (const b of all) { if (b === at) continue; const [u, v] = mid(b), f = (u - x) * dx + (v - y) * dy, s = abs((u - x) * dy) + abs((v - y) * dx); if (f < 8 || s > f * 2.2) continue; const d = f * (s < (dx ? at.offsetHeight : at.offsetWidth) * 0.4 ? 0.4 : 1) + s * 1.8; /* straight across beats a nearer one off to the side */ if (d < bd) { bd = d; best = b; } } if (best) { best.focus({ focusVisible: true }); sound.swipe(); }
  }

  // ---------- a game controller, if there is one: one stick, one button ----------
  // In the menus a ring shows what's chosen. It appears when someone uses the controller, and goes when the remote moves.
  const stick = { x: 0, y: 0, tilt: 0, on: false, down: false, side: 0, wait: 0, back: false, again: 0, lead: null, gone: 0, t: 0, last: 0, kid: 0, used: -99, hold: 0, told: false, boss: null, lost: 0, drove: -99, two: false, at: -1e9, pull: 0 }; // lead: which controller steers, when there are two of them. pull: how long the stick has been held back
  const chosen = () => { const b = document.activeElement && document.activeElement.closest('button'); return b && b.offsetWidth && getComputedStyle(b).visibility !== 'hidden' ? b : null; };
  let lit = false; const ring = () => { const on = using === 'pad' && menus(); if (on !== lit) { lit = on; document.documentElement.classList.toggle('steer', on); } if (on && !busy && !chosen()) { const b = yard.on ? stalled.find((q) => q.classList.contains('on')) : builder.S.on ? $('shelf').querySelector('.on') || $('shelf').firstChild : G.paused ? $('onward') : G.stage === 'end' ? $('next') : $('drive'); if (b) b.focus({ focusVisible: true }); } };
  // A TV can lose a controller for a moment, and then it may come back under a new number, while the old number stays on the list as if nothing had happened.
  // So keep notes on each one: when it turned up, and when it last did anything. One that turns up and gets used, while an older one has gone dead, is that older one come back
  const notes = new Map(), alive = (l, i) => (i === null || i === undefined ? undefined : l.find((q) => q.i === i));
  // A worn stick doesn't come back quite to the middle, and then the ute keeps pulling to one side. If it sits still, a little way off, that's its middle
  function worn2(q, dt) {
    const m = q.n.mid || (q.n.mid = { v: [0, 0], at: [0, 0], t: [0, 0] }); ['x', 'y'].forEach((k, i) => {
      const v = q[k]; if (abs(v) > 0.3 || abs(v - m.at[i]) > 0.03) { m.at[i] = v; m.t[i] = 0; } else if ((m.t[i] += dt) > 1.6) m.v[i] += (m.at[i] - m.v[i]) * ease(3, dt); const r = m.v[i]; if (abs(v) < 1) q[k] = clamp((v - r) / (1 - r * Math.sign(v - r)), -1, 1);
    });
  }
  function roll(all, play) { // returns the controllers that count
    const t = stick.t; for (const i of notes.keys()) if (!alive(all, i)) notes.delete(i);
    const give = (q, z) => { const n = notes.get(z.i); n.ghost = true; n.was = z.i === stick.lead ? 'lead' : z.i === pal.pad ? 'pal' : ''; if (n.was === 'lead') { stick.lead = q.i; stick.used = t; if (pal.pad === q.i) pal.pad = null; } else if (n.was) pal.pad = q.i; stick.lost++; };
    for (const q of all) {
      let sum = 0; for (const a of q.q.axes) sum = sum * 1.37 + a; for (const b of q.q.buttons) sum = sum * 1.37 + b.value + (b.pressed ? 1 : 0); let n = notes.get(q.i); if (!n) notes.set(q.i, n = { born: t, at: t, sum, ghost: false, was: '', push: q.push }); q.n = n; q.held = q.push || q.back || abs(q.x) > 0.5 || abs(q.y) > 0.5; q.fresh = q.push && !n.push; n.push = q.push;
      if (sum !== n.sum) { n.sum = sum; n.at = t; if (n.ghost && q.held) { n.ghost = false; if (n.was === 'lead') { if (pal.pad === null) pal.pad = stick.lead; stick.lead = q.i; } else if (n.was === 'pal') pal.pad = q.i; } } // it wasn't dead after all: it gets its old job back
    }
    const l = all.filter((q) => !q.n.ghost); if (pal.pad === null || alive(l, pal.pad)) stick.kid = t; else if (t - stick.kid > 10) pal.pad = null; /* the baby dinosaur's controller has been away for a while: don't keep its number for it */ if (play && !alive(l, stick.lead) && !alive(l, pal.pad) && stick.lead !== null && stick.gone > 1) { stick.lead = pal.pad = null; pal.player = false; } // both have gone: whoever comes back and presses first drives
    for (const q of l) { if (!q.held || q.n.ghost) continue;
      for (const z of l) if (z !== q && !z.n.ghost && z.held && z.n.at < q.n.born) give(q, z); // stuck with something held down
      if (!play || stick.lead === null || q.i === stick.lead || q.i === pal.pad) continue; const lead = alive(l, stick.lead), small = alive(l, pal.pad), dead = (z) => z && !z.n.ghost && z.n.at < q.n.born && z.n.at > q.n.born - 25;
      if (!lead) { if (pal.pad !== null || !q.n.born) { stick.lead = q.i; stick.used = t; } } else if (pal.pad !== null && !small) pal.pad = q.i; else if (dead(lead) || dead(small)) { if (t - q.n.born < 1.2) q.n.soon = true; else give(q, dead(lead) ? lead : small); }
    }
    for (const q of l) if (q.n.soon && (t - q.n.born > 1.2 || q.i === stick.lead || q.i === pal.pad)) q.n.soon = false; return l.filter((q) => !q.n.ghost);
  }
  function readPad(dt) {
    stick.t += dt; ring(); if ((stick.wait -= dt) > 0) return; let l = []; const play = G.mode !== 'title' && !builder.S.on, gap = stick.t - stick.last; stick.last = stick.t; let x = 0, y = 0, down = false, back = false;
    try { for (const q of navigator.getGamepads ? navigator.getGamepads() : []) if (q && q.connected && q.axes.length > 1 && q.buttons.length) {
      const b = (i) => !!(q.buttons[i] && q.buttons[i].pressed), u = (b(15) ? 1 : 0) - (b(14) ? 1 : 0) || q.axes[0], v = (b(13) ? 1 : 0) - (b(12) ? 1 : 0) || q.axes[1]; // the cross pad counts as the stick
      l.push({ q, i: q.index, x: u, y: v, push: b(0) || b(1) || b(2) || b(3), back: b(8) || b(9) || b(16) || b(17) || (b(4) && b(5)), menu: b(8) || b(9) || b(16) || b(17) }); /* back: any of the small buttons in the middle, or both shoulder buttons */
    } l = roll(l, play); for (const q of l) worn2(q, gap); } catch (e) { l = []; }
    if (!!l.length !== stick.on) { stick.on = !!l.length; document.documentElement.classList.toggle('pad', stick.on); tip(); if (G.mode === 'title') pal.fresh(stick.on); } if (l.length > 1 !== stick.two) { stick.two = l.length > 1; document.documentElement.classList.toggle('duo', stick.two); }
    // Two controllers: whoever starts the game drives, and the other one is the baby dinosaur. (If the driver's controller goes flat, the other one takes over after a while)
    if (stick.lead !== null && !alive(l, stick.lead)) { if (!G.paused) stick.gone += gap; if (stick.gone > 1 && play && !stick.told && stick.t - stick.used < 25) { pause(true); if (G.paused) { stick.told = true; stick.lost++; using = 'pad'; } } if (stick.gone > 15) { stick.lead = pal.pad = null; pal.player = false; } } else { stick.gone = 0; stick.told = false; } // the driver's controller has dropped out: wait for it
    for (const q of l) { const used = q.push || abs(q.x) > 0.5 || abs(q.y) > 0.5; if (used) stick.at = performance.now(); if (play ? stick.lead === null && (menus() ? q.push : used) && q.i !== pal.pad : q.fresh) stick.lead = q.i; if (used && q.i === stick.lead) stick.used = stick.t; }
    if (!menus()) stick.boss = null; let small = null; const lead = alive(l, stick.lead); for (const q of l) {
      if (play && stick.lead !== null && q.i !== stick.lead && !(menus() && (!lead || q.i === stick.boss))) { if (q.n.soon) { back = back || q.menu; continue; } if (!small || q.i === pal.pad) small = q; continue; } if (abs(q.x) > abs(x)) x = q.x; if (abs(q.y) > abs(y)) y = q.y; down = down || q.push; back = back || q.back; }
    stick.rx = stick.ry = 0; for (const q of l) if (q !== small && q.q.mapping === 'standard') { const [, , a = 0, b = 0] = q.q.axes; if (abs(a) > abs(stick.rx)) stick.rx = a; if (abs(b) > abs(stick.ry)) stick.ry = b; } // the other stick, for the digger's arm
    if (small && small.menu && !menus()) { if ((stick.hold += gap) > 0.8) { pause(true); if (G.paused) { stick.boss = small.i; stick.back = back = true; using = 'pad'; } } } else stick.hold = 0; // any controller can pause: the baby dinosaur's has to hold the button down for a moment
    second(small); if (!l.length) { stick.wait = 0.5; stick.x = stick.y = 0; return; } stick.y = y;
    const was = using === 'pad'; if (down || back || abs(x) > 0.5 || abs(y) > 0.5) using = 'pad';
    stick.x = abs(x) < 0.18 ? 0 : (x - 0.18 * Math.sign(x)) / 0.82; if (stick.x) stick.drove = stick.t; const v = abs(y) > abs(x) && abs(y) > 0.6 ? Math.sign(y) : 0, side = v ? 0 : x > 0.6 ? 1 : x < -0.6 ? -1 : 0;
    let move = (side || v) && (side !== stick.side || v !== stick.tilt); if (move) stick.again = 0.45; else if ((side || v) && menus() && (stick.again -= dt) <= 0) { stick.again = 0.17; move = true; } // hold it over to keep going
    if (move) { if (menus()) { if (was && chosen()) nav(side, v); } else if (side && G.stage !== 'go') level.pick(side); } stick.side = side; stick.tilt = v;
    if (y > 0.5 && y > abs(x) * 0.85 && !menus()) { const was = stick.pull; stick.pull += dt; if (was < 0.13 && stick.pull >= 0.13) askTurn(); } else if (y < 0.35) stick.pull = 0; // pull it back for a moment. It needn't be straight, or all the way: small thumbs
    if (down && !stick.down) { sound.wake(); if (menus()) { const b = chosen(); if (b && lit) b.click(); } else if (!level.press(false)) tap('pad'); } stick.down = down; // the first press only shows the ring
    if (back && !stick.back) { if (yard.on) $('shut').click(); else if (builder.S.on) $('done').click(); else if (G.stage === 'end') choose('title'); else pause(!G.paused); } stick.back = back; // pause, and carry on
    ring();
  }
  // The second controller is for small hands: either stick runs the baby dinosaur about, every button makes it jump, holding R1 keeps it flying, and holding L1 is a pogo stick
  const R1 = 5, L1 = 4; // L1: the pogo stick
  let joined = false, held = 0; function second(p) {
    if (!p) { pal.x = pal.y = 0; pal.wing = pal.spring = false; held = 0; return; } const [x, y] = [0, 1].map((i) => { const a = i ? p.y : p.x, b = p.q.axes[i + 2] || 0, v = abs(b) > abs(a) ? b : a; return abs(v) < 0.18 ? 0 : clamp(v * 1.15, -1, 1); });
    let now = 0, fresh = 0; p.q.buttons.forEach((b, i) => { if (i > 11 && i < 16) return; if (b && (b.pressed || b.value > 0.4)) { now |= 1 << i; if (!(held & 1 << i) && ((i !== R1 && i !== L1) || (pal.h < 0.05 && !pal.hops) || pal.swim > 0.5)) fresh = 1; } }); held = now; if (G.paused || busy) { pal.x = pal.y = 0; pal.wing = pal.spring = false; return; } pal.wing = !!(now & 1 << R1); pal.spring = !!(now & 1 << L1);
    pal.x = x; pal.y = y; if (!fresh && !pal.wing && !pal.spring && abs(x) < 0.5 && abs(y) < 0.5) return; sound.wake(); pal.pad = p.i; const old = pal.on; if (!old && G.stage !== 'go') return; pal.player = true; if (!old) { joined = true; treats(G.run + 45); pal.join(); } else pal.press = min(2, pal.press + fresh);
  }
  const echo = () => stick.two && G.mode !== 'title' && !builder.S.on && performance.now() - stick.at < 1500; // some TVs pass a controller on as arrow keys too, and then the second one would steer the ute
  $('swap').onclick = () => { const l = [...navigator.getGamepads()].filter((q) => q && q.connected && q.index !== stick.lead && !(notes.get(q.index) || {}).ghost), o = l.find((q) => q.index === pal.pad) || l[0]; if (o) { pal.pad = stick.lead; stick.lead = o.index; if (pal.on) pal.player = true; } pause(false); }; // the driver and the baby dinosaur change places
  addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft') keys.l = 0; if (e.key === 'ArrowRight') keys.r = 0; });
  addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------- frame rate, and drawing smaller if the TV needs it ----------
  const SIZES = [720, 810, 900, 990, 1080], SCREENS = [24, 25, 30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165];
  const forced = +(new URLSearchParams(location.search).get('q')) || 0; let studio = false; // studio: the dressing-up screen is open
  const stats = {
    size: SIZES.length - 1, good: 0, need: 4, wait: 30, hold: 0, slow: 0, sum: 0, trial: null, n: 0, t0: 0, last: 0, low: 0, skip: 2, fps: 0, hz: 60, work: 0, gaps: [],
    away: 0, rest() { this.n = this.t0 = this.work = 0; this.gaps.length = 0; this.skip = 2; }, // after an interruption: don't count it as a slow second
    fresh() { this.low = 0; this.skip = 2; this.slow = this.sum = 0; if (this.trial) { this.size = this.trial.from; this.trial = null; resize(); } },
    to(size) { this.size = size; this.slow = this.sum = this.good = 0; this.skip = 1; resize(); },
    tick(now, work = 0) {
      if (!this.t0) { this.t0 = this.last = now; return; } if (now - this.last > 400) { if (!document.hidden && G.mode !== 'title' && G.run > 2) this.away++; this.rest(); this.t0 = this.last = now; return; } this.gaps.push(now - this.last); this.last = now; this.work += work; this.n++; const d = now - this.t0; if (d < 1000) return; stayUp();
      this.fps = this.n * 1000 / d; const each = this.work / this.n, g = this.gaps.sort((a, b) => a - b), beat = 1000 / g[floor(g.length * 0.25)], near = SCREENS.find((h) => abs(h - beat) < h * 0.03); this.hz = near || Math.round(beat); // how often the screen itself changes
      this.n = 0; this.t0 = now; this.work = 0; this.gaps.length = 0;
      if (this.skip > 0) this.skip--; else { if (!this.low || this.fps < this.low) this.low = this.fps; if (!forced && !studio) this.judge(this.fps); }
      $('stats').textContent = `${Math.round(this.fps)} fps${this.low ? ` · lowest ${Math.round(this.low)}` : ''} · ${canvas.height}p · screen ${this.hz} · work ${each.toFixed(1)} · v${VERSION}${this.sound ? ` · sound restarted ${this.sound}` : ''}${stick.lost ? ` · controller lost ${stick.lost}` : ''}${this.away ? ` · interrupted ${this.away}` : ''}`;
    },
    judge(fps) { // two slow seconds: try a smaller picture, but only keep it if it really does run faster
      this.hold--; const top = this.hz >= 48 && this.hz < 60 ? this.hz : 60; // some TVs show 50 pictures a second, and then 50 is full speed
      if (this.trial) {
        const q = this.trial; q.sum += fps; if (++q.n < 2) return; this.trial = null;
        if (q.sum / 2 > q.before + 2.5) { this.need = min(90, this.need * 4); this.good = 0; } else { this.hold = this.wait; this.wait = min(600, this.wait * 4); this.to(q.from); }
      } else if (fps < top * 0.9) { this.good = 0; this.sum += fps; if (++this.slow >= 2 && this.size > 0 && this.hold <= 0) { this.trial = { from: this.size, before: this.sum / this.slow, n: 0, sum: 0 }; this.to(max(0, this.size - (this.size === SIZES.length - 1 ? 2 : 1))); } }
      else { this.slow = this.sum = 0; if (fps > top * 0.95 && ++this.good >= this.need && this.size < SIZES.length - 1) this.to(this.size + 1); }
    },
  };
  function resize() {
    const a = innerWidth / innerHeight, full = Math.round(innerHeight * (devicePixelRatio || 1)), h = forced || min(studio ? 1440 : SIZES[stats.size], full);
    renderer.setSize(Math.round(h * a), h, false); camera.aspect = a; camera.fov = a < 1.4 ? 62 : 46; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();
  // The TV may put its own screen saver up in the middle of a game, because it only counts the remote as somebody being there. Ask it not to, and carry on neatly if it does anyway
  let awake = null; function stayUp() { const want = G.mode !== 'title' && !document.hidden; try { if (want && !awake && navigator.wakeLock) { awake = 'asked'; navigator.wakeLock.request('screen').then((l) => { awake = l; l.addEventListener('release', () => { awake = null; }); if (G.mode === 'title') l.release(); }, () => { awake = 'no'; }); } else if (!want && awake && awake.release) awake.release(); } catch (e) { awake = 'no'; } }
  document.addEventListener('visibilitychange', () => { sound.sleep(document.hidden); if (document.hidden) { stats.away++; if (awake === 'no') awake = null; } else stayUp(); stats.rest(); });

  const near = { get: (n, swap, hat) => (closeUp || kit).get(n, swap, hat) }; // people: smoother models, once they have arrived
  const builder = makeBuilder({ kit, near, blob, ute, toys, worn, recolour, portrait, ride: () => car, photos: (list) => photograph(car, list), onCoins: () => purse(0),
    shadow: () => { const at = Object.keys(BIG_SHADOWS).indexOf('ride'); return car === THEUTE ? { map: shadowMap, half: SHADOWS.ute, cell: [0, 1, 0.25, -0.25] } : car === DINO ? { map: bigShadow, half: BIG_SHADOWS.ride, cell: [at % 4 / 4, 1 - floor(at / 4) / 2, 0.25, -0.5] } : { map: car.shadow, half: car.c.shade, cell: [0, 0, 1, 1] }; },
    pose: (dt, t, party) => { const s = { speed: 0, steer: 0, lean: 0, up: 0, brace: false, shock: false, party, look: null, dive: 0, low: false, fun: 0 }; if (car === THEUTE) return; if (car === DINO) { ride.root.rotation.z = ride.root.position.y = 0; ride.step(dt, t, s); return; } car.root.rotation.z = 0; for (const h of car.halves) { h.shell.rotation.set(0, 0, 0); h.shell.position.y = (car.c.float || 0) * (1 + 0.35 * sin(t * 2.3)); } car.move(dt, t, s); },
    onDone: () => choose(() => {
    const was = builder.S.hatWas, l = saved.looks[0]; builder.close(); studio = false; if (easel) { easel.dispose(); easel = null; } stats.fresh(); resize(); dress(); const now = l.hat + l.dye; // a new hat from the wardrobe counts, even if the dinosaur ate the last one
    if (G.mode === 'title' || !G.lost ? G.hat === 'mine' || !G.hat || now !== was : now !== was) { G.hat = geo.mine ? 'mine' : null; G.lost = false; level.skipShop(); } setCount(G.count, true); if (car !== quick(saved.car)) mount(quick(saved.car)); if (G.paused) { step(0.0001); hush(); } ptr.seen = false; keys.l = keys.r = 0; last = performance.now(); parked(); if (yard.fresh) { yard.fresh = false; G.party = 1.6; G.fun = 1.6; }
  }) });
  // The dressing-up screen is painted into its own picture, which keeps four samples of every dot until everything is finished,
  // and is then copied to the screen. Painting straight to the screen lets the TV smooth edges halfway through, which made the ute's edges flash white.
  let easel = null; const copy = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { map: { value: null } }, vertexShader: 'varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }' })); copy.frustumCulled = false;
  builder.paint = () => {
    const w = canvas.width, h = canvas.height; if (!easel) { easel = new THREE.WebGLRenderTarget(w, h, { samples: 4, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); renderer.properties.get(easel).__useRenderToTexture = false; } else if (easel.width !== w || easel.height !== h) easel.setSize(w, h);
    renderer.setRenderTarget(easel); renderer.render(builder.scene, builder.camera); renderer.setRenderTarget(null); copy.material.uniforms.map.value = easel.texture; renderer.render(copy, builder.camera);
  };
  const opened = builder.open; builder.open = (w) => { builder.S.hatWas = saved.looks[0].hat + saved.looks[0].dye; hush(); weather.clear(); shared.uHeave.value.set(0, 0, 0, 0); shared.uHills.value.set(0, 0); shared.uAloft.value = shared.uUnder.value = shared.uHigh.value = 0; shared.uBend.value = CURVE; shared.uDusk.value.set(...DUSK); shared.uSunDir.value.copy(SUN_DIR); flatten(); if (car !== quick(saved.car)) mount(quick(saved.car)); rideShade.visible = botShade.visible = garage.shade.visible = false; opened(w); studio = true; stats.fresh(); resize(); };
  const stream = makeStream(scene, lands, { X: (run) => roadX(G.s + run - G.run), Z: (run) => -(G.s + run - G.run) }); // the road turns into a river for the speedboat
  const level = buildLevel({ scene, M, geo, bigShadow, greenShadow, wildShadow, farmShadow, blob, G, ptr, camera, act });

  // ---------- one tick of the game ----------
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e3 = new THREE.Euler(), p3 = V(), s3 = V(), palm = V(), dir = V(), DOWN = V(0, -1, 0), look = V(), camAt = V(), camLook = V(), at = V();
  const put = (mesh, i, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { mesh.setMatrixAt(i, m4.compose(p3.set(x, y, z), q.setFromEuler(e3.set(rx, ry, rz)), s3.set(sx, sy, sz))); };
  // Into the treasure chest: up on its back wheels, over the edge nose first, stuck halfway with a wriggle, then in it plops. Always its real size
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const dive = (k) => { const w = clamp((k - 0.60) / 0.20, 0, 1), stuck = sin(w * PI);
    return { along: smooth(k / 0.46), y: k < 0.30 ? 5.7 * sin(k / 0.30 * PI / 2) : k < 0.60 ? mix(5.7, 2.3, ((k - 0.30) / 0.30) ** 2) : k < 0.80 ? 2.3 + 0.10 * sin(w * 38) * stuck : mix(2.3, -5.2, ((k - 0.80) / 0.20) ** 2),
      pitch: k < 0.14 ? 0.5 * smooth(k / 0.14) : mix(0.5, -PI / 2, smooth((k - 0.14) / 0.38)), roll: 0.13 * sin(w * 32) * stuck }; };

  const swoop = (k, from) => { const K = G.sky.k, w = clamp((k - 0.60) / 0.18, 0, 1), stuck = sin(w * PI), top = 37, rim = 20.5; // the same for a jumbo jet: up it soars, tips over, and down it goes with its wings folded back
    return { along: smooth(k / 0.50), y: k < 0.34 ? mix(from, top, sin(k / 0.34 * PI / 2)) : k < 0.60 ? mix(top, rim, ((k - 0.34) / 0.26) ** 2) : k < 0.78 ? rim + 0.35 * sin(w * 30) * stuck : mix(rim, -9.4 * K, ((k - 0.78) / 0.22) ** 2),
      pitch: k < 0.16 ? 0.32 * smooth(k / 0.16) : mix(0.32, -PI / 2, smooth((k - 0.16) / 0.40)), roll: 0.06 * sin(w * 26) * stuck }; };

  // ---------- the robot ----------
  const noRoom = (run) => { // under a roof or a sign, at the hat stall, by the turbine they can ride, and at the treasure, it's a ute
    const near = (at, a, b) => run > at - a && run < at + b; return run > END - 62 || near(gateAt(), 24, 4) || (G.place === 3 && (near(SHED, 28, 14) || RIDES.some((q) => q.lane === fork.lane && near(q.at, 38, 10)))) || (G.lost && stalls(G).some((q) => near(q.at, 34, 6))); };
  const canStand = () => !!saved.robot && !riding && !B.up && B.wind >= 1 && G.mode !== 'title' && G.stage === 'go' && !(G.turn > 0) && !level.cutting && !level.tied && !G.fly && G.y < 0.3 && G.run > 6 && [0, 15, 30, 45].every((d) => !noRoom(G.run + d * G.f));
  function standUp(rate = 1.25) {
    embody(true); Object.assign(B, { to: 1, k: 0, rate, wind: 0, left: G.mode === 'collect' ? 8 : 14, clicks: 0 }); if (G.stage === 'go') { G.vy = 2.8; G.y = max(G.y, 0.01); } sound.unfold(true); act.count('robot'); if (wool.visible) { act.wool(false); act.puffs(ute.position, 12); }
    ute.getWorldPosition(at); act.burst(at.setY(at.y + 1.4).clone(), 22, 6);
  }
  const foldUp = (rate = 0.95) => { if (!B.to) return; B.to = 0; B.rate = rate; sound.unfold(false); };
  const roof = () => (G.place === 2 ? VINES.some((v) => { const d = abs(v - G.s) % LOOP; return min(d, LOOP - d) < 17; }) : G.place === 3 && fork.lane === 1 && abs(BIG.at - G.run) < 24); // vines, or a very big tummy: just a little hop
  const leapUp = (v) => { if (G.y > 0.02) return; G.vy = roof() ? min(v, 4.6) : v; G.y = 0.01; sound.boing(); act.count('bound'); };
  function landed() { // a big soft stomp, which shakes the nearest coins loose
    bot.land(1); B.quake = 1; sound.stomp(); act.puffs(at.set(roadX(G.s) + G.o, 0, -G.s - 0.5), 12); for (const c of coins) if (!c.gone && c.fly < 0 && c.pay < 0 && c.drop >= 1 && ours(c) && !high(c) && ahead(c) > -7 && ahead(c) < 13) grabCoin(c, true);
  }
  // The rockets really work! A long burst when they're won, then a short one every now and then, or whenever the button is pressed
  const jets = { t: 0, k: 0, cool: 0, auto: 0, due: 0 }, roomy = () => toys.lit && !B.up && G.mode !== 'title' && G.stage === 'go' && !G.paused && !(G.turn > 0) && !G.wet && !(G.slowT > 0) && !(G.bump > 0) && !level.cutting && !level.tied && !(G.fly && G.fly.on) && G.run < END - (G.sky ? 200 : 80) && !(G.lost && stalls(G).some((q) => q.at - G.run > -4 && q.at - G.run < 45));
  function fire(long) {
    if (jets.t > 0 || jets.cool > 0 || !roomy()) return false; jets.t = long ? 5 : 3; jets.cool = jets.t + 2.5; jets.auto = jets.t + 11; jets.due = 0; sound.jets(jets.t); if (long) { act.party(2); sound.whee(); } G.vy = max(G.vy, 2.2); G.y = max(G.y, 0.01); act.count('boost'); return true;
  }
  function stepJets(dt) {
    jets.cool = max(0, jets.cool - dt); jets.auto = max(0, jets.auto - dt); if (jets.t > 0 && (jets.t -= dt) > 0 && !roomy()) { jets.t = 0; sound.jets(0); }
    if (jets.due > 0 && (jets.due -= dt) < 3) fire(true); else if (!jets.t && !jets.due && !jets.auto && !G.gift && toys.lit && [0, 15, 30, 45].every((d) => !noRoom(G.run + d * G.f) && !level.busy(G.run + d * G.f, fork.lane))) fire(false);
    jets.k += ((jets.t > 0 ? 1 : 0) - jets.k) * ease(jets.t > 0 ? 5 : 2.2, dt); if (jets.k < 0.002) jets.k = 0; toys.boost = jets.k;
  }
  function robotPress() { // press once to stand up, and again to leap
    if (B.up) { if (B.to && B.k > 0.85 && !(G.turn > 0)) leapUp(9.4); return true; } if (canStand()) { standUp(); if (saved.robot < 2) { saved.robot = 2; keep(); } return true; } if (fire()) return true; B.wiggle = 0.5; return false;
  }
  function stepBot(dt) {
    if (B.show >= 0) stepShow(dt); else if (B.up) {
      const over = rivers(G).find((r) => (r.at - G.run) * G.f > -12 && (r.at - G.run) * G.f < 44); if (B.to && B.k >= 1) { B.left -= dt; if (B.left <= 0 && G.y <= 0 && !over && !(G.turn > 0)) foldUp(); } if (B.to && (noRoom(G.run) || G.stage !== 'go')) foldUp(0.8);
      if (B.to && B.k > 0.9 && G.y <= 0 && !(G.turn > 0)) { const d = over ? (over.at - G.run) * G.f : 99; if (d < 12.5 && d > -9.5) { const far = (d + 12.5) / 15.5; if (d < 9) { sound.splash(); act.puffs(at.set(roadX(G.s) + G.o, 0, -G.s), 6); } leapUp(max(5, 8.5 * far)); B.dash = far; /* as far as the other bank, even from the middle: it bounces off the water */ G.speed = max(G.speed, 15.5); act.count('river'); } else if (G.place === 1 && GRUBS.some((q) => (q.at - G.run) * G.f < 6.5 && (q.at - G.run) * G.f > 2)) leapUp(9.4); }
    } else if (saved.robot && G.mode !== 'title' && !riding && G.stage === 'go') {
      if (B.wind < 1 && G.speed > 1) { const was = floor(B.wind * 12); B.wind = min(1, B.wind + dt / (G.mode === 'collect' ? 20 : 9)); if (floor(B.wind * 12) > was) B.turnTo = (B.turnTo || 0) - PI / 3; if (B.wind >= 1) { sound.ding(7); tailKey.getWorldPosition(at); act.burst(at.clone(), 8, 3); } }
      if (G.mode === 'collect' && (B.think = (B.think || 0) - dt) <= 0) { B.think = 0.4; const river = rivers(G)[1], d = river ? river.at - G.run : 0; if (G.f > 0 && canStand() && ((d > 44 && d < 58) || !(d > -10 && d < 260) && [0, 12, 24, 36, 48, 60, 72].every((e) => !noRoom(G.run + e) && !level.busy(G.run + e, fork.lane)))) standUp(); } // when the game drives, it stands up by itself on a clear stretch, and to leap the second river
    }
    if (B.up) { B.k = clamp(B.k + (B.to ? dt : -dt) / B.rate, 0, 1); if (!B.to && B.k <= 0) embody(false); } B.fiveT = max(0, B.fiveT - dt); B.wiggle = max(0, B.wiggle - dt); tailKey.visible = !!saved.robot && !flyKey.visible && !B.up;
    B.spin += ((B.turnTo || 0) - B.spin) * ease(14, dt); if (B.up && B.to && B.show < 0) B.turnTo = (B.turnTo || 0) + dt * 2.4; tailKey.rotation.z = B.spin + 0.4 * B.wiggle * sin(G.time * 40);
  }
  function poseBot(dt, t, up, leap) {
    if (!B.up) return; const hi = level.friend; let see = 0; if (hi) see = clamp(atan2(-(hi.x - ute.position.x), -(hi.z - ute.position.z)), -1, 1);
    if (bot.step(dt, t, { k: B.k, speed: leap >= 0 ? 0 : G.speed, steer: G.steer, lean: G.lean, up, party: G.party > 0 && (G.stage !== 'go' || G.speed < 1), five: B.fiveT > 0 ? B.five : 0, face: B.face, look: see, spin: B.spin, roll: G.wheel, still: G.speed < 0.6 })) { B.foot = !B.foot; sound.skate(B.foot); }
  }
  // The farm's treasure: a golden key jumps out of the chest, plugs itself into the back of the ute, winds it up, and...
  const KEY_IN = 2.5, WOUND = 4.3, STANDS = 6.3, SHOWN2 = 9.2;
  function stepShow(dt) {
    const was = B.show; B.show += dt; const a = B.show, now = (q) => was < q && a >= q, run = END - G.run, cx = roadX(G.s + run), cz = -(G.s + run), base = hillAt(cx, cz);
    if (riding) { flyKey.visible = a > 0.4 && a < 3.4; const k = smooth((a - 0.4) / 0.9), j = smooth((a - 1.7) / 1.0); act.mateHead(at); const n = G.sky ? 3 : 1; flyKey.position.set(mix(cx, at.x, j), mix(base + mix(1.6, 5.8, k) * n, at.y + 2.4 * n, j), mix(cz, at.z, j)); flyKey.rotation.set(0, a * 5, 0); flyKey.scale.setScalar(1.5 * k * n); if (now(0.45)) sound.present(); if (now(3.4)) { act.burst(flyKey.position.clone(), 40, 8); sound.hooray(); act.party(3); B.show = -1; } return; } // the ute isn't here, so the key waits for next time
    flyKey.visible = a > 0.4 && a < KEY_IN; if (flyKey.visible) { // up out of the chest, over the ute, and round to the back
      const k = smooth((a - 0.4) / 0.8), j = smooth((a - 1.3) / (KEY_IN - 1.3)), h = j * j; tailKey.getWorldPosition(at); flyKey.position.set(mix(cx, at.x, j) + 2.6 * sin(j * PI), mix(base + mix(1.6, 5.4, k), at.y, h) + 1.8 * sin(j * PI), mix(cz, at.z + 1.4 * sin(j * PI), j)); flyKey.rotation.set(0, (1 - j) * a * 6, 0); flyKey.scale.setScalar(mix(2.1 * k + 0.01, KEY_SIZE, h)); }
    if (now(0.45)) sound.present(); if (now(KEY_IN)) { sound.thud(); sound.click(); B.turnTo = B.spin = 0; G.vy = 1.6; G.y = max(G.y, 0.01); tailKey.getWorldPosition(at); act.burst(at.clone(), 14, 4); }
    for (let i = 0; i < 6; i++) if (now(KEY_IN + 0.25 + i * 0.27)) { sound.ratchet(i); B.turnTo -= PI * 0.72; B.quake = 0.3 + i * 0.08; }
    if (a > KEY_IN && a < WOUND && !B.up) { const w = (a - KEY_IN) / (WOUND - KEY_IN); shiver = 0.05 * w; } else shiver = 0;
    if (now(WOUND)) { standUp(1.9); B.turnTo = 0; } if (now(STANDS - 0.4)) { const dx = camera.position.x - ute.position.x, dz = camera.position.z - ute.position.z; B.face = atan2(-dx, -dz) + G.yaw; }
    if (now(STANDS)) { sound.beep(); B.quake = 0.5; } if (now(STANDS + 0.55)) { act.party(1e3); sound.hooray(); ute.getWorldPosition(at); act.burst(at.setY(at.y + 5).clone(), 40, 8); }
  }
  let shiver = 0; // how hard the ute shakes while it's being wound up

  // ---------- the digger's arm, or the crane's ---------- point higher or lower with the remote, or push the stick up (the other stick does up, down and sideways). The button scoops. Left alone, the bucket stays halfway
  const reach1 = { up: 0, wait: 0, dug: -99, fun: 0, at: new THREE.Vector3() };
  function reachOut(dt, t, mine) { // where the player wants it: lift is 1 for right up and -1 for on the ground
    let lift = 0, swing = 0; if (mine) {
      if (ptr.seen && ptr.steer !== false) lift = clamp((abs(ptr.y) < 0.10 ? 0 : ptr.y - 0.10 * Math.sign(ptr.y)) / 0.42, -1, 1);
      else { const up = clamp((-stick.y - 0.25) / 0.6, 0, 1), r = abs(stick.ry || 0) > 0.15 ? -stick.ry : 0; lift = abs(r) > up ? clamp(r * 1.1, -1, 1) : up; swing = abs(stick.rx || 0) > 0.15 ? stick.rx : 0; if (!lift && !swing && G.run > 4 && G.run < 30) lift = 0.9 * sin((G.run - 4) / 26 * 2 * PI); } // hello! It shows them that it moves
    } else if (G.mode === 'collect') lift = 0.35 * sin(t * 0.7);
    const roof = level.headroom(); lift = min(lift, roof || (car.c.id === 'crane' ? -0.5 : 0)); reach1.wait -= dt; if (mine && abs(lift - reach1.up) > 0.45 && reach1.wait < 0) { sound.servo(lift > reach1.up); reach1.up = lift; reach1.wait = 0.45; }
    return { lift, swing };
  }
  function scooping(mine) { // the bucket catches coins, and every now and then it digs one up
    car.bucket.updateWorldMatrix(true, false); reach1.at.set(0, -0.36, 0).applyMatrix4(car.bucket.matrixWorld); if (mine) G.scoop = reach1.at;
    const hit = reach1.fun > 1.08 && G.fun <= 1.08; reach1.fun = G.fun; if (!hit || G.stage !== 'go' || G.wet) return; if (car.c.id === 'crane') sound.clonk(); else sound.dig(); act.puffs(at.set(reach1.at.x, 0, reach1.at.z), 6); act.count('scoop');
    if (reach1.dug > G.run) reach1.dug = -99; if (G.run - reach1.dug > 45 && (G.tally.dig || 0) < 6) { reach1.dug = G.run; act.count('dig'); act.treat(at.set(reach1.at.x, 0.3, reach1.at.z), 1 + (G.tally.dig % 3 === 0)); sound.sparkle(); }
  }
  const scooped = (c, x, y, z) => { const b = G.scoop; return !!b && hypot(x - b.x, (y - b.y) * 0.9, z - b.z) < (high(c) ? 1.8 : 1.3); };

  const duck = (run) => max(...[[gateAt(), 3], ...(G.place === 3 ? [[SHED, 10]] : [])].map(([at, half]) => 1 - smooth((abs(run - at) - half) / 5))); // the camera goes under signs, and through the shed
  // The speedboat's wake, and the spray it throws up. It's all little lumps of clay
  const wash = (dt, t, x, z, turned, jump, fly, playing) => {
    const { wake } = stream, on = !jump && !(fly && fly.on) && G.y < 0.5, k = on ? smooth((G.speed - 0.6) / 7) * (G.whirl > 0 ? 0.35 : 1) : 0; wash.k = (wash.k || 0) + (k - (wash.k || 0)) * ease(on ? 5 : 14, dt); wake.visible = wash.k > 0.03; wake.position.set(x, TIDE - 0.02, z); const w = wash.k; wake.scale.y = w * (1 + 0.10 * sin(t * 9)); wake.tail.lay(x, G.run - G.s - z, G.spin - G.yaw - G.drift, 0.7 + 0.3 * w, (0.25 + 0.75 * w) * (1 + 0.03 * sin(t * 7)));
    if (!on || G.speed < 2 || (G.sprayT = (G.sprayT || 0) - dt) > 0) return; G.sprayT = 0.22 / G.speed; G.side = !G.side; const sd = G.side ? 1 : -1, c = cos(turned), n = sin(turned), far = random() < 0.4, lx = sd * (far ? 0.35 : 1.15), lz = far ? 3.1 : -0.9 + random() * 1.4; act.drops(at.set(x + lx * c + lz * n, TIDE + 0.12, z - lx * n + lz * c), 1, 1.5 + 0.5 * abs(G.vo) * 0.3 + (far ? 0.5 : 0), !playing);
  };

  function step(dt) {
    G.time += dt; shared.uTime.value = G.time; readPad(dt); stepBot(dt);
    const playing = G.mode !== 'title', steering = G.mode === 'drive' || G.mode === 'both', leap = level.leap(), { sky } = G, K = sky ? sky.k : 1, W = aside(), TURN = turnTime(); G.zoom = min(1, G.zoom + dt / 3); G.left += ((sky && G.stage !== 'go' ? 0 : 1) - G.left) * ease(4, dt); if (sky) G.alt = altAt(G.run, max(0, -fork.m)) + 0.3 * sin(G.time * 0.9);
    const zip = playing ? car.c.fast || 1 : 1; let go = (G.mode === 'drive' ? 13 : G.mode === 'both' ? 10 : G.mode === 'collect' ? 8.5 : 8) * zip; G.slowT = max(0, G.slowT - dt); G.shock = max(0, G.shock - dt); stepJets(dt); go *= 1 + (G.mode === 'collect' ? 0.3 : 0.5) * jets.k * (zip > 1 ? 0.5 : 1); G.siren = max(0, G.siren - dt);
    if (G.wet && !B.up) go = min(go, 8.5); if (G.slowT > 0) go = min(go, G.slowV); const calm = go; if (playing) go = level.speed(go); if (B.dash > 0) { B.dash -= dt; go = max(go, 15.5); } const turning = G.turn > 0; if (turning) go = min(go, 4.2);
    G.speed += (go - G.speed) * ease(G.slowT > 0 || go < calm ? 7 : jets.t > 0 ? 3 : 1.7, dt); if (go === 0 && G.speed < 0.05) G.speed = 0;
    if (G.bump > 0) { G.speed = 0; G.bump = G.bump < 0.6 ? 0 : G.bump * exp(-4.6 * dt); if (!G.bump) G.nose = 0; } if (leap >= 0) G.speed = 0; const jump = leap >= 0 ? sky ? swoop(leap, G.alt) : dive(leap) : null; if (!jump) G.from = null; else if (!G.from) G.from = { o: G.o, run: G.run };
    if (jump) { G.vo = 0; G.o = mix(G.from.o, 0, jump.along); }
    // where should the ute be across the road?
    let want = 1.2 * sin(G.time * 0.5), push = null; // push: how hard the stick is held over
    if (steering) {
      if ((keys.l || keys.r) && stick.on && performance.now() - (keys.t || 0) > 1300) keys.l = keys.r = 0; /* a key that never came back up */ if ((keys.l || keys.r) && G.stage === 'go') { ptr.x = clamp(ptr.x + (keys.r - keys.l) * dt * 1.4, -0.75, 0.75); ptr.seen = ptr.steer = true; }
      if (stick.x) { push = G.f * Math.sign(stick.x) * Math.pow(abs(stick.x), 1.4); want = G.o + push * 3; ptr.steer = false; } else if (ptr.seen && ptr.steer !== false) want = G.f * ptr.x * camera.aspect * 0.4245 * (sky ? sky.back / W : 10.5) / (1 - FOLLOW); else { want = stick.on ? G.o : 0; if (stick.on) push = 0; } // ends up under the pointer
      want = clamp(want, -level.edge(-1), level.edge(1));
    }
    const mine = want; if (playing) want = level.drift(want); const free = steering && G.stage === 'go' && want === mine;
    // Rain makes the clay slippery: the ute keeps sliding a little and its tail swings out. Never past the edge, and never where the game is steering.
    const loose = playing && free ? car.c.loose || 0 : 0, out = Math.sign(G.vo), slip = playing && free && !sky ? max(weather.slip, loose) : 0, grip = out && G.o * out > level.edge(out) - 0.6 ? 1 : (1 - 0.62 * slip - 0.08 * loose) * (G.bang > 0.4 ? 0.35 : 1); // loose: the dodgem is always sliding about
    // Small hands: glide rather than snap. The stick sets how fast the ute slides across; the pointer sets where it ends up.
    let acc; if (free && push !== null) { const v = clamp(push * (zip > 1 ? 9 : 6.5), (-level.edge(-1) - G.o) * 3, (level.edge(1) - G.o) * 3); acc = (v - G.vo) * (abs(v) < abs(G.vo) ? 8 : 5) * grip; G.skid = v - G.vo; }
    else { const w0 = free ? 4.4 : steering && G.stage === 'go' ? 6.5 : 2.4, slide = (want - G.o) * w0 / 2; acc = ((free ? clamp(slide, -7.5, 7.5) : slide) - G.vo) * 2 * w0 * grip; G.skid = clamp(slide, -7.5, 7.5) - G.vo; }
    // Turning round: the ute swings about on the spot, and halfway through, forwards becomes backwards
    let along = G.f; if (turning) { G.turn = max(0, G.turn - dt); G.spin = G.from0 + G.swing * PI * smooth(1 - G.turn / TURN); along = cos(G.spin); G.f = along < 0 ? -1 : 1; acc = 0; G.skid = 0; G.vo = -sin(G.spin) * G.speed / W; want = G.o; if (!G.turn && abs(G.spin) > 4) { G.look -= G.spin; G.spin = 0; } }
    if (G.asked > 0) { G.asked -= dt; tryTurn(); } G.look += (G.spin - G.look) * ease(turning ? 3.2 : 4.5, dt); G.back = playing && cos(G.look) < 0; // the camera comes round a little later
    if (G.f < 0 && !turning && (G.run < 14 || (!coins.some((c) => !c.gone && ours(c) && ahead(c) > -3 && ahead(c) < 170) && !((G.roam -= dt) > 0)))) { if ((G.done1 = (G.done1 || 0) + dt) > 0.35) { G.done1 = 0; turnRound(); } } else G.done1 = 0; // nothing left to go back for
    if (loose) { G.slew += (62 * (clamp(G.skid * G.f * 0.125, -0.75, 0.75) - G.drift) - 6.5 * G.slew) * dt; G.drift += G.slew * dt; G.squeal -= dt; if (abs(G.drift) > 0.34 && G.speed > 5 && G.y < 0.05) { if (G.squeal < 0) { G.squeal = 0.09; at.set(roadX(G.s) + G.o + 1.6 * sin(G.drift), 0.1, -G.s + 1.7 * G.f); act.puffs(at, 1); if (G.time > (G.squeak || 0) && !G.river) { G.squeak = G.time + 1.7; sound.squeal(); } } } } // the tail swings right out, and back past the middle
    else { G.slew = 0; G.drift += (clamp(G.skid * G.f * 0.055, -0.26, 0.26) * slip - G.drift) * ease(6, dt); } G.bang = max(0, G.bang - dt);
    G.vo = clamp(G.vo + acc * dt, -11, 11); if (G.stage === 'go' || leap >= 0) G.o += G.vo * dt; else G.vo = 0; { const go = (G.speed * along - G.bump * G.f) * dt; G.s += go; G.run += go; }
    const lap = G.s > LOOP ? 1 : G.s < 0 ? -1 : 0; if (lap) { const m = lap * LOOP; G.s -= m; if (!playing) G.run -= m; for (const c of coins) { if (c.from) c.from.z += m; if (c.to) c.to.z += m; } for (const l of [dust, gold, drops]) for (const d of l) d.z += m; level.shift(m); } split(dt);
    if (G.y > 0 || G.vy > 0) { G.vy -= 17 * dt; G.y += G.vy * dt; if (G.y <= 0) { G.y = 0; if (B.up && G.vy < -5) { G.vy = 0; landed(); } else if (G.vy < -2.4 && !sky) { G.vy *= -0.38; G.y = 0.01; if (G.river) { sound.splash(); act.drops(at.set(roadX(G.s) + G.o, TIDE + 0.1, -G.s + 1), 14, 3.4); } else sound.thud(); if (!G.river && abs(G.o) < ROAD && !G.wet) act.puffs(at.set(roadX(G.s) + G.o, 0, -G.s + 1), 5); } else G.vy = 0; } }

    const slope = roadSlope(G.s), x = roadX(G.s) + G.o * W, z = -G.s, head0 = atan2(slope * max(G.speed, 1) + (turning ? 0 : G.f * G.vo * (sky ? 0.8 : 1)), max(G.speed, 1));
    G.yaw += (head0 - G.yaw) * ease(sky ? 5 : 16, dt); // something that big takes its time
    G.steer += ((turning ? -0.55 * G.swing : clamp(G.f * (want - G.o) * 0.16 + (roadSlope(G.s + 6 * G.f) - slope) * 1.2, -0.55, 0.55)) - G.steer) * ease(18, dt);
    G.lean += ((turning ? 0.08 * G.swing * sin(PI * G.turn / TURN) : sky ? clamp(-G.vo * G.f * 0.020, -0.12, 0.12) : clamp(-acc * G.f * 0.0016, -0.09, 0.09)) - G.lean) * ease(sky ? 4 : 9, dt);
    const afloat = !!G.river, onDirt = !sky && !afloat && abs(G.o) < ROAD - 0.6, rough = sky || afloat ? 0.002 : onDirt  ? 0.012 : 0.03, t = G.time;
    level.lead(dt, t); const fly = jump ? null : G.fly, up0 = jump ? jump.y + G.high * jump.along : sky ? G.alt + K * G.y : G.y + (fly ? fly.y + (fly.z ? hillAt(x, z) - hillAt(x, z + fly.z) : 0) : 0), uz = jump ? z - jump.along * (END - (sky ? 6.8 : 1.5) - G.from.run) : z + (fly ? fly.z : 0), ux = jump ? mix(x, roadX(G.s + END - G.run), jump.along) : x; ute.visible = leap < 1;
    G.whirl = max(0, G.whirl - dt); const turned = (G.spin - G.yaw - G.drift + 4 * PI * (G.whirl > 0 ? smooth(1 - G.whirl / 1.5) : 0) + (G.bang > 0 ? G.bangWay * 2 * PI * (1 - (G.bang / 1.25) ** 2.2) : 0)) * (jump ? 1 - jump.along : 1); G.facing = turned; /* whirl: spun round like a top */ if (afloat) { spring4.y = (TIDE - G.river.sit) * (jump ? 1 - jump.along : fly && fly.on ? 0 : 1); spring4.roll = spring4.pitch = 0; } else tread(ux, uz, turned, sky ? 0 : jump ? 1 - jump.along : fly && fly.on ? 0 : 1, dt); ute.position.set(ux, up0 + spring4.y, uz); if (jump) ute.rotation.set(jump.pitch, turned, jump.roll, 'YXZ'); else { G.tilt += ((G.y > 0.02 ? G.nose : 0) - G.tilt) * ease(11, dt); ute.rotation.set(clamp(G.vy * 0.02, -0.12, 0.12) + (sky && !turning ? 0.9 * G.f * atan2(altAt(G.run + 9, max(0, -fork.m)) - altAt(G.run - 9, max(0, -fork.m)), 18) : 0) + G.tilt + (G.tall || car.c.walks ? 0 : spring4.pitch), turned, G.tall || car.c.walks ? 0 : spring4.roll, 'YXZ'); } sit(fly); { const far = sky ? 1 / LIGHT[1] : 0.6, big = (car.c.shade || 1) * K, off = up0 * far - (afloat ? G.river.sit / LIGHT[1] : 0); /* (part of a boat is under the water) */ uteShade.position.set(ux - LIGHT[0] * off, afloat ? TIDE + 0.02 : 0.055, uz - LIGHT[2] * off); garage.shade.scale.set(big, 1, big); } uteShade.rotation.y = rideShade.rotation.y = garage.shade.rotation.y = turned - (cos(G.spin) < 0 ? PI : 0); rideShade.position.copy(uteShade.position); garage.shade.position.copy(uteShade.position); garage.shade.visible = leap < 0.36 && !!car.shadow && !(fly && fly.on); botShade.position.copy(uteShade.position); botShade.rotation.y = rideShade.rotation.y + B.face; botShade.visible = leap < 0.36 && B.k > 0.4; botShade.scale.setScalar(clamp(B.k * 1.4 - 0.4, 0.1, 1)); uteShade.visible = leap < 0.36 && !riding && B.k <= 0.4 && !(fly && fly.on); rideShade.visible = leap < 0.36 && car === DINO && !(fly && fly.on); if (wool.t < 1.5 && car.fleece) { wool.t += dt; car.fleece.scale.setScalar(max(0.4, 1 - exp(-wool.t * 5) * cos(wool.t * 16) * 0.5)); }
    const shake = min(1, G.speed / 6), rumble = rough * (sin(t * 21) + sin(t * 33.7)) * shake + 0.006 * sin(t * 40) + 0.012;
    const { c } = car, soft = c.walks || c.float !== undefined; for (const h of car.halves) { // leaning over lifts it a touch, so the tyres never poke through the tray
      if (soft) { h.shell.rotation.set(0, 0, c.bank ? 0 : -G.lean * 1.2); h.shell.position.y = (c.float || 0) * (1 + 0.35 * sin(t * 2.3)) * (jump ? 1 - jump.along : 1); } else { h.shell.rotation.set(rough * 0.35 * sin(t * 17) * shake, 0, -G.lean * (c.bank ? 0 : 1) + rough * 0.4 * sin(t * 13.3) * shake); h.shell.position.y = rumble + 0.9 * abs(h.shell.rotation.z) + 1.7 * abs(h.shell.rotation.x); } }
    if (c.bank) car.root.rotation.z = G.lean * c.bank * (jump ? 1 - jump.along : 1); if (shiver) for (const h of halves) h.shell.rotation.z += shiver * sin(t * 47);
    if (car.halves.length > 1) { const [a, b] = car.halves; a.g.position.z = -G.gap; b.g.position.z = G.gap * 0.85; a.g.rotation.x = clamp(G.gap, -0.2, 1.3) * 0.14; b.g.rotation.x = -clamp(G.gap, -0.2, 1.3) * 0.12; if (car.part) car.part(G.gap > 0.01); } ute.scale.z = G.gap < 0 ? 1 + G.gap : K;
    G.wheel -= G.speed * dt / 0.52;
    car.wheels.forEach((w, i) => { w.w.rotation.x = G.wheel * 0.52 / (w.r || 0.52); w.hub.rotation.y = (riding ? w.steers : i < 2) ? -G.steer : 0; });

    G.fun = max(0, (G.fun || 0) - dt); if (riding) {
      const f = level.friend; let see = null; if (f) { const a = atan2(-(f.x - ux), -(f.z - uz)); see = clamp(atan2(sin(a - turned), cos(a - turned)), -1.25, 1.25); } const s = { speed: G.speed, steer: G.steer, lean: G.lean, up: sky ? 0 : up0 - (fly ? fly.y : 0), sky: !!sky, spin: G.roll, brace: !!(fly && fly.on), shock: G.shock > 0, party: G.party > 0, look: see, dive: jump ? jump.along : 0, low: !playing, fun: G.fun, slide: abs(G.drift) + (G.bang > 0 ? 1 : 0), siren: playing && G.siren > 0, ...(car.bucket ? reachOut(dt, t, steering && G.stage === 'go' && !jump) : null) }; // brace: standing on the turbine's tray. see: where a friend is, if there's one about. fun: how much longer it shows off for
      if (car === DINO) { ride.root.rotation.z = -G.lean * 1.2; ride.root.position.y = jump ? -0.9 * jump.along : 0; } // heavy feet, and a long neck that looks where it's going
      if ((car === DINO ? ride.step(dt, t, s) : car.move(dt, t, s)) && playing) (car === DINO ? sound.step : sound.clop)(G.foot = !G.foot); G.scoop = null; if (car.bucket && playing && !jump) scooping(steering && G.stage === 'go');
    } if (!B.up) toys.step(dt, t, G.speed, G.steer, clamp(-G.face, -1.2, 1.2));
    poseBot(dt, t, jump ? 0 : up0, leap);
    stepGift(dt, t); if (G.tip > 0 && (G.tip -= dt) <= 0) $('tip').className = '';

    // ---------- the collector looks at, reaches for and grabs coins ----------
    let aim = G.grab > 0 && G.target ? G.target : null, bestA = 1e9;
    if (!aim) if (playing) for (const c of coins) { const d = ahead(c); if (!c.gone && !c.low && ours(c) && c.fly < 0 && c.pay < 0 && c.drop >= 1 && d > (sky ? 8 : -2) && d < (sky ? 62 : 26) && d < bestA) { bestA = d; aim = c; } }
    G.grab = max(0, G.grab - dt); G.party = max(0, G.party - dt);
    ute.updateMatrixWorld();
    let ang = 0.35 * sin(t * 0.6), up = 0, reach = 0, sideArm = 0;
    if (aim) { const s = coinS(aim); dir.set(coinX(aim), coinY(aim), -s); mate.worldToLocal(dir); ang = clamp(atan2(dir.x, -dir.z + 1.5) * 1.15, -1.7, 1.7); reach = clamp(1 - (hypot(dir.x, dir.z) - 3) / 14, 0.25, 1); up = clamp((dir.y - 1) * 0.12, 0, 0.5); }
    if (G.mode === 'title') ang = sin(t * 0.7) * 0.5;
    if (level.lookAtStall) { ang = 1.25; up = 0.15; reach = 0; } else if (G.stage === 'chest' || G.stage === 'open' || G.stage === 'end') { ang = 0; reach = 0; }
    if (G.party > 0) { ang = G.party > 0.5 ? PI - 0.35 : 0; }
    polish(G.stage === 'shop'); if (G.hat !== shownHat) { shownHat = G.hat; buddy.setHat(G.hat ? geo[G.hat] : null, car.c.helmets ? 'all' : G.hat === 'mine' ? (HATS[saved.looks[0].hat] || {}).over : hatLike(G.hat).over, G.hat === 'mine' ? (HATS[saved.looks[0].hat] || {}).m : G.hat); }
    buddy.sway(t, G.speed * 0.5); driver.head.rotation.y = clamp(-G.steer * 0.7, -0.4, 0.4);
    G.face += (ang - G.face) * ease(G.party ? 7 : 8, dt);
    chest.rotation.y = -G.face; head.rotation.set(-up * 0.6, 0, 0.05 * sin(t * 3)); buddy.legs.rotation.y = -G.face * 0.75;
    // a jump: star, somersault, twirl or tuck, then a soft landing
    let air = 0, k0 = 0; if (spring.t >= 0) { spring.t += dt; k0 = min(1, spring.t / spring.long); air = (TALL + 0.9 * (spring.long - LONG)) * (1 - Math.pow(abs(2 * k0 - 1), 2 + 2.4 * (spring.long - LONG))); /* the longer it is, the longer they hang in the air */ if (k0 >= 1) { spring.t = -1; spring.land = 0; sound.thud(); } } spring.land += dt; if (G.party > 0 || G.stage !== 'go') spring.land = 9;
    const roll = spring.t >= 0 && spring.kind === 1 ? -2 * PI * smooth((k0 - 0.12) / 0.72) : 0, twirl = spring.t >= 0 && spring.kind === 2 ? 2 * PI * smooth((k0 - 0.08) / 0.8) : 0, curl = spring.t >= 0 && spring.kind === 3 ? sin(k0 * PI) : 0, sq = spring.t >= 0 ? -0.10 * sin(min(1, k0 * 3) * PI) - 0.2 * curl : spring.land < 0.6 ? 0.20 * exp(-spring.land * 7) * cos(spring.land * 22) : 0;
    mate.rotation.set(roll, twirl, 0.35 * curl * sin(t * 20)); mate.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); mate.position.x = seat[0]; mate.position.z = seat[2] - 1.0 * sin(roll);
    mate.position.y = seat[1] + air + 1.0 * (1 - cos(roll)) + (G.party > 0 && spring.t < 0 ? abs(sin(t * 9)) * 0.28 : 0) + (riding || B.up ? 0 : max(0, shell.position.y));
    const snap = G.grab > 0;
    arms.forEach((a, i) => {
      const s = i ? 1 : -1, right = i === 1; sideArm = right;
      if (G.shock > 0) dir.set(s * (0.35 + 0.1 * sin(t * 30)), 1, -0.1); // oh no!
      else if (spring.t >= 0) dir.set(s * (spring.kind === 0 ? 1.1 : spring.kind === 3 ? 0.25 : 0.45), spring.kind === 3 ? 0.2 : 1, spring.kind === 3 ? -0.9 : -0.1);
      else if (G.brace) dir.set(s * 0.16, 1, 0.02); // hold on to your hat!
      else if (G.five === s) dir.set(s * 0.95, 0.85 + 0.12 * sin(t * 9), -0.35); // high five!
      else if (G.hold && right) dir.set(0.42 + 0.22 * sin(t * 9), 1, -0.25); // look what I've got!
      else if (G.party > 0) dir.set(s * (0.55 + 0.25 * sin(t * 16)), 1, 0.1);
      else if (G.mode === 'title' && right) dir.set(0.75 + 0.35 * sin(t * 7), 1, -0.2);
      else if (right && (reach > 0 || snap)) dir.set(0.25, mix(-0.1, 0.75, snap ? 1 : reach) + up, snap ? -1.1 : -0.75);
      else dir.set(s * 0.85, -0.75 + 0.08 * sin(t * 5), 0.15);
      q2.setFromUnitVectors(DOWN, dir.normalize()); a.quaternion.slerp(q2, ease(snap ? 26 : 9, dt));
    });
    arms[1].updateWorldMatrix(true, false); palm.set(0, -0.55, 0).applyMatrix4(arms[1].matrixWorld);

    // ---------- coins ----------
    pal.step(dt, t); const eats = (c, x, y, z, turn, lean) => { c.drop = 1; grabCoin(c, true, 1); if (c.fly < 0) return; at.set(x, y, z); if (pal.hatch >= -0.9) { c.fly = -1; c.dur = 0; banked(c, at); } else pal.bite(c, at, c.big * CK / pal.size, e3.set(0, turn, lean)); }; // the baby first, so its coins know where its mouth is. An egg just rolls right over them
    hover = G.mode === 'collect' && ptr.seen && G.stage === 'go' ? nearest() : null;
    const A = G.camYaw - G.look, round = turning || abs(G.spin - G.look) > 0.3, loons = [0, 0, 0, 0, 0, 0], FAR = sky ? 230 : 95, CK = sky ? 2.3 : 1; let shown = 0, close = 0, distant = 0, tiny = 0; // only things you can see are drawn. A: which way the camera faces
    coins.forEach((c) => {
      if (c.gone) return; const d = ahead(c); if (c.fly < 0 && c.pay < 0 && c.drop >= 1 && (d > FAR || d < (round ? -FAR : sky ? -34 : -12))) return;
      const cs = coinS(c), lean = 0.22 * sin(c.i * 2.3), tall = 1 + 0.045 * sin(c.i * 3.7); /* no two coins sit quite the same */ let cx = coinX(c), cy = coinY(c) + (high(c) ? 3.4 * smooth(B.k) : 0) + 0.12 * CK * sin(t * 2.6 + c.i), cz = -cs, sz = 1, spin = 0.55 * sin(t * 2.1 + c.i * 0.8);
      if (c.pay >= 0) { // on its way to the hat seller
        c.wait -= dt; if (c.wait < 0) c.pay += dt / 0.55; const k = min(1, c.pay); cx = mix(c.from.x, c.to.x, k); cy = mix(c.from.y, c.to.y, k) + sin(k * PI) * 1.6; cz = mix(c.from.z, c.to.z, k); sz = c.pay > 0 ? 0.75 : 0; spin = k * 10; if (c.pay >= 1) { c.pay = -1; c.gone = true; sz = 0; }
      } else if (c.drop < 1) { // knocked out of the ute, bouncing ahead along the road
        c.wait -= dt; if (c.wait < 0) c.drop = min(1, c.drop + dt / 0.75); const k = c.drop; cx = mix(c.from.x, cx, k); cz = mix(c.from.z, cz, k); cy = mix(c.from.y, c.y, k) + sin(k * PI) * 3; sz = c.wait < 0 ? min(1, k * 8) : 0; spin = k * 12; if (k > 0.12 && k < 1 && pal.takes(c, cx, -cz, cy)) eats(c, cx, cy, cz, spin - A, lean);
      } else if (c.fly < 0) {
        const reach = spring.t >= 0 && G.stage === 'go';
        const side = abs(cx - x); if (sky && abs(d) < 14) cy = max(cy, up0 + K * 1.75 + 2.2 + max(0, -(cx - x) * G.f * sin(car.root.rotation.z))); /* a wing that tips up never cuts through one: it bobs up over it */ if (pal.takes(c, cx, cs, cy)) eats(c, cx, cy, cz, spin - A, lean); else if (c.low) { /* only the baby dinosaur can pop these */ } else if (sky ? high(c) ? reach && d > 0 && d < 19 && side < 11 : steering && G.stage === 'go' && d > 4 && d < 15 && side < 8 : high(c) ? reach && abs(d) < 3.2 && side < 4.2 || scooped(c, cx, cy, cz) : steering && G.stage === 'go' && abs(d - 0.6) < 2.3 && side < 2.7 + 1.3 * B.k || scooped(c, cx, cy, cz)) grabCoin(c, true);
        else if (reach && G.mode === 'collect' && !high(c) && ours(c) && !spring.got && d > (sky ? 6 : -3) && d < (sky ? 36 : 10)) { spring.got = true; grabCoin(c); } // no need to point: a jump catches the next one
        if (c.gone) return; if (c.fly < 0) c.big += ((c === hover ? 1.4 : G.mode === 'collect' ? 1.12 : 1) - c.big) * ease(14, dt);
        sz = G.mode === 'title' ? 0 : CK * c.big * clamp((FAR - abs(d)) / (sky ? 60 : 15), 0, 1) * G.left; /* left: at the enormous chest the ones they missed get out of the way of the view */ // no coins on the start screen
      }
      if (c.gone) return; if (c.fly >= 0 && c.by) { // into the baby dinosaur's mouth
        c.fly += dt / c.dur; sz = pal.gulp(c, min(1, c.fly), at, q2) * pal.size; cx = at.x; cy = at.y; cz = at.z; if (c.fly >= 1) { c.fly = -1; c.dur = 0; pal.ate(); banked(c, pal.lips(at)); return; }
      } else if (c.fly >= 0) {
        const far = c.from.distanceTo(palm); c.dur = c.dur && c.fly > 0 ? c.dur : clamp(far * 0.018, 0.2, 0.5);
        c.fly += dt / c.dur; const k = min(1, c.fly), kk = k * k * (3 - 2 * k);
        cx = mix(c.from.x, palm.x, kk); cy = mix(c.from.y, palm.y + 0.35 * K, kk) + sin(k * PI) * 0.8 * K; cz = mix(c.from.z, palm.z, kk); sz = mix(c.big * CK, 0.55 * K, kk); spin = k * 9; cy = pal.over(cx, cy, cz, sz, k); G.grab = max(G.grab, 0.1); G.target = c;
        if (c.fly >= 1) { c.fly = -1; c.dur = 0; banked(c, palm); sz = 0; }
      }
      if (d < 0 && sz > 0) sz *= clamp((hypot(camera.position.x - cx, camera.position.y - cy, camera.position.z - cz) - 1.6) / 3, 0, 1); // so one going right past the camera never fills the whole picture
      if (sz < 0.01 || c.gone || shown >= SHOWN) return; const i = shown++, kl = c.i % 3 + (abs(d) > 24 ? 3 : 0); if (c.kind === 'loon') { if (loons[kl] < 6) put(loonMesh[kl], loons[kl]++, cx, cy, cz, sz, sz, sz, 0.05 * sin(t * 1.7 + c.i), spin * 0.6 - A, 0.10 * sin(t * 1.3 + c.i * 2)); } else if (c.fly >= 0 && c.by) coinMesh.setMatrixAt(close++, m4.compose(p3.set(cx, cy, cz), q2, s3.set(sz, sz * tall, sz))); else if (c.fly < 0 && abs(d) > (sky ? 95 : 56)) put(coinTiny, tiny++, cx, cy, cz, sz, sz * tall, sz, 0, -A + spin, lean); else if (c.fly < 0 && abs(d) > (sky ? 11 : 24)) put(coinFar, distant++, cx, cy, cz, sz, sz * tall, sz, 0, -A + spin, lean); else put(coinMesh, close++, cx, cy, cz, sz, sz * tall, sz, 0, -A + spin, lean);
      const k = max(0, cy) / LIGHT[1]; put(coinShade, i, cx - LIGHT[0] * k, afloat ? TIDE - 0.05 : 0, cz - LIGHT[2] * k, 1.5 * sz, 1, 1.15 * sz);
    });
    loonMesh.forEach((m, i) => { m.count = loons[i]; m.instanceMatrix.needsUpdate = true; }); coinShade.count = shown; coinMesh.count = close; coinFar.count = distant; coinTiny.count = tiny; coinTiny.instanceMatrix.needsUpdate = coinFar.instanceMatrix.needsUpdate = coinMesh.instanceMatrix.needsUpdate = coinShade.instanceMatrix.needsUpdate = true;

    // ---------- dust, only on the dirt road ----------
    G.puffT -= dt;
    if (G.puffT <= 0 && !sky && !afloat && weather.wet > 0.35 && !G.wet && G.speed > 3 && G.y < 0.1 && leap < 0) { G.puffT = 0.11 - 0.07 * min(1, abs(G.drift) * 4); G.side = !G.side; const sd = G.side ? 1 : -1; act.drops(at.set(x + sd * 1.0, 0.12, z + 1.7 * G.f), 1, 0.9, true); } // no dust from a wet road: little splashes instead
    if (G.puffT <= 0 && onDirt && !G.wet && G.speed > 1 && G.y < 0.1 && leap < 0) {
      G.puffT = (turning ? 0.14 : 0.34) / G.speed; G.side = !G.side; const free = dust.find((d) => d.t >= d.life);
      if (free) { const sd = G.side ? 1 : -1, c = cos(G.yaw - G.spin), n = sin(G.yaw - G.spin), lx = sd * 0.98, lz = 1.75 + random() * 0.3; Object.assign(free, { t: 0, life: 0.75 + random() * 0.5, x: x + lx * c - lz * n, y: 0.16, z: z + lz * c + lx * n, vx: sd * (0.9 + random() * 1.9) + G.vo * 0.4, vy: 0.5 + random() * 1.0, vz: -G.speed * along * 0.8, size: 0.3 + random() * 0.32, r: random() * 6 }); }
    }
    shown = 0; dust.forEach((d) => {
      d.t += dt; if (d.t >= d.life) return; const i = shown++;
      const k = d.t / d.life, sz = d.size * min(1, k * 5) * (0.45 + k * 1.5) * min(1, (1 - k) * 2.2); d.vz *= exp(-1.5 * dt); d.vx *= exp(-1.2 * dt); d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      put(dustMesh, i, d.x, d.y, d.z, sz, sz * 0.86, sz, d.r + k * 1.5, d.r, k);
    });
    dustMesh.count = shown; dustMesh.instanceMatrix.needsUpdate = true;
    shown = 0; gold.forEach((d) => {
      d.t += dt; if (d.t >= d.life) return; const i = shown++;
      d.vy -= 9 * K * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const sz = d.size * min(1, (1 - d.t / d.life) * 3); put(goldMesh, i, d.x, d.y, d.z, sz * 1.25, sz * (0.75 + (i % 3) * 0.15), sz, d.t * 7, d.t * 5, i);
    });
    goldMesh.count = shown; goldMesh.instanceMatrix.needsUpdate = true;
    shown = 0; drops.forEach((d) => {
      d.t += dt; if (d.t >= d.life || d.y < (G.river ? 0.16 : 0)) { d.t = 9; return; } const i = shown++;
      d.vy -= 12 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const sz = d.size * min(1, (1 - d.t / d.life) * 3); put(dropMesh, i, d.x, d.y, d.z, sz, sz * 1.25, sz, d.t * 4, 0, 0);
    });
    dropMesh.count = shown; dropMesh.instanceMatrix.needsUpdate = true;

    // ---------- dinosaur, sharks, hat stall, treasure chest ----------
    if (afloat) wash(dt, t, ux, uz, turned, jump, fly, playing); const wet = level.step(dt, t); if (wet && !G.wet && playing) sound.splash(); G.wet = wet && !(B.up && G.y > 0.6);
    if (wet && G.speed > 1 && (G.sprayT = (G.sprayT || 0) - dt) < 0) { G.sprayT = 0.045; G.side = !G.side; const sd = G.side ? 1 : -1; act.drops(at.set(x + sd * 1.05, 0.15, z + (random() - 0.4) * 3), 1, 1.8); }

    // ---------- camera: out in front on the title, behind the ute when playing ----------
    const want2 = (G.place !== 2 ? 1 : playing ? 0.55 : 0) * atan2(G.f * (roadX(G.s + 16 * G.f) - roadX(G.s)), 16); /* in the jungle the view turns less than the road does, and not at all on the start screen: the ute does the winding, and the moon keeps its place */ G.camYaw += (want2 - G.camYaw) * ease(3, dt);
    G.view += ((playing ? 1 : 0) - G.view) * ease(2.6, dt); if (abs(G.view - (playing ? 1 : 0)) < 0.002) G.view = playing ? 1 : 0;
    const v = G.view, big = max(car.c.tall || 0, 1.25 * smooth(B.k)), jumbo = car.c.sky ? 1 - v : 0, orbit = mix(PI + 0.86 - 0.36 * jumbo + (G.place === 2 ? 0 : 0.1 * sin(t * 0.25)), 0, v), dist = mix(10.4 + 2.6 * big + 11.5 * jumbo, 9.3 + 2.4 * big + 1.1 * max(0, car.back - 2.95), v) + sin(v * PI) * 2.5, up2 = mix(2.3 + 0.5 * big + 3.2 * jumbo, 4.7 + 2.1 * big, v), follow = mix(1, FOLLOW, v);
    const past = (G.run - BIG.at) * G.f, tummy = playing && G.place === 3 && fork.lane === 1 ? smooth((past + 14) / 10) * smooth((32 - past) / 9) : 0; // duck: under the very big sheep
    const ax = roadX(G.s) + follow * G.o * W, A2 = G.camYaw - G.look, ca = A2 + orbit; // stand here...
    G.tug = (G.tug || 0) + ((['chest', 'open', 'end', 'leap', 'gone'].includes(G.stage) && playing ? 0.22 : 1) - (G.tug || 0)) * ease(1.6, dt); /* nobody's on a rope behind them at the treasure */ const dist2 = dist + (afloat ? G.river.back * mix(0.22, G.tug, v) * (1 - sin(G.look) ** 2) /* (closer in as they turn round, or it would go through the trees) */ : 0) + 1.5 * max(jets.k, 0.7 * smooth((G.speed - 15) / 9)) * v; camera.position.set(ax - sin(ca) * dist2, up2 + 0.8 * sin(G.look) ** 2 - (afloat ? ((2.2 + G.river.up) * duck(G.run - dist2 * cos(A2) * v) - G.river.up * G.tug) * v : level.low() * mix(0.7, 2.0, car.c.tall || 0)) - tummy * 2.1 * big, z + cos(ca) * dist2);
    const fwd = mix(0, afloat ? 4.4 : 7, v); look.set(ax + sin(A2) * fwd, mix(0.1 + 1.1 * big + 1.5 * jumbo, 1.15 + 0.3 * big, v), z - cos(A2) * fwd);
    if (sky) { // it starts just behind the passenger's head, and zooms up and out until the whole jumbo fits in
      const q = smooth(G.zoom), a = A2, off = mix(1.5, sky.back + 7 * max(jets.k, 0), q), n = mix(16, 24, q), side = mix(roadX(G.s) + G.o * W, ax, q); camera.position.set(side - sin(a) * off, G.alt + mix(13.5, sky.up, q) + 7 * sin(q * PI) + 2 * sin(G.look) ** 2, z + cos(a) * off); look.set(side + sin(a) * n, G.alt + mix(7, -2.5, q), z - cos(a) * n);
    } camera.lookAt(look);
    const special = playing && level.camera(camAt, camLook); G.peek += ((special ? 1 : 0) - G.peek) * ease(level.cutting ? 6 : special ? 2.6 : 3.2, dt); if (!special && G.peek < 0.003) G.peek = 0;
    if (G.peek > 0) { const k = G.peek * G.peek * (3 - 2 * G.peek); camera.position.lerp(camAt, k); look.lerp(camLook, k); }
    if (G.place === 2 && !sky) { G.quake = max(0, G.quake - dt * 1.6); camera.position.y += heave(camera.position.z) + 0.10 * G.quake * sin(t * 38); look.y += heave(look.z) + 0.55 * v * (1 - G.peek); } // carried along by the breathing
    if (G.place === 3 && !sky) { const at0 = hillAt(x, z), under = hillAt(camera.position.x, camera.position.z); camera.position.y += mix(max(mix(at0, under, 0.45), under - 1.4), at0, G.peek); look.y += mix(mix(at0, hillAt(look.x, look.z), 0.5), at0, G.peek) + 1.1 * level.gaze(dt) * (1 - G.peek); } // up hill and down dale
    if (B.up && G.y > 0 && !jump) { camera.position.y += 0.5 * G.y * (1 - G.peek); look.y += 0.62 * G.y * (1 - G.peek); } if (B.quake > 0) { B.quake = max(0, B.quake - dt * 2.6); camera.position.y += 0.16 * B.quake * sin(t * 40); }
    if (v < 1) { const fx = look.x - camera.position.x, fz = look.z - camera.position.z, l = hypot(fx, fz); const by = (1.15 + 1.7 * jumbo) * (1 - v); look.x += fz / l * by; look.z -= fx / l * by; } // on the start screen the ute sits a little to the right, beside the pictures of the places
    camera.lookAt(look); camera.updateMatrixWorld(); if (sky) { shared.uUnder.value = (G.place === 2 ? 1.2 : 0.85) * brow(camera.position.y); shared.uHigh.value = max(0, camera.position.y - 10); }
    const h = $('hint'), tell = playing && level.hint(at); if (tell) { at.y += lift(at.x, at.z, camera.position); at.project(camera); h.style.transform = `translate(${((at.x + 1) / 2 * innerWidth).toFixed(1)}px, ${((1 - at.y) / 2 * innerHeight).toFixed(1)}px)`; } if (tell !== h.on) { h.on = tell; h.style.display = tell ? 'block' : 'none'; }
    // the picture of a hand on a button: when a creature is hungry, and for the first few things to jump for
    const job = G.mode === 'collect', press = (steering && saved.robot === 1 && canStand()) || playing && job && G.stage === 'go' && G.f > 0 && !turning && spring.t < 0 && (level.hungry || ((G.tally.high || 0) < 5 && coins.some((c) => !c.gone && high(c) && c.fly < 0 && ahead(c) > (sky ? 6 : -1) && ahead(c) < (sky ? 34 : 9) && ours(c) && abs(coinX(c) - x) < 4.2 * W))), tapAt = $('tap');
    if (press) { act.mateHead(at); at.y += lifted(at.x, at.z); at.project(camera); tapAt.style.transform = `translate(${((at.x + 1) / 2 * innerWidth).toFixed(1)}px, ${((1 - at.y) / 2 * innerHeight).toFixed(1)}px)`; } if (press !== tapAt.on) { tapAt.on = press; tapAt.className = press ? 'on' : ''; }
    const ready = steering && canStand(); if (ready !== B.shown) { B.shown = ready; document.body.classList.toggle('botready', ready); } const able = playing && G.stage === 'go' && G.run < lastTurn() && !level.cutting && !level.tied && (G.f < 0 || turning || (G.run > 14 && missed())); if (able !== G.able) { G.able = able; document.body.classList.toggle('turnable', able); }
    land.update(G.s, camera.position, t, !playing, G.back); if (afloat) stream.step(END, playing, END - G.run < 300); weather.step(dt);
    sound.motor(playing && leap < 0 && !!car.c.engine && !B.up, clamp(abs(G.vo) / 8 + (zip > 1 ? 0.7 * min(1, G.speed / 26) : 0), 0, 1), car.c.engine); sound.siren(car.c.voice, playing && sound.isSiren(car.c.voice) && G.stage === 'go' && G.siren > 0 ? 0.85 : 0);
  }

  // ---------- go ----------
  // Once the graphics chip has the scenery, the game's own copy of it can go: that's half the memory. (If the chip ever loses it, say because the TV slept, start again)
  const drop = function () { this.array = null; }; for (const l of lands) l.root.traverse((m) => { if (m.geometry && m.geometry.boundingSphere) for (const a of [...Object.values(m.geometry.attributes), m.geometry.index]) if (a) a.onUpload(drop); });
  canvas.addEventListener('webglcontextlost', () => location.reload());
  if (saved.car !== 'ute' && saved.car !== 'dino') await garage.load(saved.car).catch(() => { saved.car = 'ute'; }); // what they were driving last time
  for (const l of lands) l.showAll(true); mount(DINO); ride.colour([24, 154, 148]); gift.visible = true; toys.show(TOYS.map((q) => q.id)); step(0.016); halves.forEach((h) => { h.g.visible = true; }); rideShade.visible = garage.shade.visible = botShade.visible = bot.root.visible = flyKey.visible = tailKey.visible = gift.visible = wool.visible = true; pal.showAll(true); level.showAll(true); weather.showAll(true); for (const m of [coinMesh, coinFar, coinShade, ...loonMesh, dustMesh, goldMesh, dropMesh]) m.count = 1; renderer.compile(scene, camera); renderer.render(scene, camera); opened(0); builder.step(0.016); ute.visible = true; renderer.compile(builder.scene, builder.camera); builder.paint(); builder.close(); easel.dispose(); easel = null; weather.showAll(false); garage.shade.visible = botShade.visible = bot.root.visible = flyKey.visible = tailKey.visible = false; pal.showAll(false); mount(quick(saved.car)); gift.visible = wool.visible = false; dress(); purse(0); setCount(0, true); step(0.016); for (const l of lands) l.showAll(false); level.showAll(false); settle(saved.place); G.camYaw = roadSlope(G.s); level.fresh(); pal.fresh(!!G.river); weather.force('sun'); step(0.016); parked(); // warm everything up so nothing hitches later
  document.body.className = 'title'; $('loading').remove();
  let last = performance.now(), spent = 0;
  if (!window.ASSETS) fetch(asset('people.bin')).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => { closeUp = makeKit(unpack(b)); builder.redress(); }).catch(() => { /* the lighter models still work */ });
  function frame(now) {
    requestAnimationFrame(frame); const dt = clamp((now - last) / 1000, 0.001, 0.05); last = now;
    const from = performance.now(); stats.sound = sound.tend(dt); stats.tick(now, spent); // before drawing, because changing the picture size wipes it
    if (yard.on) readPad(dt); else if (builder.S.on) { readPad(dt); builder.step(dt); builder.paint(); } else { if (G.paused) readPad(dt); else step(dt); renderer.render(scene, camera); } spent = performance.now() - from;
  }
  requestAnimationFrame(frame);
  const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info'), chrome = /Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);
  machine = `${chrome ? 'Chromium ' + chrome[1] : 'browser ?'} · ${dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '?'} · ${innerWidth}×${innerHeight}`; about();
  window.__game = { jets, fire, yard, pad: readPad, bot, B, canStand, noRoom, standUp, foldUp, robotPress, tailKey, flyKey, fork, gap, mid, laneX, hillAt, split, wool, coinX, layCoins, heave, ute, roadX, settle, lands, mount, ride, garage, bring, quick, get car() { return car; }, pal, treats, toys, spring, tap, turnRound, grabCoin, coinS, ahead, full, gift, about, get riding() { return riding; }, G, coins, renderer, stats, ptr, camera, step, scene, level, go, act, choose, stick, builder, saved, dress, buddy, driver, weather }; // for testing

  // TVs hang on to old copies, so check whether a newer one has been published
  if (!window.ASSETS) fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then(({ version }) => {
    if (version !== VERSION && new URLSearchParams(location.search).get('v') !== String(version)) location.replace(`?v=${version}`);
  }).catch(() => {});
}
start().catch((e) => { broken(e && e.message || e); if ($('loading')) window.stuck(); });
