/* Light / dark switch in the masthead. By default the site follows the
   system setting; a click picks a mode explicitly. The choice is saved in
   localStorage and applied before the page draws by the inline script in
   _includes/head/custom.html. */
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  if (!button) return;
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function current() {
    var t = root.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    return systemDark && systemDark.matches ? 'dark' : 'light';
  }

  function label() {
    var next = current() === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    button.setAttribute('title', 'Switch to ' + next + ' mode');
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      metas[i].setAttribute('content', theme === 'dark' ? '#0b0b0b' : '#ffffff');
    }
    try { localStorage.setItem('theme', theme); } catch (e) {}
    label();
  }

  button.addEventListener('click', function () {
    apply(current() === 'dark' ? 'light' : 'dark');
  });

  if (systemDark && systemDark.addEventListener) systemDark.addEventListener('change', label);
  label();

  /* The theme's menu measures itself on load and on window resize, before the
     web fonts are in. Once they are, ask it to measure again; each pass brings
     back at most one hidden item, hence the few passes. */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      for (var i = 0; i < 6; i++) window.dispatchEvent(new Event('resize'));
    });
  }
})();
