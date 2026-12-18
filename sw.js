// MONK PWA - minimal service worker for Android Chrome WebAPK installability.
// No caching: every request passes straight through to the network.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network passthrough (no respondWith = browser default network handling).
});
