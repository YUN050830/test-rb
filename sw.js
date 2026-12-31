const CACHE = 'raging-bulls-test-v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// 항상 최신 버전을 먼저 받고, 인터넷이 안 될 때만 저장본을 보여준다.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(async () =>
    (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
