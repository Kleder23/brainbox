// Thema en accentkleur direct toepassen, vóór de app laadt (voorkomt een witte flits in donkere modus).
(function () {
  try {
    var p = JSON.parse(localStorage.getItem('bb-prefs') || '{}'), r = document.documentElement;
    var dark = p.theme === 'dark' || ((!p.theme || p.theme === 'auto') && matchMedia('(prefers-color-scheme: dark)').matches);
    r.dataset.theme = dark ? 'dark' : 'light';
    r.dataset.accent = p.accent || 'indigo';
    if (p.density) r.dataset.density = p.density;
  } catch (e) {}
})();
