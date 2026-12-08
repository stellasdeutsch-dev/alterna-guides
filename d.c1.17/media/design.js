/* c1-turkce-kiplik: падающие листья, как на сайте (#fall). Только без “уменьшить движение”. */
(function () {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var box = document.createElement('div');
  box.className = 'kp-fall';
  box.setAttribute('aria-hidden', 'true');
  var n = innerWidth < 700 ? 4 : 7, html = '';
  for (var i = 0; i < n; i++) {
    html += '<svg viewBox="0 0 60 30" style="left:' + (Math.random() * 90).toFixed(1) + '%;animation-duration:' + (14 + Math.random() * 10).toFixed(1) + 's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's"><path d="M2 15C14 2 40 0 58 14 40 30 14 28 2 15z" fill="#5FAF5A"/></svg>';
  }
  box.innerHTML = html;
  document.body.insertBefore(box, document.body.firstChild);
})();
