/* d.b2.38: движение сайта alterna-daha-en, только без “уменьшить движение”: телефон наклоняется за указателем,
   лепестки и листья уходят в параллакс при прокрутке, в белой плашке по очереди меняются формы заголовков. */
(function () {
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var root = document.querySelector('.lx[data-design="b2-alterna-daha-en"]');
  if (!root) return;
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    root.querySelectorAll('[data-tilt]').forEach(function (el) {
      var p = el.parentElement;
      p.addEventListener('pointermove', function (e) {
        var r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(900px) rotateY(' + (x * 16).toFixed(2) + 'deg) rotateX(' + (-y * 12).toFixed(2) + 'deg)';
      });
      p.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }
  var para = root.querySelectorAll('[data-parallax]'), tick = false;
  function frame() {
    tick = false;
    para.forEach(function (el) {
      var r = el.getBoundingClientRect(), c = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.setProperty('--py', (-c * parseFloat(el.dataset.parallax)).toFixed(1) + 'px');
    });
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
  var cEl = root.querySelector('#dh-cycle'), cycle = ['yakaladı → yakalandı → korku', 'polis → çete → vatandaş', 'etken → edilgen → duygu'], ci = 0;
  if (cEl) setInterval(function () {
    cEl.classList.add('swap');
    setTimeout(function () { ci = (ci + 1) % cycle.length; cEl.textContent = cycle[ci]; cEl.classList.remove('swap'); }, 350);
  }, 2600);
})();
