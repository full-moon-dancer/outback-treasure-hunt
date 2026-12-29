// The people: what they can wear, and how the clay pieces snap together. The driver, the collector and
// the dressing-up screen all use the same person.
import * as THREE from 'three';
import { clay, geometry } from './clay.js';
import { BACKS, CLAY } from './baked.js';

export const SKINS = ['#f3b48e', '#fbd3b6', '#dc9c70', '#bb7a4b', '#8d5836', '#633f29'];
export const HAIRS = ['#5d3520', '#2b2226', '#ecbd55', '#cf6a2f', '#9a6533', '#e9e2d8', '#f27fb2', '#5a8fe0', '#8d5fd0'];
export const DYES = [null, '#ea3a2c', '#f58a1f', '#f7c325', '#5fb04a', '#1fa39b', '#3f86dd', '#8a5fd0', '#f27fb2', '#3a3446', '#f4eee4'];

// One line per piece. m: the model. paint: clay to swap for another colour. dye: which clay the paint pot changes, and how dark.
// over: how much hair the hat hides (top or all). arm: sleeve and glove colours.
export const HATS = {
  none: {}, bush: { m: 'hatBush', over: 'top', dye: { hat: 1, band: 0.45 } }, felt: { m: 'hatFelt', over: 'top', dye: { felt: 1, plait: 0.45 } }, cap: { m: 'hatCap', over: 'top' }, pink: { m: 'hatPink', over: 'top', dye: { pink: 1 } },
  dino: { m: 'hatDino', over: 'all', dye: { dino: 1, dinoDark: 0.7 } }, astro: { m: 'hatAstro', over: 'all', dye: { suitWhite: 1 } }, pirate: { m: 'hatPirate', over: 'top', dye: { pirate: 1 } },
  hero: { m: 'hatHero', dye: { heroTrim: 1 } }, cow: { m: 'hatCow', over: 'top', dye: { cowHat: 1 } }, roo: { m: 'hatRoo', over: 'all', dye: { roo: 1, rooLight: 1.5 } }, fire: { m: 'hatFire', over: 'top', dye: { helmet: 1 } },
  cat: { m: 'hatCat', over: 'all', dye: { cat: 1 } }, shark: { m: 'hatShark', over: 'all', dye: { sharkSkin: 1 } }, knight: { m: 'hatKnight', over: 'all', dye: { stripe: 1 } }, wizard: { m: 'hatWizard', over: 'top', dye: { robe: 1 } },
};
export const HAT_MODELS = Object.values(HATS).filter((h) => h.m).map((h) => h.m), hatLike = (m) => Object.values(HATS).find((h) => h.m === m) || {}; // everything the hat stall can sell
export const STYLES = { short: 'hairShort', long: 'hairLong', curly: 'hairCurly', pigs: 'hairPigs', spiky: 'hairSpiky', bun: 'hairBun', pony: 'hairPony', bob: 'hairBob', mohawk: 'hairMohawk', bald: null };
export const TOPS = {
  tee: { m: 'body', arm: ['shirt'], dye: { shirt: 1 } }, stripes: { m: 'bodyStripes', arm: ['shirt'], dye: { shirt: 1 } }, overalls: { m: 'bodyOveralls', arm: ['shirt'], dye: { shirt: 1 } },
  dino: { m: 'bodyDino', back: 'dino', arm: ['dino', 'dino'], dye: { dino: 1, dinoBelly: 1.5 } }, astro: { m: 'bodyAstro', back: 'pack', arm: ['suitWhite', 'button'], dye: { suitWhite: 1 } },
  pirate: { m: 'bodyPirate', arm: ['stripe'], dye: { stripe: 1 } }, hero: { m: 'bodyHero', back: 'cape', arm: ['hero', 'heroTrim'], dye: { hero: 1 } },
  cow: { m: 'bodyCow', arm: ['denim'], dye: { denim: 1 } }, roo: { m: 'bodyRoo', back: 'roo', arm: ['roo', 'roo'], dye: { roo: 1, rooLight: 1.5 } },
  fire: { m: 'bodyFire', arm: ['fire', 'leather'], dye: { fire: 1 } }, cat: { m: 'bodyCat', back: 'cat', arm: ['cat', 'cat'], dye: { cat: 1 } },
  shark: { m: 'bodyShark', back: 'shark', arm: ['sharkSkin', 'sharkSkin'], dye: { sharkSkin: 1 } }, knight: { m: 'bodyKnight', arm: ['steel', 'steelDark'], dye: { button: 1 } }, wizard: { m: 'bodyWizard', arm: ['robe'], dye: { robe: 1 } },
};
export const LEGS = {
  pants: { m: 'legs' }, shorts: { m: 'legsShorts', bare: true }, skirt: { m: 'legsSkirt', bare: true, dye: { skirt: 1 } },
  dino: { m: 'legsPaws', dye: { dino: 1 } }, astro: { m: 'legsBoots', paint: { navy: 'suitWhite', boot: 'panel', cuff: 'button' }, dye: { navy: 1 } }, pirate: { m: 'legsBoots', paint: { navy: 'pirate', boot: 'boot', cuff: 'leather' } },
  hero: { m: 'legsBoots', paint: { navy: 'hero', boot: 'heroTrim', cuff: 'heroTrim' }, dye: { navy: 1 } }, cow: { m: 'legsBoots', paint: { navy: 'denim' }, dye: {} }, roo: { m: 'legsPaws', paint: { dino: 'roo' }, dye: { dino: 1 } },
  fire: { m: 'legsBoots', paint: { navy: 'fire', boot: 'pirate', cuff: 'fireBand' }, dye: { navy: 1 } }, cat: { m: 'legsPaws', paint: { dino: 'cat' }, dye: { dino: 1 } }, shark: { m: 'legsPaws', paint: { dino: 'sharkSkin' }, dye: { dino: 1 } },
  knight: { m: 'legsBoots', paint: { navy: 'steel', boot: 'steelDark', cuff: 'steel' } }, wizard: { m: 'legsRobe', dye: { robe: 1 } },
};
// whole costumes, in the order they appear on the shelf; a price means it has to be bought once
export const COSTUMES = [
  { id: 'plain', wear: { hat: 'bush', top: 'tee', legs: 'pants' } }, { id: 'dino' }, { id: 'astro' }, { id: 'pirate' }, { id: 'hero' }, { id: 'cow' },
  { id: 'fire' }, { id: 'roo' }, { id: 'cat' }, { id: 'shark', price: 30 }, { id: 'knight', price: 40 }, { id: 'wizard', price: 50 },
].map((c) => ({ ...c, wear: c.wear || { hat: c.id, top: c.id, legs: c.id } }));
export const FIRST = [ // who you are until you change it: the collector, then the driver
  { hat: 'bush', hair: 'short', top: 'tee', legs: 'pants', skin: 0, tint: 0, dye: 0 },
  { hat: 'bush', hair: 'short', top: 'tee', legs: 'pants', skin: 0, tint: 0, dye: 3 },
];

