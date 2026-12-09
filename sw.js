// Service worker van Brainbox: maakt de app offline beschikbaar en zorgt voor updates.
// brainbox-2.0.1-cbab8f3bdd en ["./","assets/app-C5XAMEOT.js","assets/chunk-5HMSYQ6I.js","assets/chunk-6E6KMZIN.js","assets/chunk-D2LNLMBI.js","assets/chunk-ESAYTYIA.js","assets/chunk-GQBNIN36.js","assets/chunk-HT34YUFU.js","assets/chunk-K2HGMBWP.js","assets/chunk-OHVS2TWB.js","assets/chunk-OOJM4CTU.js","assets/chunk-PTGIYNN3.js","assets/chunk-SVVGMQ4M.js","assets/chunk-TG4WNXMP.js","assets/chunk-TMO4R74P.js","assets/chunk-VR23ZEAX.js","assets/geist-latin-ext-wght-normal-XEQ56JUF.woff2","assets/geist-latin-wght-normal-T72VVCUW.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/newsreader-latin-wght-italic-PHFRYWQJ.woff2","assets/newsreader-latin-wght-normal-EV75YY3I.woff2","assets/style-DDWKTH6Y.css","config.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-256.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","manifest.webmanifest","theme.js"] worden ingevuld door scripts/build.mjs.
const CACHE = '%CACHE%';
const FILES = %FILES%;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Firebase en andere sites: niet cachen
  // Pagina's: eerst het netwerk (nieuwste versie), offline de opgeslagen versie.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match('./', { ignoreSearch: true })));
    return;
  }
  // config.js altijd vers ophalen als dat kan.
  if (url.pathname.endsWith('/config.js')) { e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match(req))); return; }
  // Overige bestanden (met een unieke naam per versie): uit de cache, anders van het netwerk.
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
