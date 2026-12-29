// A little photo booth: takes pictures of a ride in different colours, for the buttons.
import * as THREE from 'three';
import { shared, SUN_DIR } from './clay.js';

export const SNAP = [287, 252];
export function makeBooth(renderer) {
  const [W, H] = SNAP, scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(17, W / H, 10, 80), still = { uHeave: [0, 0, 0, 0], uHills: [0, 0] };
  // things: what to photograph, borrowed for a moment and put straight back. hide: what mustn't be in the picture. list: the colours. set: how to change the colour. Resolves to a canvas for each
  return function snap({ things, hide = [], list, set, turn = 0.86 }) {
    const across = Math.min(4, list.length), down = Math.ceil(list.length / across), target = new THREE.WebGLRenderTarget(W * across, H * down, { samples: 4, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); renderer.properties.get(target).__useRenderToTexture = false;
    const homes = things.map((t) => [t, t.parent, t.position.clone(), t.quaternion.clone(), t.visible]), seen = hide.map((h) => [h, h.visible]), was = {}; for (const k in still) { was[k] = shared[k].value.clone(); shared[k].value.set(...still[k]); } const sun = shared.uSunDir.value.clone(), mist = shared.uMist.value, storm = shared.uStorm.value, snow = shared.uSnow.value; shared.uSunDir.value.copy(SUN_DIR); shared.uMist.value = shared.uStorm.value = shared.uSnow.value = 0;
    for (const t of things) { scene.add(t); t.position.set(0, 0, 0); t.rotation.set(0, 0, 0); t.visible = true; } for (const h of hide) h.visible = false;
    const a = Math.PI + turn, up = 0.26, from = new THREE.Vector3(-Math.sin(a) * Math.cos(up), Math.sin(up), Math.cos(a) * Math.cos(up)), side = new THREE.Vector3(0, 1, 0).cross(from).normalize(), high = from.clone().cross(side), lim = [9, -9, 9, -9], box = new THREE.Box3(), v = new THREE.Vector3(); scene.updateMatrixWorld(true);
    scene.traverseVisible((m) => { if (!m.isMesh || m.material.uniforms.uP) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); box.copy(m.geometry.boundingBox); for (let i = 0; i < 8; i++) { v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(m.matrixWorld); const x = v.dot(side), y = v.dot(high); lim[0] = Math.min(lim[0], x); lim[1] = Math.max(lim[1], x); lim[2] = Math.min(lim[2], y); lim[3] = Math.max(lim[3], y); } }); // stand just far enough back to fit it all in
    const size = Math.max((lim[1] - lim[0]) * H / W, lim[3] - lim[2]) * 1.06, D = size / 2 / Math.tan(8.5 * Math.PI / 180), mid = side.clone().multiplyScalar((lim[0] + lim[1]) / 2).addScaledVector(high, (lim[2] + lim[3]) / 2); camera.position.copy(mid).addScaledVector(from, D); camera.lookAt(mid); camera.near = D * 0.6; camera.far = D * 1.5; camera.updateProjectionMatrix();
    const clear = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha(), auto = renderer.autoClear, back = renderer.getRenderTarget(); renderer.setClearColor(0, 0); renderer.autoClear = false; target.scissorTest = true;
    list.forEach((id, i) => { set(id); const x = (i % across) * W, y = Math.floor(i / across) * H; target.viewport.set(x, y, W, H); target.scissor.set(x, y, W, H); renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, camera); });
    renderer.setRenderTarget(back); renderer.setClearColor(clear, alpha); renderer.autoClear = auto; for (const [t, p, at, q, v] of homes) { p.add(t); t.position.copy(at); t.quaternion.copy(q); t.visible = v; } for (const [h, v] of seen) h.visible = v;
    for (const k in was) shared[k].value.copy(was[k]); shared.uSunDir.value.copy(sun); shared.uMist.value = mist; shared.uStorm.value = storm; shared.uSnow.value = snow;
    const buf = new Uint8Array(W * across * H * down * 4); return renderer.readRenderTargetPixelsAsync(target, 0, 0, W * across, H * down, buf).then(() => { target.dispose(); return list.map((id, i) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), pic = g.createImageData(W, H), x0 = (i % across) * W, y0 = Math.floor(i / across) * H, d = pic.data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = ((y0 + H - 1 - y) * W * across + x0 + x) * 4, t = (y * W + x) * 4, al = buf[s + 3]; if (!al) continue; const k = 255 / al; d[t] = buf[s] * k; d[t + 1] = buf[s + 1] * k; d[t + 2] = buf[s + 2] * k; d[t + 3] = al; } // soft edges come out mixed with nothing, so that's taken out again
      g.putImageData(pic, 0, 0); return c; }); });
  };
}
