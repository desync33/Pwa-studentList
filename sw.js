const CACHE_NAME = 'student-pwa-cache-v2'; // <-- Changed cache name
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/students.json' // <-- CRUCIAL: Add the data file to the cache!
];

// Install Event: Caching the app shell and data
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Caching app shell and data');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch Event: Serving files from cache (cache-first strategy)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // If the request (e.g., for students.json) is in the cache, return it
        if (response) {
          return response;
        }
        // Otherwise, fetch from the network
        return fetch(event.request);
      })
  );
});

// Activate Event: Cleaning up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