export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const code = (c) => (c[0] << 16) | (c[1] << 8) | c[2];
const shadeOf = (h, k) => rgb(h).map((v) => Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k));

export function makeKit(M) { // hands out models, with some of their clay swapped for other colours
  for (const k in M) if (k.startsWith('hat')) { const m = M[k]; if (!m.lit) { m.lit = true; for (let i = 3; i < m.col.length; i += 4) { m.col[i] = Math.max(m.col[i], 118); m.nrm[i] = Math.sign(m.nrm[i] || 1) * Math.max(Math.abs(m.nrm[i]), 34); } } } // some light gets inside a hat, so it's never black in there
  const base = {}, cache = new Map(), g0 = (n) => base[n] || (base[n] = geometry(M[n])), below = {}, N = 56, W = 0.76, cell = (v) => Math.floor((v / W + 1) * N / 2);
  const underside = (hat) => { // how low each bit of a hat comes down, looking up at it from underneath
    if (below[hat]) return below[hat]; const { pos, idx } = M[hat], f = below[hat] = new Float32Array(N * N).fill(9);
    for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], d = (p, q) => Math.hypot(pos[p] - pos[q], pos[p + 2] - pos[q + 2]), n = Math.min(24, Math.ceil(Math.max(d(a, b), d(b, c), d(c, a)) / (W / N)));
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v, x = cell(pos[a] * w + pos[b] * u + pos[c] * v), z = cell(pos[a + 2] * w + pos[b + 2] * u + pos[c + 2] * v); if (x >= 0 && z >= 0 && x < N && z < N) f[z * N + x] = Math.min(f[z * N + x], pos[a + 1] * w + pos[b + 1] * u + pos[c + 1] * v); } }
    return f;
  };
  const SNUG = { hatCap: [0.455, 0.47, 0.34], hatPirate: [0.44, 0.44, 0.28] }; // hats with no brim: how low the edge is, how wide the hat is there, and how tightly hair is squeezed inside
  const squash = (name, hat) => { // under a hat with no brim, hair is squeezed in where the hat sits, and what sticks out beside it stays round but low
    const id = `${name}<${hat}`; if (base[id]) return base[id]; const m = M[name.slice(0, -3)], pos = m.pos.slice(), [low, rim, tight] = SNUG[hat], wide = name === 'hairBunHat' ? 1 : name === 'hairMohawkHat' ? 0.56 : rim; // a bun goes right up inside
    for (let i = 0; i < pos.length; i += 3) { const y = pos[i + 1], r = Math.hypot(pos[i], pos[i + 2]); if (y <= low) continue; if (r < wide) { const k = Math.min(1, tight / r); pos[i] *= k; pos[i + 2] *= k; pos[i + 1] = Math.min(y, low + 0.05); } else pos[i + 1] = low + 0.09 * Math.tanh((y - low) / 0.09); }
    return (base[id] = geometry({ ...m, pos: sink(pos, name) }));
  };
  const tuck = (name, hat) => { if (SNUG[hat]) return squash(name, hat); // hair pressed down so that it stays under this hat, and never pokes up through the brim
    const id = `${name}<${hat}`; if (base[id]) return base[id]; const f = underside(hat), pos = M[name].pos.slice(); for (let i = 0; i < pos.length; i += 3) { const x = cell(pos[i] * 1.015), z = cell(pos[i + 2] * 1.015); if (x < 0 || z < 0 || x >= N || z >= N) continue; let y = 9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (x + a >= 0 && z + b >= 0 && x + a < N && z + b < N) y = Math.min(y, f[(z + b) * N + x + a]); pos[i + 1] = Math.min(pos[i + 1], y - 0.012); }
    return (base[id] = geometry({ ...M[name], pos: sink(pos, name) }));
  };
  const sink = (pos, name) => { const thin = name === 'hairCurlyHat' ? 1.05 : 1.5; for (let i = 0; i < pos.length; i += 3) { const x = pos[i] / 0.34, y = (pos[i + 1] - 0.3) / 0.32, z = pos[i + 2] / 0.32, e = Math.hypot(x, y, z); if (e > thin || e < 0.5 || y < -0.1 || z > -0.27 * e) continue; const k = Math.min(1, 0.9 / e); pos[i] *= k; pos[i + 1] = 0.3 + y * 0.32 * k; pos[i + 2] *= k; } return pos; }; // under a hat there's no fringe: what little of it would show is only specks, so it goes inside the head
  return {
    has: (name) => !!M[name],
    get(name, swap, hat) { // swap: { clay name: [r, g, b] }. hat: for hair, the hat it has to fit under
      const keys = swap ? Object.keys(swap) : []; if (!keys.length) return g0(name);
      const id = name + JSON.stringify(swap) + (hat || ''); let g = cache.get(id); if (g) return g;
      const a = hat ? tuck(name, hat) : g0(name), to = new Map(keys.map((k) => [code(rgb(CLAY[k])), swap[k]])), col = new Uint8Array(M[SNUG[hat] ? name.slice(0, -3) : name].col);
      for (let i = 0; i < col.length; i += 4) { const c = to.get((col[i] << 16) | (col[i + 1] << 8) | col[i + 2]); if (c) { col[i] = c[0]; col[i + 1] = c[1]; col[i + 2] = c[2]; } }
      g = new THREE.BufferGeometry(); g.setAttribute('position', a.attributes.position); g.setAttribute('nrm', a.attributes.nrm); g.setAttribute('col', new THREE.BufferAttribute(col, 4, true)); g.setIndex(a.index); g.boundingSphere = a.boundingSphere;
      cache.set(id, g); return g; // only the colours are new, so even every combination is small
    },
  };
}
const swaps = (piece, dye) => { // the piece's own colours first, then the paint pot
  const s = {}; for (const k in piece.paint || {}) s[k] = rgb(CLAY[piece.paint[k]]); if (dye) for (const k in piece.dye || {}) s[k] = shadeOf(dye, piece.dye[k]); return s;
};
export const hatOf = (kit, look) => { const h = HATS[look.hat]; return h && h.m ? kit.get(h.m, swaps(h, DYES[look.dye])) : null; };

