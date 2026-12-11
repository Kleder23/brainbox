// Service worker van Brainbox: maakt de app offline beschikbaar en zorgt voor updates.
// brainbox-2.1.0-60cb226596 en ["./","assets/en/app-GKUQ7I57.js","assets/en/chunk-74PO6EU2.js","assets/en/chunk-ASYZJZ3H.js","assets/en/chunk-BEDEBTCA.js","assets/en/chunk-CJ256MT5.js","assets/en/chunk-D47DZ2QT.js","assets/en/chunk-DSUHAMEO.js","assets/en/chunk-EF7C6OCB.js","assets/en/chunk-FZX5UYL3.js","assets/en/chunk-KZNIKTE5.js","assets/en/chunk-NYLRLROC.js","assets/en/chunk-OJGWVZAN.js","assets/en/chunk-QXFGUZ7G.js","assets/en/chunk-RBMVHCLQ.js","assets/en/chunk-XR5OAPXW.js","assets/geist-latin-ext-wght-normal-XEQ56JUF.woff2","assets/geist-latin-wght-normal-T72VVCUW.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/newsreader-latin-wght-italic-PHFRYWQJ.woff2","assets/newsreader-latin-wght-normal-EV75YY3I.woff2","assets/nl/app-S5MVO3T4.js","assets/nl/chunk-76W2Z3JV.js","assets/nl/chunk-7JHNACAG.js","assets/nl/chunk-CLFUDUTA.js","assets/nl/chunk-FBJSJWOT.js","assets/nl/chunk-G37AF2Z5.js","assets/nl/chunk-K6S7TOW5.js","assets/nl/chunk-MCQLIDSO.js","assets/nl/chunk-MYMGAYD5.js","assets/nl/chunk-OWWM7JMS.js","assets/nl/chunk-SNC2AZTC.js","assets/nl/chunk-SSUYXY2C.js","assets/nl/chunk-TJIQXFTS.js","assets/nl/chunk-V53VMMHR.js","assets/nl/chunk-Y7GTBWIN.js","assets/style-P6HBBWUR.css","config.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-256.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","lang.js","manifest.webmanifest","theme.js"] worden ingevuld door scripts/build.mjs.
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
