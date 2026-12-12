// Keeps the playground working offline. The compiler files (about 100 MB) are
// cached once per compiler version; everything else is fetched fresh when
// online, so updates to the exercises arrive straight away.
const APP = 'c-playground-app-__BUILD__';
const COMPILER = 'c-playground-clang-__CLANG__';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith('c-playground-') && k !== APP && k !== COMPILER)
        .map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.url.includes('/clang/')) {
    // Cache first: these files never change for a given version.
    event.respondWith(caches.open(COMPILER).then(async (cache) => {
      const hit = await cache.match(request);
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok) cache.put(request, response.clone());
      return response;
    }));
  } else {
    // Network first, the saved copy when offline.
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(APP).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request)));
  }
});
