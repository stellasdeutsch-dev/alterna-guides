/* b2-kw-01-course-landing: движение сайта. Элементы первого экрана появляются снизу (.rv → .in сайта, шаг 80 мс),
   пунктирная линия между шагами прорисовывается сверху вниз, как mods-line сайта. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
  const root = document.querySelector('.lx[data-design="b2-kw-01-course-landing"]');
  if (!root) return;
  const ease = 'cubic-bezier(.22, .61, .36, 1)';
  const items = [...root.querySelectorAll('.k1-txt, .k1-card, .k1-ctas > *')];
  const groups = new Map();
  items.forEach((el) => {
    const k = groups.get(el.parentElement) || 0;
    groups.set(el.parentElement, k + 1);
    el.style.opacity = '0';
    el.style.translate = '0 20px';
    el.style.transition = `opacity .6s ${ease} ${(k % 4) * 80}ms, translate .6s ${ease} ${(k % 4) * 80}ms, transform .3s ${ease}, box-shadow .3s ${ease}`;
  });
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.opacity = '';
      e.target.style.translate = '';
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
  const chs = root.querySelector('.st-chs');
  if (chs) {
    chs.classList.add('k1-line');
    const lio = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { chs.classList.add('k1-line-in'); lio.disconnect(); }
    });
    lio.observe(chs);
  }
})();
