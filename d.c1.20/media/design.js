/* c1-turkce-dolayli-soru: появление карточек снизу с пружиной, как .rv на сайте. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
  const cards = [...document.querySelectorAll('.st-ch')];
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ds-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  cards.forEach((c) => { if (c.getBoundingClientRect().top > innerHeight) { c.classList.add('ds-rv'); io.observe(c); } });
})();
