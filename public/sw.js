const CACHE_NAME = 'biodiv-sfl-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './assets/commune/blason_sfl.png',
  './02_Commune_et_Grille_ZonesBlanches_250m.geojson',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for live JSON and HTML navigations
  const isLiveJson = url.pathname.endsWith('inaturalist_live.json');
  const isDoc = req.mode === 'navigate' || req.destination === 'document';

  if (isLiveJson || isDoc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first with background refresh for static assets, fiches, and GeoJSON
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'PRECACHE_TERRAIN' || !Array.isArray(data.urls)) return;

  const urls = data.urls;
  const sender = event.source;

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      let done = 0;
      const total = urls.length;
      const batchSize = 6;

      for (let i = 0; i < total; i += batchSize) {
        const slice = urls.slice(i, i + batchSize);
        await Promise.all(
          slice.map(async (u) => {
            try {
              const res = await fetch(u);
              if (res && res.ok) {
                await cache.put(u, res);
              }
            } catch {
              // Ignore single asset failures
            } finally {
              done++;
            }
          })
        );
        if (sender) {
          sender.postMessage({ type: 'PRECACHE_PROGRESS', done, total });
        }
      }

      if (sender) {
        sender.postMessage({ type: 'PRECACHE_DONE', done, total });
      }
    })()
  );
});
