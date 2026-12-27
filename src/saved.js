// What the game remembers for next time. It stays inside this browser: no names, and nothing is ever sent anywhere.
import { FIRST, HATS, STYLES, TOPS, LEGS, SKINS, HAIRS, DYES, PAINTS, COSTUMES } from './people.js';
const KEY = 'outback-treasure-hunt';
export const saved = { coins: 0, owned: [], looks: FIRST.map((l) => ({ ...l })), ute: 'teal', dry: 4 };
const num = (v, n) => (Number.isInteger(v) && v >= 0 && v < n ? v : 0);
export const tidy = (l, first) => { // never trust old notes: anything unknown goes back to the start
  l = l && typeof l === 'object' ? l : {}; const pick = (k, table) => (Object.prototype.hasOwnProperty.call(table, l[k]) ? l[k] : first[k]);
  return { hat: pick('hat', HATS), hair: pick('hair', STYLES), top: pick('top', TOPS), legs: pick('legs', LEGS), skin: num(l.skin, SKINS.length), tint: num(l.tint, HAIRS.length), dye: l.dye === undefined ? first.dye : num(l.dye, DYES.length) };
};
try {
  const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') {
    saved.coins = Number.isInteger(s.coins) && s.coins >= 0 ? Math.min(s.coins, 99999) : 0; const things = [...COSTUMES, ...PAINTS].filter((t) => t.price).map((t) => t.id); saved.owned = Array.isArray(s.owned) ? things.filter((t) => s.owned.includes(t)) : [];
    if (s.dry !== undefined) saved.dry = num(s.dry, 6); // sunny drives left before the next wet one
    saved.looks = FIRST.map((f, i) => tidy(Array.isArray(s.looks) ? s.looks[i] : null, f)); if (PAINTS.some((p) => p.id === s.ute && (!p.price || saved.owned.includes(p.id)))) saved.ute = s.ute;
  }
} catch (e) { /* first time here, or not allowed to remember */ }
let timer = 0;
export const keepNow = () => { clearTimeout(timer); timer = 0; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* playing on without remembering */ } };
export const keep = () => { if (!timer) timer = setTimeout(keepNow, 1500); };
addEventListener('pagehide', keepNow); document.addEventListener('visibilitychange', () => { if (document.hidden) keepNow(); });
