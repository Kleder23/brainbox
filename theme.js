// Clickjacking-bescherming: Brainbox mag niet in een frame van een andere website draaien.
// (GitHub Pages kan geen X-Frame-Options-header sturen, dus dit gebeurt hier.)
(function () {
  if (window.top === window.self) return;
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) {}
})();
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
