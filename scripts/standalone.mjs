// Packs dist/ into one HTML file that opens by double-click (images are embedded).
import fs from 'node:fs';
import path from 'node:path';

const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const assets = {};
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return walk(p);
  const type = mime[path.extname(p).toLowerCase()];
  if (type) assets[path.relative('dist', p).replaceAll('\\', '/')] = `data:${type};base64,${fs.readFileSync(p).toString('base64')}`;
});
walk('dist/images');
let html = fs.readFileSync('dist/index.html', 'utf8');
html = html.replace('./images/brand/favicon.png', () => assets['images/brand/favicon.png']);
html = html.replace('<head>', () => `<head><script>window.__ASSETS__=${JSON.stringify(assets)}</script>`);
fs.mkdirSync('standalone', { recursive: true });
fs.writeFileSync('standalone/breakers.html', html);
console.log('standalone/breakers.html', (html.length / 1e6).toFixed(2), 'MB');
