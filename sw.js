/* Service worker — تحميل أوفلاين للصفحات الأساسية */
const CACHE = 'bh-e7fa2fc270';
const CORE = ['/beshoy-blueprint/', '/beshoy-blueprint/courses/html.html', '/beshoy-blueprint/library.html', '/beshoy-blueprint/works.html', '/beshoy-blueprint/about.html',
  '/beshoy-blueprint/skills.html', '/beshoy-blueprint/daily.html', '/beshoy-blueprint/mistakes.html', '/beshoy-blueprint/offline.html', '/beshoy-blueprint/challenges.html',
  '/beshoy-blueprint/assets/style.css', '/beshoy-blueprint/assets/app.js', '/beshoy-blueprint/assets/auth.js', '/beshoy-blueprint/assets/config.js',
  '/beshoy-blueprint/assets/course-lessons.js', '/beshoy-blueprint/assets/lesson-index.js',
  '/beshoy-blueprint/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req)
      .then((hit) => hit || caches.match(req, { ignoreSearch: true }))
      .then((hit) => hit || caches.match('/beshoy-blueprint/')))
  );
});
