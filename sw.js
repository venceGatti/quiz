/**
 * sw.js - Service Worker offline per Quiz Interattivo (BUG-14)
 * Cache-first per asset statici locali, network-only per api.github.com.
 */
const CACHE_NAME = "quiz-uni-v10";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/qrcode.min.js",
  "./js/sanitize.js",
  "./js/schema.js",
  "./js/shuffle.js",
  "./js/sync.js",
  "./js/app.js",
  "./data/telecomunicazioni.js",
  "./data/pajc.js",
  "./data/normativa_tlc.js",
  "./data/complementi_tlc.js",
  "./data/fisica2.js",
  "./data/analisi2.js",
  "./data/fisica1.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first per avere sempre subito gli aggiornamenti da GitHub Pages (fallback cache offline)
  event.respondWith(
    fetch(req).then(resp => {
      if (resp && resp.status === 200 && resp.type === "basic") {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
      }
      return resp;
    }).catch(() => caches.match(req))
  );
});
