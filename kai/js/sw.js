const CACHE = "mbta-go-v1";

const FILES = [
  "./",
  "./index.html",
  "./style.css",

  "./js/app.js",
  "./js/api.js",
  "./js/favorites.js",
  "./js/navigation.js",
  "./js/predictions.js",
  "./js/routes.js",
  "./js/stops.js",
  "./js/utils.js",

  "./pages/home.js",
  "./pages/route.js",
  "./pages/stop.js",
  "./pages/nearby.js",
  "./pages/alerts.js",
  "./pages/settings.js",
  "./pages/favorites.js",

  "./assets/icon_56.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});