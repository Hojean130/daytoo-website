(function () {
  var key = 'daytoo-preview-language';
  function set(lang) {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    try { localStorage.setItem(key, lang); } catch (e) {}
    var b = document.querySelector('[data-language]');
    if (b) b.setAttribute('aria-label', lang === 'en' ? '切換成繁體中文' : 'Switch to English');
  }
  var saved;
  try { saved = localStorage.getItem(key); } catch (e) {}
  set(saved === 'en' ? 'en' : 'zh');
  var btn = document.querySelector('[data-language]');
  if (btn) btn.addEventListener('click', function () {
    set(document.documentElement.dataset.lang === 'en' ? 'zh' : 'en');
  });
})();