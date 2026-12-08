/* c1-turkce-gelecek-zaman: как hero-тред сайта, строки колонки в белой карточке появляются по одной,
   когда карточка попадает на экран. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const thread = document.querySelector('.gz-thread');
  if (!thread || !('IntersectionObserver' in window)) return;
  const lines = [...thread.querySelectorAll('.gz-tline')];
  lines.forEach((l, i) => l.style.setProperty('--i', i));
  thread.classList.add('is-wait');
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect();
    requestAnimationFrame(() => thread.classList.remove('is-wait'));
  }, { threshold: 0.25 }).observe(thread);
})();