const trousers = (leg, dye, skin) => { const s = swaps(leg, dye), first = (...l) => { for (const k of l) if (s[k]) return s[k]; }, main = first('navy', 'dino', 'skirt', 'robe') || rgb(CLAY[leg.m === 'legsPaws' ? 'dino' : leg.m === 'legsSkirt' ? 'skirt' : leg.m === 'legsRobe' ? 'robe' : 'navy']); return { navy: main, cuff: leg.bare ? skin : main, boot: first('boot') || (leg.m === 'legsPaws' ? main : rgb(CLAY[leg.m === 'legsSkirt' ? 'shoe' : 'boot'])) }; }; // the same clothes, on legs that are sitting down
export function makePerson(kit, mat, { seated = false } = {}) {
  const root = new THREE.Group(), chest = new THREE.Group(), head = new THREE.Group(), back = new THREE.Group(), mesh = (p) => { const m = new THREE.Mesh(kit.get('face'), mat); m.frustumCulled = false; p.add(m); return m; };
  const legs = mesh(root); root.add(chest); const body = mesh(chest); chest.add(head, back); head.position.y = 0.98; const face = mesh(head), hair = mesh(head), hat = mesh(head), tail = mesh(back);
  const arms = [-1, 1].map((s) => { const a = mesh(chest); a.position.set(s * 0.27, 0.9, 0); return a; }); legs.visible = !seated; hair.scale.set(1.015, 1, 1.015); // hair sits just clear of the head, so no skin shows through it
  let sit = null; const me = {
    astride(how) { sit = how; legs.visible = !seated || !!how; }, // sitting where you can see their legs: 'ride' is astride, and 'sit' is on a chair
    root, chest, head, legs, arms, back, hat, look: null, kind: null,
    wear(look, bare) { // bare: the hat is gone, for now
      me.look = look; const top = TOPS[look.top] || TOPS.tee, leg = LEGS[look.legs] || LEGS.pants, dye = DYES[look.dye], sw = swaps(top, dye), skin = rgb(SKINS[look.skin]);
      body.geometry = kit.get(top.m, sw); legs.geometry = sit ? kit.get(sit === 'sit' ? 'legsSit' : 'legsRide', trousers(leg, dye, skin)) : kit.get(leg.m, leg.bare ? { ...swaps(leg, dye), skin } : swaps(leg, dye));
      const [sleeve, glove] = top.arm, has = (k) => sw[k] || rgb(CLAY[k]); arms.forEach((a) => { a.geometry = kit.get('arm', { shirt: has(sleeve), skin: glove ? has(glove) : skin }); });
      face.geometry = kit.get('face', { skin, cheek: skin.map((v, i) => Math.round(v * [0.98, 0.76, 0.83][i])) });
      me.kind = top.back || null; tail.visible = !!top.back && !seated; if (tail.visible) { tail.geometry = kit.get('back' + top.back[0].toUpperCase() + top.back.slice(1), top.back === 'cape' ? {} : sw); back.position.set(...BACKS[top.back]); }
      me.setHat(bare ? null : hatOf(kit, look), (HATS[look.hat] || {}).over, (HATS[look.hat] || {}).m);
    },
    air(k, t) { // hold the hat up in the air, to look at the hair underneath
      if (!hat.visible) return; const up = k > 0.02; hat.position.y = 0.66 * k + (up ? 0.025 * Math.sin(t * 3) * k : 0); hat.rotation.set(0.10 * k, 0, 0.10 * k * Math.sin(t * 2.1)); if (up === me.up) return; me.up = up;
      const m = STYLES[me.look.hair], over = up ? null : (HATS[me.look.hat] || {}).over; hair.visible = !!m && over !== 'all'; if (hair.visible) hair.geometry = kit.get(over === 'top' ? m + 'Hat' : m, { hair: rgb(HAIRS[me.look.tint]) }, over === 'top' && HATS[me.look.hat].m);
    },
    setHat(g, over, name) { // name: which hat it is, so the hair can be tucked under it
      me.up = false; hat.visible = !!g; if (g) hat.geometry = g; const m = STYLES[me.look.hair], cover = g ? over : null; hair.visible = !!m && cover !== 'all';
      if (hair.visible) hair.geometry = kit.get(cover === 'top' ? m + 'Hat' : m, { hair: rgb(HAIRS[me.look.tint]) }, cover === 'top' && name);
      if (seated && g && me.open) { hat.scale.y = 1; hat.position.y = 0; } else if (seated && g) { const top = g.boundingBox || (g.computeBoundingBox(), g.boundingBox), k = top.max.y > 0.76 ? 0.31 / (top.max.y - 0.45) : 1; hat.scale.y = k; hat.position.y = 0.45 * (1 - k); } // mind the roof
    },
    sway(t, speed) { // tails wag, capes flap
      if (!tail.visible) return; if (me.kind === 'cape') back.rotation.set(-0.02 - speed * 0.022 - 0.05 * Math.sin(t * 9), 0, 0.03 * Math.sin(t * 5)); else if (me.kind !== 'pack') back.rotation.set(0.05 * Math.sin(t * 7), 0.28 * Math.sin(t * 5), 0); else back.rotation.set(0, 0, 0);
    },
  };
  return me;
}

