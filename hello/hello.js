// Houdt de bron vast bij het doorklikken naar de app: /hello/?ref=tiktok wordt ?ref=hello-tiktok, zodat GoatCounter ziet wie doorklikt.
(function () {
  var via = new URLSearchParams(location.search).get('ref');
  if (!/^(tiktok|instagram|youtube)$/.test(via)) return;
  [].forEach.call(document.querySelectorAll('a[href="../?ref=hello"]'), function (a) { a.setAttribute('href', '../?ref=hello-' + via); });
})();
