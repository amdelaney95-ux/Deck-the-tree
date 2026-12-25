// Deck the Tree service worker: keeps the game playable offline.
// Change VERSION with every release so tablets drop the old copy.
const VERSION = 'v0.3.2';
const CACHE = 'deck-the-tree-' + VERSION + '-identity-1';
const CORE = [
  './',
  './index.html',
  new Request(new URL('./manifest.webmanifest', self.registration.scope), { cache: 'reload' }),
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-48.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('deck-the-tree-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The game page: try the network first (so updates arrive), fall back to the saved copy
// after 3 seconds or when offline. Everything else: the saved copy first.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const fromNetwork = fetch(req, { cache: 'no-cache' }).then(res => {
        if (res.ok) cache.put('./index.html', res.clone());
        return res;
      });
      fromNetwork.catch(() => {});
      const timeout = new Promise(resolve => setTimeout(resolve, 3000));
      try {
        const res = await Promise.race([fromNetwork, timeout]);
        if (res) return res;
      } catch (e) { /* offline */ }
      const saved = await cache.match('./index.html');
      return saved || fromNetwork;
    })());
    return;
  }

  event.respondWith(
    caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(cache => cache.put(req, copy)); }
      return res;
    }))
  );
});
