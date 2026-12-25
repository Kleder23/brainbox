// Kiest bij het openen de taalversie van Brainbox (Nederlands of Engels) en start die.
// Volgorde: eigen keuze (Instellingen → Uiterlijk → Taal), anders de taal van het apparaat.
(function () {
  var s = document.currentScript, pick = 'en', choice = 'auto';
  try { choice = (JSON.parse(localStorage.getItem('bb-prefs') || '{}').lang) || 'auto'; } catch (e) {}
  if (choice === 'nl' || choice === 'en') pick = choice;
  else {
    var ls = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < ls.length; i++) { var c = String(ls[i]).toLowerCase().slice(0, 2); if (c === 'nl' || c === 'en') { pick = c; break; } }
  }
  document.documentElement.lang = pick;
  var m = document.createElement('script');
  m.type = 'module';
  m.src = s.getAttribute('data-' + pick);
  document.head.appendChild(m);
})();
