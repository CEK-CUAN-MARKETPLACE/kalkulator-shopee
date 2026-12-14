const CACHE_NAME = "cek-cuan-marketplace-v5";
const APP_SHELL = [
  "./",
  "./index.html",
  "./preview-v2.html",
  "./panduan.html",
  "./manifest.webmanifest",
  "./assets/icon.svg",
  "./marketplace-fees-2026-11-25.json",
  "./data/fee-database-status-2026-12-14.json",
  "./data/shopee-supplemental-categories-secondary-2026-12-14.json",
  "./data/tiktok-tokopedia-platform-commission-official-2026-05-18.json",
  "./data/tiktok-tokopedia-dynamic-commission-2026-09-16.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("cek-cuan-marketplace-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(cached => {
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match("./index.html");
      return Response.error();
    }))
  );
});
