// Anonieme bezoekersstatistiek met GoatCounter (https://www.goatcounter.com): geen cookies, geen opslag in de browser,
// geen IP-adressen, nooit notitie-inhoud, e-mailadressen of notitie-id's. Telt alleen:
//  - één paginabezoek per keer dat de site geopend wordt (met de bron, bijv. ?ref=tiktok of de verwijzende site);
//  - de gebeurtenis "account-created" als iemand een account maakt (alleen een telling, niet wie).
//  - "first-note" als iemand zijn eerste eigen notitie begint en "samples-added" bij het toevoegen van de voorbeeldnotities
//    (src/js/actions.js; ook alleen tellingen).
// gc-count.js is GoatCounters eigen count.js (ISC-licentie), hier zelf gehost zodat de CSP alleen 'self' scripts toestaat.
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
    // Vast pad zonder #-route: zo komen er nooit notitie- of map-id's in de statistiek.
    window.goatcounter.count({ path: location.pathname });
  };
  document.head.appendChild(s);
})();

// Telt een anonieme gebeurtenis (bijv. 'account-created'). Doet niets als de statistiek uit staat of geblokkeerd is.
window.bbCount = function (name) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
};
