/* c1-turkce-gordum-duydum: глаза маскота следят за курсором, большое слово перемешивается в следующее (scramble сайта).
   Только без “уменьшить движение”. */
(function () {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var eyes = document.querySelectorAll('.lx-scene .gd-eye i');
  if (eyes.length && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      eyes.forEach(function (i) {
        var r = i.parentNode.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300);
        i.style.setProperty('--ex', (dx / d) * r.width * 0.22 * k + 'px');
        i.style.setProperty('--ey', (dy / d) * r.height * 0.22 * k + 'px');
      });
    }, { passive: true });
  }
  var word = document.querySelector('.lx-scene .gd-word');
  if (!word) return;
  var WORDS = ['hüzün', 'hafıza', 'tütün', 'yüklem', 'katman', 'şehir'], AB = 'abcçdefgğhıijklmnoöprsştuüvyz', wi = 0;
  function scramble(to) {
    var from = word.textContent, len = Math.max(from.length, to.length), frame = 0, total = 18;
    (function step() {
      frame++;
      var out = '';
      for (var i = 0; i < len; i++) {
        var settle = (i / len) * total * 0.7 + total * 0.3;
        if (frame >= settle) out += to[i] || '';
        else if (frame > i) out += AB[(Math.random() * AB.length) | 0];
        else out += from[i] || '';
      }
      word.textContent = out;
      if (frame < total) requestAnimationFrame(step); else word.textContent = to;
    })();
  }
  setInterval(function () { if (document.hidden || document.querySelector('.ak-achv') || word.getBoundingClientRect().bottom < 0) return; wi = (wi + 1) % WORDS.length; scramble(WORDS[wi]); }, 2200);
})();
