/* Copies the most recent years of /publications/ into the homepage,
   so publications.md stays the only list to maintain. */
(function () {
  var target = document.getElementById('recent-publications-list');
  if (!target || !window.fetch || !window.DOMParser) return;
  var years = parseInt(target.getAttribute('data-years') || '2', 10);
  fetch(target.getAttribute('data-src'))
    .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
    .then(function (html) {
      var list = new DOMParser().parseFromString(html, 'text/html').querySelector('.list');
      if (!list) return;
      var seen = 0;
      Array.prototype.some.call(list.children, function (el) {
        if (el.tagName === 'H2' && ++seen > years) return true;
        if (seen) {
          var copy = document.importNode(el, true);
          copy.removeAttribute('id');
          target.appendChild(copy);
        }
        return false;
      });
      if (seen) target.hidden = false;
    })
    .catch(function () {});
})();
