/* d.b2.06: как на сайте turkce-okuma, шары и солнце смещаются при прокрутке с разной скоростью (параллакс слоёв).
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const card = document.querySelector('.lx[data-design="b2-turkce-okuma"] .ok-card');
  if (!card) return;
  const layers = [[card.querySelector('.ok-sun'), .25], ...[...card.querySelectorAll('.ok-bl use')].map((el, i) => [el, -.12 - i * .05])];
  const setters = layers.filter(([el]) => el).map(([el, k]) => [gsap.quickTo(el, 'y', { duration: .6, ease: 'power3.out' }), k]);
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(scrollY, innerHeight);
      setters.forEach(([set, k]) => set(y * k));
      ticking = false;
    });
  }, { passive: true });
})();
