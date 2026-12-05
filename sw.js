/* The Tech Encyclopedia — offline support.
   Pages: network first (so updates show up), cached copy when offline.
   Photos from Wikimedia: cached as you view them. The PDF: cached after the first download. */
const VERSION = 'te-v10';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './research/research.css', './research/research.js', './research/companies.tsv', './research/details.json', './research/pageviews.json', './firmindex/', './firmindex/firmindex.css', './firmindex/export.js', './firmindex/icon.svg', './firmindex/manifest.webmanifest', './assets/fonts.css', './assets/source-sans-3.woff2', './assets/encyclopedia.css', './split/', './split/app.js', './split/style.css', './split/launch.js', './ai/', './ai/style.css', './ai/app.js', './ai/catalog.js', './ai/catalog-more.js', './ai/guides/langchain/', './ai/guides/langchain/guide.css', './ai/guides/langchain/guide.js', './ai/pricing.js', './ai/pricing.css', './ai/game-evidence.js', './ai/game-evidence.css', './ai/legacy/', './ai/legacy/app.js', './ai/legacy/style.css', './ai/legacy/contents.js'];
const MAX_PHOTOS = 600;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^te-v\d+(?:-photos)?$/.test(k) && k !== VERSION && k !== VERSION + '-photos').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trimPhotos(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_PHOTOS; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Daily chart history is fetched on request. Don't cache API errors as photo responses.
  if (url.hostname === 'wikimedia.org' && url.pathname.startsWith('/api/')) return;

  if (url.hostname.endsWith('wikipedia.org') || url.hostname.endsWith('wikimedia.org')) {
    e.respondWith(caches.open(VERSION + '-photos').then(async cache => {
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        cache.put(req, res.clone()).then(() => trimPhotos(cache));
        return res;
      } catch (err) { return Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(req, {ignoreSearch: true})) ||
             (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
    }
  })());
});
