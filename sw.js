/* Lightly – Service Worker: App offline verfügbar machen.
   Bei Änderungen an index.html oder app.js die Versionsnummer erhöhen, damit Handys die neue Fassung laden. */
const VERSION = 'lightly-v13';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Nur eigene Dateien; Produktdatenbank (Open Food Facts) läuft immer live am Service Worker vorbei
  if (url.origin !== location.origin) return;
  // Zuerst Netz (für Updates). Bei schlechtem Netz nach 4 s oder offline: aus dem Speicher.
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const fromCache = async () => (await c.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' ? c.match('./index.html') : undefined);
    // Fehlerantwort (z. B. 404, weil die Seite abgeschaltet ist) → gespeicherte Fassung statt Fehlerseite
    const net = fetch(req).then(async res => { if (res.ok) { c.put(req, res.clone()); return res; } return (await fromCache()) || res; });
    net.catch(() => {});
    const slow = new Promise(r => setTimeout(r, 4000)).then(fromCache);
    try {
      const first = await Promise.race([net, slow]);
      if (first) return first;
      return await net;
    } catch (err) {
      return (await fromCache()) || Response.error();
    }
  })());
});
