// Photographs clay models for the buttons. Used by tools/icons.mjs only.
import * as THREE from 'three';
import { clay, unpack, geometry, makeLumpTexture, shared } from '../src/clay.js';
import { WHEELS, TRAY_SPOT } from '../src/baked.js';
import { makeKit, makePerson, splitUte, utePaint, FIRST, COSTUMES } from '../src/people.js';
(async () => {
  const get = async (f) => unpack(await (await fetch(f)).arrayBuffer()), M = await get('/tools/icons.bin'), kitM = await get('/models.bin'), kit = makeKit(kitM), mat = clay({ lump: 0.4, freq: 1.1, glow: 0.1 }), parts = splitUte(kit, kitM);
  shared.uTex.value = makeLumpTexture(); shared.uL.value = new THREE.Vector3(0.45, 0.62, 0.72).normalize(); shared.uSunDir.value = new THREE.Vector3(-0.7, 0.4, 0.2).normalize();
  const r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, alpha: true, preserveDrawingBuffer: true }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0, 0);
  const person = (o) => { const p = makePerson(kit, mat); p.wear({ ...FIRST[0], ...(o.c ? COSTUMES.find((c) => c.id === o.c).wear : {}), ...o.w }); p.arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.z = s * (i && o.wave ? 2.5 : 0.55); }); if (o.headOnly) { p.legs.visible = false; p.chest.children.forEach((m) => { if (m !== p.head) m.visible = false; }); } const g = new THREE.Group(); p.root.rotation.y = Math.PI; g.add(p.root); return g; };
  const ute = (id) => { const g = new THREE.Group(), paint = utePaint(), skin = clay({ lump: 0.42, freq: 0.62, glow: 0.1 }); paint.set(id); for (const [q, m] of [[parts.panels, paint.mats[0]], [parts.front, skin], [parts.tray, paint.mats[1]], [parts.back, skin]]) g.add(new THREE.Mesh(q, m)); WHEELS.forEach((w) => { const m = new THREE.Mesh(kit.get('wheel'), mat); m.position.set(...w); g.add(m); }); return g; };
  const white = (names, holdout) => { const g = new THREE.Group(); for (const [n, at, rz] of names) { const src = kitM[n], col = new Uint8Array(src.col); for (let i = 0; i < col.length; i += 4) if (col[i] + col[i + 1] + col[i + 2] > 150) col[i] = col[i + 1] = col[i + 2] = 250; const m = new THREE.Mesh(geometry({ ...src, col }), clay({ lump: 0.4, freq: 1.1, glow: 0.3 })); m.position.set(...at); m.rotation.z = rz || 0; g.add(m); } if (holdout) { const m = new THREE.Mesh(kit.get('face'), new THREE.MeshBasicMaterial({ colorWrite: false })); m.renderOrder = -1; g.add(m); } const o = new THREE.Group(); g.rotation.y = Math.PI; o.add(g); return o; };
  window.shoot = (list, w, h, W, H) => {
    r.setPixelRatio(1); r.setSize(W, H); const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(18, W / H, 1, 100); cam.position.set(0, 0, h / 2 / Math.tan(9 * Math.PI / 180));
    for (const { n, person: who, ute: car, white: pale, holdout, x = 0, y = 0, z = 0, k = 1, rx = 0, ry = 0, rz = 0 } of list) { const m = who ? person(who) : car ? ute(car) : pale ? white(pale, holdout) : new THREE.Mesh(geometry(M[n]), clay({ lump: /slab|tile/.test(n) ? 0.34 : 0.38, freq: /slab|tile/.test(n) ? 0.22 : 0.4, glow: 0.12 })); m.position.set(x, y, z); m.scale.setScalar(k); m.rotation.set(rx, ry, rz); s.add(m); }
    r.render(s, cam); return document.getElementById('c').toDataURL('image/png');
  };
})();
