// Service worker van Brainbox: maakt de app offline beschikbaar en zorgt voor updates.
// CACHE en FILES worden ingevuld door scripts/build.mjs (de plaatshouders mogen maar één keer in dit bestand staan).
const CACHE = 'brainbox-2.2.1-4fd9d5c715';
const FILES = ["./","analytics.js","assets/en/app-SU2AHDFM.js","assets/en/chunk-74PO6EU2.js","assets/en/chunk-BEDEBTCA.js","assets/en/chunk-BGJZS6LA.js","assets/en/chunk-D4XGUF2S.js","assets/en/chunk-I4HB6N4C.js","assets/en/chunk-IX2SGGK6.js","assets/en/chunk-KLS7U6VF.js","assets/en/chunk-KZNIKTE5.js","assets/en/chunk-OSISGNT4.js","assets/en/chunk-R7VY63CW.js","assets/en/chunk-SNYDP6SA.js","assets/en/chunk-TM3GZZDE.js","assets/en/chunk-UA33SKYE.js","assets/en/chunk-UBDV3SW5.js","assets/en/chunk-V5QNQ7GJ.js","assets/en/chunk-VVZSYZ3E.js","assets/en/chunk-WW7BOSDT.js","assets/en/chunk-YHZTSG5C.js","assets/en/chunk-ZAJEWNX5.js","assets/geist-latin-ext-wght-normal-XEQ56JUF.woff2","assets/geist-latin-wght-normal-T72VVCUW.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/newsreader-latin-wght-italic-PHFRYWQJ.woff2","assets/newsreader-latin-wght-normal-EV75YY3I.woff2","assets/nl/app-FNDKLRJP.js","assets/nl/chunk-3QIDAKY6.js","assets/nl/chunk-767VG6JW.js","assets/nl/chunk-7JHNACAG.js","assets/nl/chunk-B25G4BKO.js","assets/nl/chunk-CEPCRWDA.js","assets/nl/chunk-CLFUDUTA.js","assets/nl/chunk-GOPPBDCW.js","assets/nl/chunk-H3P2SPQW.js","assets/nl/chunk-H55REET5.js","assets/nl/chunk-OMU3L4R4.js","assets/nl/chunk-ONNYHTY2.js","assets/nl/chunk-QM7H2XDY.js","assets/nl/chunk-SFC6YNK4.js","assets/nl/chunk-V53VMMHR.js","assets/nl/chunk-VU46WPEC.js","assets/nl/chunk-X4RSLTB7.js","assets/nl/chunk-XZ4LUPBY.js","assets/nl/chunk-Z63ZQXHG.js","assets/nl/chunk-ZVLD45LA.js","assets/style-52PTIPPO.css","config.js","evernote-alternative/index.html","free-note-taking-app-for-students/index.html","free-notion-alternative/index.html","gc-count.js","googlecfcadc409efb959b.html","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-256.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","lang.js","manifest.webmanifest","newsletter/2027-01/en.html","newsletter/2027-01/nl.html","newsletter/2027-01/tasks-en.png","newsletter/2027-01/tasks-nl.png","newsletter/issues.json","privacy.html","seo.css","sitemap.xml","steal/index.html","steal/steal.css","steal/steal.js","terms.html","theme.js","tt/index.html"];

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
    // Losse pagina's (privacy, artikelen) hebben hun eigen bestand; alleen de app zelf valt terug op './'.
    const app = [new URL('./', location).pathname, new URL('index.html', location).pathname].includes(url.pathname);
    e.respondWith(fetch(req, { cache: 'no-cache' }).catch(async () => await caches.match(app ? './' : req, { ignoreSearch: true }) || Response.error()));
    return;
  }
  // config.js altijd vers ophalen als dat kan.
  if (url.pathname.endsWith('/config.js')) { e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match(req))); return; }
  // Overige bestanden (met een unieke naam per versie): uit de cache, anders van het netwerk.
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
