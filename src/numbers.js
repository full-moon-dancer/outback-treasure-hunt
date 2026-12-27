// Numbers made of clay: every digit is cut from one picture that holds all ten.
const WIDE = [0.880, 0.604, 0.852, 0.800, 0.904, 0.768, 0.855, 0.788, 0.809, 0.843];
export const putNumber = (el, n) => { const t = String(n); if (el.dataset.n === t) return; el.dataset.n = t; el.setAttribute('aria-label', t); el.setAttribute('role', 'img');
  el.replaceChildren(...[...t].map((d) => { const i = document.createElement('i'), w = WIDE[d]; i.className = 'digit'; i.style.backgroundPosition = `${d * 100 / 9}% 0`; i.style.margin = `-.1em ${((w - 1.2) / 2).toFixed(3)}em`; return i; })); };
