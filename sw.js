const CACHE_NAME = 'bazar-v5';

// Detecta la ruta base automática (ej: /Bazar-Express/)
const BASE = self.location.pathname.replace(/\/sw\.js$/, '/');

const ASSETS = [
  BASE,
  BASE + 'index.html',
  BASE + 'historial.html',
  BASE + 'css/styles.css',
  BASE + 'js/app.js',
  BASE + 'js/historial.js',
  BASE + 'manifest.json',
  BASE + 'data/inventario.json',
  BASE + 'icons/icon-72.png',
  BASE + 'icons/icon-96.png',
  BASE + 'icons/icon-144.png',
  BASE + 'icons/icon-192.png',
  BASE + 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(err => {
        console.error('SW: fallo al instalar cache:', err);
        throw err;
      })
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;

  // Estrategia: Cache First (si existe en cache, lo sirve offline inmediatamente)
  if (request.mode === 'navigate') {
    // Network First en navegaciones para que se actualice el HTML
    e.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME)
              .then(cache => cache.put(request, clone))
              .catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(cached =>
            cached || caches.match(BASE + 'index.html')
          )
        )
    );
    return;
  }

  e.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request);
    })
  );
});
