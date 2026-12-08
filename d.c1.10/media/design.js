/* c1-alterna-turkce: параллакс стикеров первого экрана, как data-par на сайте. Только без “уменьшить движение”. */
(function () {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var stk = document.querySelectorAll('.lx-scene .at-stk[data-par]');
  if (!stk.length) return;
  var ticking = false;
  function move() {
    var y = window.scrollY;
    stk.forEach(function (el) { el.style.transform = 'translate3d(0,' + (-y * parseFloat(el.dataset.par)).toFixed(1) + 'px,0)'; });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
})();
