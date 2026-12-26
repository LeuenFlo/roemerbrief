// Baut die Webseite in den übergeordneten Ordner: npm install && npm run build
import { build } from 'esbuild';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

// Nur die benötigten Schriftschnitte (Griechisch und Latein)
let css = '';
for (const [ordner, dateien] of [['@fontsource/gentium-plus', ['400.css', '700.css']], ['@fontsource-variable/commissioner', ['wght.css']]])
  for (const d of dateien) for (const b of fs.readFileSync(`node_modules/${ordner}/${d}`, 'utf8').match(/@font-face \{[^}]*\}/g))
    if (/-(greek|greek-ext|latin|latin-ext)-(400|700|wght)/.test(b)) css += b.replace("'Commissioner Variable'", "'Commissioner'").replace(/,\s*url\([^)]*\.woff\)\s*format\([^)]*\)/, '').replace('./files/', `./node_modules/${ordner}/files/`) + '\n';
fs.writeFileSync('schriften.css', css);

await build({ entryPoints: { app: 'app.jsx' }, outdir: '..', bundle: true, minify: true, charset: 'utf8', target: 'es2020', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.woff2': 'file' }, assetNames: 'fonts/[name]', logLevel: 'info' });

const dateien = ['app.js', 'app.css', 'index.html', 'lizenzen.html'];
const h = createHash('sha1'); dateien.forEach((d) => h.update(fs.readFileSync('../' + d)));
const cache = ['./', ...dateien.slice(0, 2), 'lizenzen.html', 'manifest.webmanifest', 'icon-192.png', ...fs.readdirSync('../fonts').filter((f) => f.endsWith('.woff2')).map((f) => 'fonts/' + f)];
fs.writeFileSync('../sw.js', `// Erzeugt von quelle/build.mjs
const NAME = 'roemerbrief-${h.digest('hex').slice(0, 10)}';
const DATEIEN = ${JSON.stringify(cache)};
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('roemerbrief-') && x !== NAME).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
// Zuerst das Netz, damit Änderungen sofort ankommen; ohne Netz aus dem Speicher. Schriften immer aus dem Speicher.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const ausSpeicher = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(u.pathname.includes('/fonts/') ? ausSpeicher().then((r) => r || fetch(e.request)) : fetch(e.request).catch(() => ausSpeicher().then((r) => r || Response.error())));
});
`);
