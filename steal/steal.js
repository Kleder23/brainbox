// "Notes to steal": kopieert of deelt de notitie die op de pagina staat.
// Er gaan twee vormen op het klembord: opgemaakte tekst waarin Brainbox echte vinkvakjes herkent, en gewone tekst met ☐ voor andere apps.
(function () {
  var URL_ = 'https://kleder23.github.io/brainbox/steal/';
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
    var note = s.querySelector('.note'), said = s.querySelector('.said'), send = s.querySelector('.send');
    s.querySelector('.copy').addEventListener('click', function () {
      copy(read(note)).then(function () {
        said.innerHTML = 'Copied. Paste it in any app, or <a href="../?ref=steal">keep it in Brainbox</a>.';
        if (window.bbCount) window.bbCount('steal-' + s.id);
      }, function () {
        var r = document.createRange(); r.selectNodeContents(note);
        var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        said.textContent = 'Your browser blocked copying. The note is selected: press and hold it, then choose Copy.';
      });
    });
    if (navigator.share) {
      send.hidden = false;
      send.addEventListener('click', function () {
        navigator.share({ text: read(note).text + '\n\n' + URL_ + '#' + s.id }).catch(function () { /* geannuleerd */ });
      });
    }
  });
})();
