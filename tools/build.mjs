// Bundles the game into the files the website serves. Run: npm run build
// With "single <file>" it also writes one self-contained page.
import { build } from 'esbuild';
import { readFileSync, readdirSync, writeFileSync, copyFileSync } from 'fs';
import { VERSION } from '../src/version.js';
const FONT = 'node_modules/@fontsource/chango/files/chango-latin-400-normal.woff2';
await build({ entryPoints: ['src/game.js', 'src/pads.js'], bundle: true, minify: true, format: 'iife', target: ['chrome87'], outdir: '.', legalComments: 'none', banner: { js: '/* Includes three.js, MIT licence, https://threejs.org */' } });
copyFileSync(FONT, 'img/font.woff2');
const page = readFileSync('src/page.html', 'utf8');
const inline = (k) => `data:image/webp;base64,${readFileSync(k).toString('base64')}`; // the loading picture travels inside the page, so it shows at once
const fill = (f, from = page) => from.replace(/\{\{([^}]+)\}\}/g, (_, k) => (k.startsWith('inline:') ? inline(k.slice(7)) : f(k === 'font' ? 'img/font.woff2' : k)));
writeFileSync('index.html', fill((k) => (k === 'script' ? `<script src="game.js?v=${VERSION}" onerror="stuck()"></script>` : `${k}?v=${VERSION}`)));
writeFileSync('pads.html', fill((k) => `${k}?v=${VERSION}`, readFileSync('src/pads.html', 'utf8')));
writeFileSync('version.json', JSON.stringify({ version: VERSION }) + '\n');
writeFileSync('.nojekyll', '');
const i = process.argv.indexOf('single');
if (i > 0) {
  const type = { webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', bin: 'application/octet-stream' };
  const data = (k) => `data:${type[k.split('.').pop()]};base64,${readFileSync(k).toString('base64')}`;
  writeFileSync(process.argv[i + 1], fill((k) => (k === 'script' ? `<script>window.ASSETS=${JSON.stringify({ ...Object.fromEntries(['models.bin', 'garden.bin', 'jungle.bin', 'farm.bin', 'shadows.png', 'shadows2.png', 'shadows3.png', 'shadows4.png', 'shadows5.png', ...readdirSync('rides').map((k) => 'rides/' + k)].map((k) => [k, data(k)])) })}</script>\n<script>${readFileSync('game.js', 'utf8').replace(/<\/script/g, '<\\/script')}</script>` : data(k)))
    .replace('</title>', '</title>\n<meta name="claude:search" content="A clay-style 3D driving game set in the Australian outback at sunset. Steer a ute down a dirt road by pointing, or click gold coins to collect them. Chunky plasticine look, big picture buttons, made for a TV browser.">'));
}
