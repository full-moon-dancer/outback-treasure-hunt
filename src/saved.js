// What the game remembers for next time. It stays inside this browser: no names, and nothing is ever sent anywhere.
import { CARS } from './cars.js';
import { JAR, FIRST, HATS, STYLES, TOPS, LEGS, SKINS, HAIRS, DYES, PAINTS, COSTUMES, TOYS } from './people.js';
const KEY = 'outback-treasure-hunt'; // the game's first name. It stays: coins, hats and paint are kept under it on every TV that has played
export const nextSnow = () => 4 + Math.floor(Math.random() * 3); // drives at the farm to go before it snows again: about one in six
export const nextMist = () => 11 + Math.floor(Math.random() * 2); // drives to go: fog comes every 12 or 13, picked afresh each time
export const saved = { coins: 0, owned: [], looks: FIRST.map((l) => ({ ...l })), ute: 'teal', dry: 4, mist: nextMist(), snow: 3, car: 'ute', paints: {}, won: [], toys: [], bare: 1, found: 0, place: 0, robot: 0 }; // car: what they drive, from the garage. ute: its colour, and paints: the colours of all the others, if they've been changed. coins: what they have to spend. won: presents they've ever had from the coin jar. toys: the ones put on the ute for good, in the dressing-up screen; any others last for one drive. bare: made since that was so. found: how many new places they've reached. place: the one they're in. robot: 1 once they have the golden key, 2 once they've used it
const num = (v, n) => (Number.isInteger(v) && v >= 0 && v < n ? v : 0);
export const tidy = (l, first) => { // never trust old notes: anything unknown goes back to the start
  l = l && typeof l === 'object' ? l : {}; const pick = (k, table) => (Object.prototype.hasOwnProperty.call(table, l[k]) ? l[k] : first[k]);
  return { hat: pick('hat', HATS), hair: pick('hair', STYLES), top: pick('top', TOPS), legs: pick('legs', LEGS), skin: num(l.skin, SKINS.length), tint: num(l.tint, HAIRS.length), dye: l.dye === undefined ? first.dye : num(l.dye, DYES.length) };
};
try {
  const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') {
    saved.coins = Number.isInteger(s.coins) && s.coins >= 0 ? Math.min(s.coins, JAR) : 0; const things = [...COSTUMES, ...PAINTS].filter((t) => t.price).map((t) => t.id); saved.owned = Array.isArray(s.owned) ? things.filter((t) => s.owned.includes(t)) : [];
    saved.found = num(s.found, 4); saved.place = num(s.place, saved.found + 1); saved.robot = num(s.robot, 3);
    if (s.dry !== undefined) saved.dry = num(s.dry, 6); // sunny drives left before the next wet one
    if (Number.isInteger(s.mist)) saved.mist = num(s.mist, 13); if (Number.isInteger(s.snow)) saved.snow = num(s.snow, 7); if (CARS.some((c) => c.id === s.car)) saved.car = s.car;
    const toys = (l) => (Array.isArray(l) ? TOYS.map((t) => t.id).filter((t) => l.includes(t)) : []); saved.won = toys(s.won); saved.toys = s.bare === 1 ? toys(s.toys).filter((t) => saved.won.includes(t)) : [];
    saved.looks = FIRST.map((f, i) => tidy(Array.isArray(s.looks) ? s.looks[i] : null, f)); if (PAINTS.some((p) => p.id === s.ute && (!p.price || saved.owned.includes(p.id)))) saved.ute = s.ute;
    if (s.paints && typeof s.paints === 'object') for (const { id } of CARS) if (id !== 'ute' && PAINTS.some((p) => p.id === s.paints[id] && (!p.price || saved.owned.includes(p.id)))) saved.paints[id] = s.paints[id];
  }
} catch (e) { /* first time here, or not allowed to remember */ }
export const paintOf = (id) => (id === 'ute' ? saved.ute : saved.paints[id] || 'own'), repaint = (id, paint) => { if (id === 'ute') saved.ute = paint; else if (paint === 'own') delete saved.paints[id]; else saved.paints[id] = paint; };
let timer = 0;
export const keepNow = () => { clearTimeout(timer); timer = 0; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* playing on without remembering */ } };
export const keep = () => { if (!timer) timer = setTimeout(keepNow, 1500); };
addEventListener('pagehide', keepNow); document.addEventListener('visibilitychange', () => { if (document.hidden) keepNow(); });
