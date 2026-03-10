self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('game10am-cache').then(cache => {
      return cache.addAll([
        './game10am.html',
        './manifest.json',
        // Add other assets here
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});