/** Injects FD-72 fields from site-config.json (local / GitHub Pages). */
(function () {
  fetch('site-config.json')
    .then(function (r) { return r.json(); })
    .then(function (c) {
      document.querySelectorAll('[data-config]').forEach(function (el) {
        var key = el.getAttribute('data-config');
        if (c[key]) el.textContent = c[key];
      });
      document.querySelectorAll('[data-config-mailto]').forEach(function (el) {
        var key = el.getAttribute('data-config-mailto');
        if (!c[key]) return;
        el.href = 'mailto:' + c[key];
        if (!el.textContent.trim()) el.textContent = c[key];
      });
    })
    .catch(function () { /* file:// preview may block fetch */ });
})();