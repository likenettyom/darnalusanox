const root = new URL(self.registration.scope);
const index = new URL('index.html', root);
const prefix = 'ufar-mobile:' + root.href + ':';
const cacheName = prefix + 'ai-assistant-20261203';
const assets = ['index.html', 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'UFAR_Android.apk', 'style.css', 'assets/ufar-logo.png', 'js/translations.js', 'js/curriculum.js', 'js/shared.js', 'js/simple-average.js', 'js/weighted-average.js', 'js/exam-planner.js', 'js/pass-status.js', 'js/assessment-list.js', 'js/assessment-picker.js', 'js/grade-chart.js', 'js/credit-gpa.js', 'js/year-one-gpa.js', 'js/course-planner.js', 'js/numeric-input.js', 'js/student-tools.js', 'js/ai-assistant.js', 'js/app.js', 'js/offline.js']
  .map(path => new URL(path, root).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName);
    await Promise.all(oldCaches.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  const isEntry = url.pathname === root.pathname || url.pathname === index.pathname;
  if (request.mode === 'navigate' && isEntry) {
    event.respondWith((async () => {
      try {
        const online = await fetch(request);
        if (online.ok || online.status < 500) return online;
      } catch { /* Use the installed copy when disconnected. */ }
      const cache = await caches.open(cacheName);
      return await cache.match(index.href) || Response.error();
    })());
  } else if (assets.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(url.href) || fetch(request);
    })());
  }
});
