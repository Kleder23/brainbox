// "Notes to steal": kopieert of deelt de notitie die op de pagina staat.
// Er gaan twee vormen op het klembord: opgemaakte tekst waarin Brainbox echte vinkvakjes herkent, en gewone tekst met ☐ voor andere apps.
(function () {
  var URL_ = 'https://kleder23.github.io/brainbox/steal/';
  // Wie via een korte link komt (/t, /i of /y), houdt zijn kanaal bij het doorklikken naar de app: ?ref=steal-tiktok enzovoort.
  var via = new URLSearchParams(location.search).get('ref');
  var APP = '../?ref=steal' + (/^(tiktok|instagram|youtube)$/.test(via) ? '-' + via : '');
  [].forEach.call(document.querySelectorAll('a[href="../?ref=steal"]'), function (a) { a.setAttribute('href', APP); });

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function read(note) {
    var text = [], html = '';
    [].forEach.call(note.children, function (el) {
      if (el.tagName === 'UL') {
        html += '<ul data-type="taskList">';
        [].forEach.call(el.children, function (li) {
          text.push('☐ ' + li.textContent);
          html += '<li data-type="taskItem" data-checked="false"><p>' + esc(li.textContent) + '</p></li>';
        });
        html += '</ul>';
      } else {
        var kop = el.tagName === 'H3';
        text.push(el.textContent + (kop ? '\n' : ''));
        html += kop ? '<h2>' + esc(el.textContent) + '</h2>' : '<p>' + esc(el.textContent) + '</p>';
      }
    });
    return { text: text.join('\n'), html: html };
  }

  // Het copy-event werkt ook in de ingebouwde browser van apps als TikTok, waar navigator.clipboard soms geblokkeerd is.
  function copy(c) {
    var ok = false;
    function on(e) { e.clipboardData.setData('text/plain', c.text); e.clipboardData.setData('text/html', c.html); e.preventDefault(); ok = true; }
    document.addEventListener('copy', on);
    try { ok = document.execCommand('copy') && ok; } catch (e) { ok = false; }
    document.removeEventListener('copy', on);
    if (ok) return Promise.resolve();
    return navigator.clipboard ? navigator.clipboard.writeText(c.text) : Promise.reject();
  }

  [].forEach.call(document.querySelectorAll('.steal'), function (s) {
    var note = s.querySelector('.note'), said = s.querySelector('.said'), send = s.querySelector('.send'), counted = false;
    // Telt hooguit één keer per notitie per bezoek, ook als iemand meerdere losse teksten kopieert.
    function count() { if (!counted && window.bbCount) window.bbCount('steal-' + s.id); counted = true; }
    function blocked(el, what) {
      var r = document.createRange(); r.selectNodeContents(el);
      var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      said.textContent = 'Your browser blocked copying. The ' + what + ' is selected: press and hold it, then choose Copy.';
    }
    s.querySelector('.copy').addEventListener('click', function () {
      copy(read(note)).then(function () {
        said.innerHTML = 'Copied. Paste it in any app, or <a href="' + APP + '">keep it in Brainbox</a>.';
        count();
      }, function () { blocked(note, 'note'); });
    });
    // Losse teksten (data-each): per regel een knop die alleen het berichtje kopieert, zonder het label ervoor ("Late reply: ").
    // Het woord op de knop komt uit steal.css, zodat het niet meegaat als iemand de hele notitie kopieert.
    if (note.hasAttribute('data-each')) [].forEach.call(note.querySelectorAll('p'), function (p) {
      var line = p.textContent, at = line.indexOf(': '), b = document.createElement('button');
      b.type = 'button'; b.className = 'one'; b.setAttribute('aria-label', 'Copy: ' + line.slice(0, at));
      b.addEventListener('click', function () {
        var t = line.slice(at + 2);
        copy({ text: t, html: '<p>' + esc(t) + '</p>' }).then(function () {
          [].forEach.call(note.querySelectorAll('.one.done'), function (o) { o.classList.remove('done'); });
          b.classList.add('done');
          said.innerHTML = 'Copied that one. Want all 6 for next time? <a href="' + APP + '">Keep them in Brainbox</a>.';
          count();
        }, function () { blocked(p, 'text'); });
      });
      p.appendChild(b);
    });
    if (navigator.share) {
      send.hidden = false;
      send.addEventListener('click', function () {
        navigator.share({ text: read(note).text + '\n\n' + URL_ + '#' + s.id }).catch(function () { /* geannuleerd */ });
      });
    }
  });
})();
