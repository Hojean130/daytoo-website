/**
 * The invitation page. The code comes after the # in the link, which browsers keep to themselves: it is never sent
 * to this website. Nothing is stored or reported here.
 */
(function () {
  var part = function (name) { return document.querySelector('[data-invite="' + name + '"]'); };
  // The same alphabet and shape as the app accepts.
  var found = /^#([0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4})$/i.exec(location.hash);
  var code = found ? found[1].toUpperCase() : null;
  if (code) {
    document.querySelector('[data-invite-code]').textContent = code;
    document.querySelector('[data-invite-open]').href = 'daytoo://circles?code=' + code;
    part('code').hidden = false;
    part('open').hidden = false;
    document.querySelector('[data-invite-copy]').addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code).then(function () {
        document.querySelector('[data-invite-copied]').hidden = false;
      }, function () { /* the code can still be selected by hand */ });
    });
  } else {
    part('none').hidden = false;
  }
  // Until there is a public download, the page says so instead of offering a button that leads nowhere.
  fetch('site-config.json').then(function (r) { return r.json(); }).then(function (c) {
    if (!/^https:\/\/(apps|testflight)\.apple\.com\//.test(c.iosDownloadUrl || '')) return;
    document.querySelector('[data-invite-download]').href = c.iosDownloadUrl;
    part('download').hidden = false;
    part('testing').hidden = true;
  }).catch(function () { /* stays on the testing text */ });
})();
