// 온라인이면 항상 최신 파일을 받고, 오프라인이면 저장해 둔 파일로 실행합니다.
const CACHE = 'christmas-beauty-salon-v1';
const FILES = ['./', 'index.html', 'tailwind.css', 'icons.css', 'icons.woff2', 'tone.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'jua.woff2', 'sans-500.woff2', 'sans-700.woff2', 'sans-900.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
