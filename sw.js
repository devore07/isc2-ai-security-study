// Opens the site from the copy saved on this device, so it works with no
// connection and never waits for a server that does not answer. A new version
// is saved whole in the background, then the page reloads once to show it.
// The name holds the version in the page footer and a hash of the files below.
// If a file changes, raise that version. "node --test" then fails and prints the
// new name: without it, devices keep the old copy.
const CACHE_NAME = 'isc2-ai-security-v1.0-7628de36d2';
const urlsToCache = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/data.js',
  './js/sync.js',
  './js/reading.js',
  './js/marks.js',
  './js/visuals.js',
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

// Fetch: saved files come from the saved copy, everything else from the network
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.url.startsWith(new URL('api/', self.registration.scope).href)) return; // saved progress is never cached

  event.respondWith(
    caches.open(CACHE_NAME).then(async cache => {
      const saved = await cache.match(req);
      if (saved) return saved;
      try {
        return await fetch(req);
      } catch (e) {
        if (req.mode === 'navigate') return cache.match('./index.html');
        throw e;
      }
    })
  );
});
