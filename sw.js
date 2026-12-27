// Network-first service worker: always try the live site first so updates
// show up on a normal refresh, and fall back to the saved copy when offline.
const CACHE_NAME = 'isc2-ai-security-v15-selfhost';
const urlsToCache = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/data.js',
  './js/sync.js',
  './js/reading.js',
  './js/marks.js',
  './js/questions/domain1.js',
  './js/questions/domain2.js',
  './js/questions/domain3.js',
  './js/questions/domain4.js',
  './js/questions/domain5.js',
  './js/questions/domain6.js',
  './manifest.json',
  './fonts/Inter-normal.woff2',
  './fonts/JetBrainsMono-normal.woff2',
  './fonts/Newsreader-normal.woff2',
  './fonts/Newsreader-italic.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Install: save fresh copies (bypassing the browser cache) and activate right away
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Activate: delete old saved versions and take control of open pages
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Fetch: network first, update the saved copy, fall back to it when offline
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.url.startsWith(new URL('api/', self.registration.scope).href)) return; // saved progress is never cached

  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return response;
      })
      .catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
  );
});
