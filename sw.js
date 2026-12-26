// Erzeugt von quelle/build.mjs
const NAME = 'roemerbrief-ad8ea3d40c';
const DATEIEN = ["./","app.js","app.css","lizenzen.html","manifest.webmanifest","icon-192.png","fonts/commissioner-greek-wght-normal.woff2","fonts/commissioner-latin-ext-wght-normal.woff2","fonts/commissioner-latin-wght-normal.woff2","fonts/gentium-plus-greek-400-normal.woff2","fonts/gentium-plus-greek-700-normal.woff2","fonts/gentium-plus-greek-ext-400-normal.woff2","fonts/gentium-plus-greek-ext-700-normal.woff2","fonts/gentium-plus-latin-400-normal.woff2","fonts/gentium-plus-latin-700-normal.woff2","fonts/gentium-plus-latin-ext-400-normal.woff2","fonts/gentium-plus-latin-ext-700-normal.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('roemerbrief-') && x !== NAME).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
// Zuerst das Netz, damit Änderungen sofort ankommen; ohne Netz aus dem Speicher. Schriften immer aus dem Speicher.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const ausSpeicher = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(u.pathname.includes('/fonts/') ? ausSpeicher().then((r) => r || fetch(e.request)) : fetch(e.request).catch(() => ausSpeicher().then((r) => r || Response.error())));
});
