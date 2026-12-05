/* ============================================================
 * CampusEase — service worker (PWA)
 * ------------------------------------------------------------
 * Cache-first for the app shell and vendored libraries so the
 * whole platform (including the FAQ engine and seed data) keeps
 * working offline after the first visit. Bump CACHE to force
 * every client to pick up new assets.
 * ============================================================ */
const CACHE = 'campus-ease-v9';

const SHELL = [
  './',
  './index.html',
  './css/style.css?v=9',
  './css/fonts.css?v=9',
  './css/fonts/eb-garamond.woff2',
  './vendor/gsap.min.js',
  './js/icons.js?v=9',
  './js/scene.js?v=9',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './vendor/vue.global.prod.js',
  './vendor/vue-demi.iife.js',
  './vendor/pinia.iife.prod.js',
  './vendor/element-plus.full.min.js',
  './vendor/element-plus.css',
  './vendor/element-plus-zh-cn.js',
  './vendor/element-plus-en.js',
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/images/marker-icon.png',
  './vendor/leaflet/images/marker-icon-2x.png',
  './vendor/leaflet/images/marker-shadow.png',
  './vendor/leaflet/images/layers.png',
  './vendor/leaflet/images/layers-2x.png',
  './vendor/firebase/firebase-app-compat.js',
  './vendor/firebase/firebase-auth-compat.js',
  './vendor/firebase/firebase-firestore-compat.js',
  './vendor/firebase/firebase-database-compat.js',
  './vendor/firebase/firebase-storage-compat.js',
  './js/config.js?v=9',
  './js/i18n.js?v=9',
  './js/faq-engine.js?v=9',
  './js/seed-data.js?v=9',
  './js/utils.js?v=9',
  './js/db.js?v=9',
  './js/notifications.js?v=9',
  './js/router.js?v=9',
  './js/store.js?v=9',
  './js/app.js?v=9',
  './components/navbar.js?v=9',
  './components/home.js?v=9',
  './components/auth.js?v=9',
  './components/enrollment.js?v=9',
  './components/campus-life.js?v=9',
  './components/events.js?v=9',
  './components/faq.js?v=9',
  './components/academic.js?v=9',
  './components/profile.js?v=9',
  './components/admin.js?v=9',
  './components/footer.js?v=9',
  './components/command-palette.js?v=9',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Map tiles: network only (huge & frequently changing)
  if (url.hostname.includes('tile.openstreetmap.org')) return;

  // App shell + vendored libraries: cache-first with background refresh
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(request).then(cached => {
        const network = fetch(request).then(response => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(request, copy));
          }
          return response;
        }).catch(() => cached);
        return cached || network;
      })
    );
  }
});
