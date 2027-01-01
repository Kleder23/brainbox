// Anonieme bezoekersstatistiek met GoatCounter (https://www.goatcounter.com): geen cookies, geen opslag in de browser,
// geen IP-adressen, nooit notitie-inhoud, e-mailadressen of notitie-id's. Telt alleen:
//  - één paginabezoek per keer dat de site geopend wordt (met de bron, bijv. ?ref=tiktok of de verwijzende site);
//  - "signup-open" als iemand het aanmeldscherm opent (src/js/views/auth.js; hooguit één keer per bezoek, alleen een telling);
//  - de gebeurtenis "account-created" als iemand een account maakt (alleen een telling, niet wie).
//  - "first-note" als iemand zijn eerste eigen notitie begint en "samples-added" bij het toevoegen van de voorbeeldnotities
//    (src/js/actions.js; ook alleen tellingen).
//  - "steal-<naam>" als iemand op /steal/ een voorbeeldnotitie kopieert (public/steal/steal.js; alleen een telling per notitie).
// gc-count.js is GoatCounters eigen count.js (ISC-licentie), hier zelf gehost zodat de CSP alleen 'self' scripts toestaat.
// GoatCounter leest zelf de volledige URL, verwijzer en paginatitel uit. In een deel-link (?s=<code>) staat een geheime code
// en de titel is daar die van de notitie; clean() haalt die eruit vóór er iets verstuurd wordt (bewaakt door tests/e2e/teller.cjs).
// Zet GC_CODE op de sitecode van het GoatCounter-account (de "CODE" in https://CODE.goatcounter.com). Leeg = statistiek uit.
(function () {
  var GC_CODE = 'kleder23';
  if (!GC_CODE || location.hostname !== 'kleder23.github.io') return; // niet tellen in tests, lokaal of zonder code
  window.goatcounter = { no_onload: true, no_events: true, endpoint: 'https://' + GC_CODE + '.goatcounter.com/count' };
  var s = document.createElement('script');
  // Naast analytics.js zelf, zodat het ook werkt op pagina's in een submap (zoals /brainbox/free-notion-alternative/).
  s.src = (document.currentScript && document.currentScript.src || '').replace(/analytics\.js(\?.*)?$/, 'gc-count.js') || 'gc-count.js';
  s.async = true;
  s.onload = function () {
    var getData = window.goatcounter.get_data;
    window.goatcounter.get_data = function (vars) { return clean(getData(vars)); }; // geldt ook voor bbCount
    // Vast pad zonder #-route: zo komen er nooit notitie- of map-id's in de statistiek.
    var shared = new URLSearchParams(location.search).has('s');
    window.goatcounter.count(shared ? { path: location.pathname.replace(/[^/]*$/, 'gedeelde-notitie'), title: 'Gedeelde notitie' } : { path: location.pathname });
  };
  document.head.appendChild(s);

  // Alleen bekende bronnen (zoals ?ref=tiktok) gaan mee, nooit de rest van de URL. De verwijzer gaat zonder ?... en #...:
  // wie vanaf een gedeelde notitie doorklikt naar de app, heeft de deel-link als verwijzer.
  function clean(data) {
    var from = new URLSearchParams(location.search), keep = new URLSearchParams();
    ['ref', 'utm_source', 'utm_campaign'].forEach(function (k) {
      var v = from.get(k);
      if (v && /^[\w.-]{1,40}$/.test(v)) keep.set(k, v);
    });
    data.q = keep.toString() ? '?' + keep : '';
    data.r = String(data.r || '').split(/[?#]/)[0];
    return data;
  }
})();

// Telt een anonieme gebeurtenis (bijv. 'account-created'). Doet niets als de statistiek uit staat of geblokkeerd is.
window.bbCount = function (name) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
};
