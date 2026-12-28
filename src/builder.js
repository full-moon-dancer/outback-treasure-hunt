// The dressing-up screen: build the collector and the driver from clay pieces, and paint the ute.
import * as THREE from 'three';
import { clay, shadowMaterial, shared } from './clay.js';
import { SHADOWS, LIGHT } from './baked.js';
import { HATS, STYLES, TOPS, LEGS, SKINS, HAIRS, DYES, COSTUMES, PAINTS, TOYS, JAR, makePerson } from './people.js';
import { CLAY } from './baked.js';
import { saved, keepNow } from './saved.js';
import { putNumber } from './numbers.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id), { sin, cos, PI, min, max, exp, abs } = Math, ease = (r, dt) => 1 - exp(-r * dt);
const ROWS = ['hat', 'hair', 'top', 'legs'], TABLE = { hat: HATS, hair: STYLES, top: TOPS, legs: LEGS };

export function makeBuilder({ kit, near, blob, shadowMap, ute, paint, toys, onDone, onCoins, worn }) { // worn: the presents that are on the ute at the moment
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(17, 16 / 9, 1, 200), page = $('builder');
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { a: { value: 1.78 }, uDent: shared.uDent }, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }` })); wall.renderOrder = -10; wall.frustumCulled = false; scene.add(wall);
  const mat = clay({ lump: 0.4, freq: 0.7, round: true }), me = makePerson(near, mat), stand = new THREE.Mesh(kit.get('stand'), clay({ lump: 0.4, freq: 0.4, round: true })); scene.add(me.root, stand);
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-PI / 2); const shade = new THREE.Mesh(flat, shadowMaterial(blob, 0.8)); shade.position.y = 0.012; shade.renderOrder = -4; stand.renderOrder = -8; scene.add(shade);
  const round = new THREE.CircleGeometry(3.7, 40); round.rotateX(-PI / 2); { const p = round.attributes.position, h = SHADOWS.ute; for (let i = 0; i < p.count; i++) round.attributes.uv.setXY(i, (p.getX(i) / h + 1) / 8, 1 - (p.getZ(i) / h + 1) / 8); }
  const under = new THREE.Mesh(round, shadowMaterial(shadowMap, 0.8)); under.renderOrder = -4; scene.add(under); // the ute's own shadow, cut to fit the turntable
  const DOWN = new THREE.Vector3(0, -1, 0), dir = new THREE.Vector3(), q = new THREE.Quaternion(), look = new THREE.Vector3();
  const S = { on: false, who: 0, t: 0, air: 0, up: 0, pop: 9, party: 0, home: null, look: null, before: null, ute: 'teal', turn: 0, box: false, back: false }; // box: looking at the presents instead of the paint. back: turned round to show the tray

  // ---------- the buttons ----------
  const el = (html, parent) => { const d = document.createElement('div'); d.innerHTML = html; const e = d.firstElementChild; parent.appendChild(e); return e; };
  const arrows = ROWS.flatMap((k, i) => [-1, 1].map((d) => { const b = el(`<button class="arr r${i} ${d < 0 ? 'l' : ''}" aria-label="${d < 0 ? 'previous' : 'next'} ${k}"><img src="${page.dataset.arrow}" alt=""></button>`, page); b.onclick = () => flip(k, d); return b; }));
  ROWS.forEach((k, i) => { const p = el(`<img class="what r${i}" src="${page.dataset[k]}" alt="">`, page); p.onclick = () => flip(k, 1); }); // a picture of what each pair of arrows changes
  const tiles = Array.from({ length: 12 }, (_, i) => { const b = el('<button class="tile"><i></i><span></span></button>', $('shelf')); b.onclick = () => take(i); return b; });
  const pots = ['skin', 'tint', 'dye'].map((k) => { const b = $('pot-' + k); b.onclick = () => dip(k); return b; });
  const brew = pots.map((b) => { // the pots are coloured once, when they change, so the TV has nothing extra to do for every picture
    const c = b.querySelector('canvas'), g = c.getContext('2d'), pic = new Image(); let colour = '#fff'; const draw = () => { if (!pic.naturalWidth) return; const [w, h] = [c.width, c.height]; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.drawImage(pic, 0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = colour; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-in'; g.drawImage(pic, 0, 0, w, h); };
    pic.onload = draw; pic.src = c.dataset.pot; return (to) => { if (to !== colour) { colour = to; draw(); } };
  });
  const tabs = [0, 1, 2].map((i) => { const b = $('who' + i); b.onclick = () => { if (S.who !== i) { settle(); show(i); sound.click(); } }; return b; });
  $('done').onclick = () => { settle(); store(); onDone(); }; $('buy').onclick = buy; $('tabpaint').onclick = () => boxes(false); $('tabtoys').onclick = () => boxes(true);
  const boxes = (on) => { if (S.box === on) return; settle(); S.box = on; S.back = false; sound.click(); fresh(); };

  const owns = (t) => !t.price || saved.owned.includes(t.id), locked = (id) => COSTUMES.find((c) => c.id === id && !owns(c));
  const wanted = () => (S.who === 2 ? PAINTS.find((p) => p.id === S.ute && !owns(p)) : S.look && ['hat', 'top', 'legs'].map((k) => locked(S.look[k])).find(Boolean)); // something you are only trying on
  function settle() { // put back anything that hasn't been bought
    if (S.who === 2) { if (wanted()) S.ute = saved.ute; saved.ute = S.ute; paint.set(S.ute); } else if (S.look) { for (const k of ['hat', 'top', 'legs']) if (locked(S.look[k])) S.look[k] = S.before[k]; saved.looks[S.who] = S.look; }
  }
  const store = () => keepNow();
  function show(who) {
    S.who = who; S.ute = saved.ute; S.back = false; if (who < 2) { S.look = { ...saved.looks[who] }; S.before = { ...S.look }; me.wear(S.look); } else S.look = null;
    me.root.visible = who < 2; ute.visible = who === 2; S.pop = 0; page.classList.toggle('car', who === 2); tabs.forEach((b, i) => b.classList.toggle('on', i === who)); fresh();
  }
  function fresh() { // bring every button up to date
    const list = S.who === 2 ? PAINTS : COSTUMES, w = wanted(), gifts = S.who === 2 && S.box; $('tabpaint').classList.toggle('on', !S.box); $('tabtoys').classList.toggle('on', S.box);
    tiles.forEach((b, i) => { b.classList.toggle('toy', gifts); b.classList.toggle('shut', gifts && !saved.won.includes(TOYS[i].id));
      if (gifts) { const { id } = TOYS[i], won = saved.won.includes(id), n = won ? i : 12; b.firstChild.style.backgroundPosition = `${(n % 7) * 100 / 6}% ${Math.floor(n / 7) * 100}%, center`; b.classList.toggle('on', won && worn().includes(id)); b.lastChild.textContent = ''; delete b.lastChild.dataset.n; b.setAttribute('aria-label', won ? id : 'a present still to win'); return; }
      const t = list[i], n = i + (S.who === 2 ? 12 : 0), on = S.who === 2 ? S.ute === t.id : ROWS.every((k) => k === 'hair' || S.look[k] === t.wear[k]); b.firstChild.style.backgroundPosition = `${(n % 6) * 20}% ${Math.floor(n / 6) * 100 / 3}%`; b.classList.toggle('on', on); if (owns(t)) { b.lastChild.textContent = ''; delete b.lastChild.dataset.n; } else putNumber(b.lastChild, t.price); b.setAttribute('aria-label', t.id); });
    if (S.look) { const top = TOPS[S.look.top], own = CLAY[Object.keys(top.dye)[0]]; [SKINS[S.look.skin], HAIRS[S.look.tint], DYES[S.look.dye] || own].forEach((c, i) => brew[i](c)); }
    $('buy').style.display = w ? '' : 'none'; if (w) { putNumber($('cost2'), w.price); $('buy').classList.toggle('poor', saved.coins < w.price); } putNumber($('jar'), saved.coins); $('heap2').style.transform = `translateY(${(100 - 96 * min(1, saved.coins / JAR) ** 0.9).toFixed(1)}%)`;
  }
  const changed = () => { if (S.look) me.wear(S.look); else paint.set(S.ute); S.pop = 0; fresh(); };
  function flip(k, d) { // one piece at a time
    { const list = Object.keys(TABLE[k]).filter((id) => !locked(id)), i = list.indexOf(S.look[k]); S.look[k] = list[(i + d + list.length) % list.length]; }
    S.air = k === 'hair' ? 4 : 0; sound.swipe(); changed(); // the hat floats up while you choose hair
  }
  const BEHIND = ['dog', 'flag', 'balloons', 'pinwheel', 'rockets', 'flowers'];
  function take(i) { // a whole costume, or a coat of paint, or a present to put on or take off
    if (S.who === 2 && S.box) { const { id } = TOYS[i]; if (!saved.won.includes(id)) { sound.thud(); const b = tiles[i]; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; } const at = worn().indexOf(id); for (const l of new Set([saved.toys, worn()])) { const j = l.indexOf(id); if (at < 0 && j < 0) l.push(id); else if (at >= 0 && j >= 0) l.splice(j, 1); } toys.show(worn()); S.back = BEHIND.includes(id); if (at < 0) { toys.pop(id); sound.boing(); } else sound.swipe(); keepNow(); S.pop = 0; fresh(); return; }
    if (S.who === 2) { const p = PAINTS[i]; if (S.ute === p.id && !owns(p)) return buy(); S.ute = p.id; } else { const c = COSTUMES[i]; if (!owns(c) && ROWS.every((k) => k === 'hair' || S.look[k] === c.wear[k])) return buy(); Object.assign(S.look, c.wear, { dye: i ? 0 : S.look.dye }); }
    S.air = 0; sound.squelch(); changed();
  }
  function dip(k) { const n = { skin: SKINS, tint: HAIRS, dye: DYES }[k].length; S.air = k === 'tint' ? 4 : 0; if (k === 'tint' && S.look.hair === 'bald') S.look.hair = 'short'; else S.look[k] = (S.look[k] + 1) % n; sound.squelch(); changed(); }
  function buy() {
    const w = wanted(); if (!w) return; const wag = (e) => { e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); };
    if (saved.coins < w.price) { sound.oops(); wag($('buy')); wag($('jar').parentNode); return; }
    saved.coins -= w.price; saved.owned.push(w.id); onCoins(); sound.pay(min(8, w.price)); sound.hooray(); S.party = 2.2; S.pop = 0; settle(); keepNow(); fresh();
  }

  return {
    S, scene, camera, redress() { if (S.look) me.wear(S.look); },
    open(who = 0) { S.on = true; S.t = 0; S.air = S.up = 0; S.home = ute.parent; scene.add(ute); ute.matrixAutoUpdate = true; ute.position.set(0, 0, 0); ute.rotation.set(0, 0, 0); ute.scale.set(1, 1, 1); for (const h of ute.children) { h.position.z = 0; h.rotation.x = 0; } document.body.classList.add('build'); show(who); },
    close() { S.on = false; S.home.add(ute); ute.visible = true; document.body.classList.remove('build'); },
    step(dt) {
      S.t += dt; S.pop += dt; S.party = max(0, S.party - dt); const t = S.t, car = S.who === 2, H = innerHeight, u = min(H / 100, innerWidth / 178), size = car ? 8.4 : 3.3, D = car ? 28.7 : 11.3; shared.uTime.value = t;
      const hop = S.pop < 0.55 ? sin(S.pop / 0.55 * PI) : 0, squash = S.pop < 0.9 ? 0.1 * sin(S.pop * 16) * exp(-S.pop * 4) : 0;
      if (!car) { // a hop and a twirl, so you see the back as well
        const k = min(1, S.pop / 0.75), spin = (1 - (1 - k) * (1 - k)) * PI * 2, party = S.party > 0; me.root.rotation.y = PI + 0.35 + 0.42 * sin(t * 0.6) + (S.pop < 0.75 ? spin : 0); me.root.position.y = 0.24 * hop + (party ? 0.18 * abs(sin(t * 9)) : 0); me.root.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5);
        me.head.rotation.set(0, 0.1 * sin(t * 0.9), 0.05 * sin(t * 1.7)); me.legs.rotation.y = 0; me.sway(t, 3 + 4 * hop); S.air = max(0, S.air - dt); S.up += ((S.air > 0 ? 1 : 0) - S.up) * ease(S.air > 0 ? 9 : 12, dt); if (!S.air && S.up < 0.02) S.up = 0; me.air(S.up, t);
        me.arms.forEach((a, i) => { const s = i ? 1 : -1; if (party || S.pop < 0.5) dir.set(s * (0.6 + 0.2 * sin(t * 16)), 1, 0.1); else if (i && t % 9 < 1.6) dir.set(0.7 + 0.3 * sin(t * 9), 1, -0.15); else dir.set(s * 0.62, -0.8 + 0.05 * sin(t * 2.2), -0.05); q.setFromUnitVectors(DOWN, dir.normalize()); a.quaternion.slerp(q, ease(12, dt)); });
      } else { ute.position.y = 0.22 * hop + (S.party > 0 ? 0.2 * abs(sin(t * 9)) : 0); ute.scale.set(1 - squash * 0.3, 1 + squash * 0.7, 1 - squash * 0.3); S.turn += ((S.back ? 1.75 : 0) - S.turn) * ease(3.5, dt); toys.step(dt, t, 3, 0, 0.6 * sin(t * 0.8)); }
      const r = car ? 3.75 : 0.86; stand.scale.set(r, car ? 1.6 : 1, r); shade.scale.set(1.35, 1, 1.35); shade.position.y = 0.014; shade.visible = !car; under.visible = car; under.position.set(-LIGHT[0] * ute.position.y * 0.6, 0.03, -LIGHT[2] * ute.position.y * 0.6);
      // stand the camera so the turntable sits on the left, next to the shelf
      const a = car ? PI + 0.8 + S.turn + (0.55 - 0.1 * S.turn) * sin(t * 0.45) : 0.35, right = 43.5 / 100 * size, up = car ? 0.3 : 0.12, rx = cos(a), rz = car ? sin(a) : -sin(a), bx = car ? -sin(a) : sin(a), bz = cos(a), mid = car ? 1.75 : 1.3;
      camera.aspect = innerWidth / H; camera.fov = 2 * Math.atan(size / 2 * (H / (100 * u)) / D) * 180 / PI; camera.near = D * 0.7; camera.far = D * 1.5; camera.updateProjectionMatrix(); // a snug range keeps touching surfaces from flickering
      wall.material.uniforms.a.value = camera.aspect;
      look.set(rx * right, mid, rz * right); camera.position.set(look.x + bx * D * cos(up), mid + sin(up) * D, look.z + bz * D * cos(up)); camera.lookAt(look);
    },
  };
}
