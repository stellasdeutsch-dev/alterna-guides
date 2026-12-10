/* d.b2.37: движение сайта berber-turkce без GSAP и только без “уменьшить движение”:
   телефон наклоняется за указателем, облака расходятся при прокрутке, посты-главы доворачиваются из наклона. */
(function () {
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var root = document.querySelector('.lx[data-design="b2-berber-turkce"]');
  if (!root) return;
  var hero = root.querySelector('.bb-hero'), iph = root.querySelector('.bb-iph');
  if (hero && iph && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var dx = e.clientX / window.innerWidth - .5, dy = e.clientY / window.innerHeight - .5;
      iph.style.transform = 'rotateY(' + (dx * 14).toFixed(2) + 'deg) rotateX(' + (-dy * 8).toFixed(2) + 'deg)';
    });
    hero.addEventListener('pointerleave', function () { iph.style.transform = ''; });
  }
  var wide = window.matchMedia('(min-width: 760px)'), clouds = root.querySelectorAll('.bb-cloud'), posts = root.querySelectorAll('.st-ch'), tick = false;
  function frame() {
    tick = false;
    var vh = window.innerHeight, y = window.scrollY;
    clouds.forEach(function (c, i) { c.style.translate = ((i % 2 ? -1 : 1) * Math.min(y, 600) * .08).toFixed(1) + 'px 0'; });
    if (!wide.matches) { posts.forEach(function (p) { p.style.rotate = ''; }); return; }
    posts.forEach(function (p, i) {
      var top = p.getBoundingClientRect().top, k = Math.max(0, Math.min(1, (vh * .98 - top) / (vh * .38)));
      if (top > vh * 1.6) k = 1; /* далеко внизу пост ровный: наклон появляется только на подходе к экрану */
      p.style.rotate = ((1 - k) * (i % 2 ? 2 : -2)).toFixed(2) + 'deg';
    });
  }
  function onScroll() { if (!tick) { tick = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
