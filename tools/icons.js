// Photographs clay models for the buttons. Used by tools/icons.mjs only.
import * as THREE from 'three';
import { clay, unpack, geometry, makeLumpTexture, shared } from '../src/clay.js';
(async () => {
  const M = unpack(await (await fetch('/tools/icons.bin')).arrayBuffer());
  shared.uTex.value = makeLumpTexture(); shared.uL.value = new THREE.Vector3(0.45, 0.62, 0.72).normalize(); shared.uSunDir.value = new THREE.Vector3(-0.7, 0.4, 0.2).normalize();
  const r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, alpha: true, preserveDrawingBuffer: true }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0, 0);
  window.shoot = (list, w, h, W, H) => {
    r.setPixelRatio(1); r.setSize(W, H); const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(18, W / H, 1, 100); cam.position.set(0, 0, h / 2 / Math.tan(9 * Math.PI / 180));
    for (const { n, x = 0, y = 0, z = 0, k = 1, rx = 0, ry = 0, rz = 0 } of list) { const m = new THREE.Mesh(geometry(M[n]), clay({ lump: n.startsWith('slab') ? 0.34 : 0.38, freq: n.startsWith('slab') ? 0.22 : 0.4, glow: 0.12 })); m.position.set(x, y, z); m.scale.setScalar(k); m.rotation.set(rx, ry, rz); s.add(m); }
    r.render(s, cam); return document.getElementById('c').toDataURL('image/png');
  };
})();