// what the coin jar has in it: twelve presents for the ute, won in this order
export const TOYS = ['surf', 'dog', 'flag', 'cat', 'pinwheel', 'balloons', 'duck', 'flowers', 'horns', 'rockets', 'teddy', 'sunnies'].map((id) => ({ id }));
export const JAR = 100, FILL = 20; // JAR: the most coins they can save up to spend. FILL: how many it takes to win a present while driving

// ---------- the ute's paint ----------
export const PAINTS = [
  { id: 'teal', c: '#189a93' }, { id: 'red', c: '#e23a2c' }, { id: 'yellow', c: '#f6b91d' }, { id: 'green', c: '#5aa83f' }, { id: 'blue', c: '#3a7fd8' }, { id: 'purple', c: '#8a5fd0' }, { id: 'pink', c: '#f07db0' }, { id: 'white', c: '#efe8dc' },
  { id: 'flames', c: '#33293f', kind: 2 }, { id: 'spots', c: '#7cb944', kind: 3 }, { id: 'rainbow', c: '#ffffff', kind: 1, price: 30 }, { id: 'gold', c: '#f7b91a', kind: 4, price: 60 },
];
export function cutClay(kit, M, name, clayName, g = kit.get(name)) { // sorts a model into the clay of one colour, and all the rest
  const want = code(rgb(CLAY[clayName])), c = M[name].col, a = [], b = [], ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const v = ix[i] * 4; (code([c[v], c[v + 1], c[v + 2]]) === want ? a : b).push(ix[i], ix[i + 1], ix[i + 2]); }
  return [a, b].map((list) => { const h = new THREE.BufferGeometry(); for (const k of ['position', 'nrm', 'col']) h.setAttribute(k, g.attributes[k]); h.setIndex(list); return h; });
}
export function splitUte(kit, M) { // the painted panels are drawn on their own, so they can have patterns
  const [panels, front] = cutClay(kit, M, 'uteFront', 'teal'), [tray, back] = cutClay(kit, M, 'uteBack', 'tray'); return { panels, front, tray, back };
}
export function utePaint() { // two materials, for the body and the tray, and a way to change them
  const mats = ['teal', 'tray'].map((n) => { const m = clay({ lump: 0.45, freq: 0.36, paint: true, rider: true }); m.userData.own = rgb(CLAY[n]).map((v) => v / 255); return m; });
  const set = (id) => { const p = PAINTS.find((q) => q.id === id) || PAINTS[0], c = rgb(p.c).map((v) => v / 255); mats.forEach((m, i) => { const plain = i === 1 && !p.kind, to = plain ? m.userData.own : c; m.uniforms.uTint.value.set(...to.map((v, k) => (v / m.userData.own[k]) ** 2)); m.uniforms.uKind.value = plain ? 0 : p.kind || 0; }); };
  set('teal'); return { mats, set };
}
