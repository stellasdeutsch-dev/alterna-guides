/* как на сайте özgeçmiş: предметы коллажа первого экрана выезжают снизу (G.from('.collage …', { y: 40, stagger: .1 })) */
(function () {
  if (!window.gsap || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  gsap.from('.c1oz-collage > *', { y: 40, duration: 0.8, stagger: 0.1, ease: 'power2.out', clearProps: 'transform' });
})();
