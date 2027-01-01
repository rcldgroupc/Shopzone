const CACHE_NAME = "shopzone-pro-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./catalog.js",
  "./media.js",
  "./enhancements.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
