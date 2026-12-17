// Service worker van Brainbox: maakt de app offline beschikbaar en zorgt voor updates.
// brainbox-2.1.0-0917ca1691 en ["./","analytics.js","assets/en/app-4GOHEPPK.js","assets/en/chunk-2RRFYUTV.js","assets/en/chunk-74PO6EU2.js","assets/en/chunk-7A5ZFFAZ.js","assets/en/chunk-B77A4QVJ.js","assets/en/chunk-BEDEBTCA.js","assets/en/chunk-EOJOPAZ3.js","assets/en/chunk-GC3FYO73.js","assets/en/chunk-HCPKCV5T.js","assets/en/chunk-KZNIKTE5.js","assets/en/chunk-MZB5TRN6.js","assets/en/chunk-PCXUVB5P.js","assets/en/chunk-QCTKEM75.js","assets/en/chunk-SGLVTCJL.js","assets/en/chunk-XAOXQH5R.js","assets/geist-latin-ext-wght-normal-XEQ56JUF.woff2","assets/geist-latin-wght-normal-T72VVCUW.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/newsreader-latin-wght-italic-PHFRYWQJ.woff2","assets/newsreader-latin-wght-normal-EV75YY3I.woff2","assets/nl/app-RAQWE7U3.js","assets/nl/chunk-3W5YAANE.js","assets/nl/chunk-7JHNACAG.js","assets/nl/chunk-AFXBEDWL.js","assets/nl/chunk-CLFUDUTA.js","assets/nl/chunk-EHXJW35Z.js","assets/nl/chunk-FHRYEX4O.js","assets/nl/chunk-HR3HTA5D.js","assets/nl/chunk-ICPA67AV.js","assets/nl/chunk-JQ7VKQZS.js","assets/nl/chunk-PDP5DU4C.js","assets/nl/chunk-U7CRECCV.js","assets/nl/chunk-UFWGLJSK.js","assets/nl/chunk-V53VMMHR.js","assets/nl/chunk-WLDWQ35U.js","assets/style-P6HBBWUR.css","config.js","evernote-alternative/index.html","free-note-taking-app-for-students/index.html","free-notion-alternative/index.html","gc-count.js","googlecfcadc409efb959b.html","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-256.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","lang.js","manifest.webmanifest","privacy.html","seo.css","sitemap.xml","terms.html","theme.js","tt/index.html"] worden ingevuld door scripts/build.mjs.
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
