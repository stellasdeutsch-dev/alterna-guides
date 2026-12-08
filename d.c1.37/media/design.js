/* Как на сайте turkce-goc-idaresi: цветные колонки первого экрана поднимаются по очереди. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  gsap.from('.goc-ha', { y: 30, duration: 0.7, stagger: 0.1, ease: 'power2.out' });
})();
