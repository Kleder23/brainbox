// Service worker van Brainbox: maakt de app offline beschikbaar en zorgt voor updates.
// CACHE en FILES worden ingevuld door scripts/build.mjs (de plaatshouders mogen maar één keer in dit bestand staan).
const CACHE = 'brainbox-2.2.1-29e507e6d7';
const FILES = ["./","analytics.js","assets/en/app-PJCVEKAM.js","assets/en/chunk-47Y7L75P.js","assets/en/chunk-4I7XSLVQ.js","assets/en/chunk-4OPTUMGC.js","assets/en/chunk-5K65V6FR.js","assets/en/chunk-6KPEXJDI.js","assets/en/chunk-7277XBF2.js","assets/en/chunk-AJHKECTM.js","assets/en/chunk-F2VQQ4TN.js","assets/en/chunk-I4HB6N4C.js","assets/en/chunk-INJWPO76.js","assets/en/chunk-JSXK4XFG.js","assets/en/chunk-P7ONFKXT.js","assets/en/chunk-Q3Y72FN5.js","assets/en/chunk-QWMZPHRH.js","assets/en/chunk-SVX4MTIB.js","assets/en/chunk-T637TKQ6.js","assets/en/chunk-UOHJUEND.js","assets/en/chunk-VBQVUKDA.js","assets/en/chunk-VCL7UMLC.js","assets/en/chunk-VGB75FJ7.js","assets/geist-latin-ext-wght-normal-XEQ56JUF.woff2","assets/geist-latin-wght-normal-T72VVCUW.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/newsreader-latin-wght-italic-PHFRYWQJ.woff2","assets/newsreader-latin-wght-normal-EV75YY3I.woff2","assets/nl/app-YJI5NMTO.js","assets/nl/chunk-5B3A5F4G.js","assets/nl/chunk-7CB5XKEV.js","assets/nl/chunk-BKUGCOQM.js","assets/nl/chunk-BRLQW3OK.js","assets/nl/chunk-DTXCQHVO.js","assets/nl/chunk-EKFJGS32.js","assets/nl/chunk-FQE3CIFK.js","assets/nl/chunk-G3TC3BLO.js","assets/nl/chunk-G3U6F55L.js","assets/nl/chunk-PRSGL753.js","assets/nl/chunk-QN3T3YA2.js","assets/nl/chunk-QWJ7XVMS.js","assets/nl/chunk-SEYB6BE2.js","assets/nl/chunk-UDZ76C5J.js","assets/nl/chunk-VYBCTNRN.js","assets/nl/chunk-XZ4LUPBY.js","assets/nl/chunk-XZAUBG7J.js","assets/nl/chunk-YUSBKRIE.js","assets/nl/chunk-ZIM4GMJS.js","assets/nl/chunk-ZRN6AZUG.js","assets/style-AXKU7SAZ.css","config.js","evernote-alternative/index.html","free-note-taking-app-for-students/index.html","free-notion-alternative/index.html","gc-count.js","googlecfcadc409efb959b.html","hello/hello.css","hello/hello.js","hello/index.html","hello/note.webp","hello/notes.webp","hello/tasks.webp","i/index.html","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-256.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","lang.js","manifest.webmanifest","newsletter/2027-01/en.html","newsletter/2027-01/nl.html","newsletter/2027-01/tasks-en.png","newsletter/2027-01/tasks-nl.png","newsletter/issues.json","privacy.html","seo.css","sitemap.xml","steal/index.html","steal/steal.css","steal/steal.js","t/index.html","terms.html","theme.js","tt/index.html","y/index.html"];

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
