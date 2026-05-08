const CACHE = 'openartlas-v33';
const CORE = ['./', './index.html', './privacy.html', './disclaimer.html', './impressum.html', './media-policy.html', './advertise.html', './src/styles.css', './src/main.js', './public/assets/favicon.png', './public/assets/openartlas-logo-header.png', './public/assets/openartlas-logo-watermark.png', './public/data/venues.generated.json', './public/data/ads.direct.json', './public/data/runtime.generated.js', './public/data/ratings.imported.json', './public/data/refresh-meta.json', './public/data/ratings.external.json', './config/event-sources.json'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).catch(() => null));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(fetch(req).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => null);
    return res;
  }).catch(() => caches.match(req)));
});
