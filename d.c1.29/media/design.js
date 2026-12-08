/* c1-turkce-dilek-sart: анимации сайта turkce-dilek-sart. Слоги падают сверху (CSS), бенто-карточки цифр поднимаются
   с отскоком back.out, как .rv на сайте, пузырь с фразой слегка покачивается. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  if (!document.querySelector('.ds-art')) return;
  gsap.from('.lx-hero .lx-stats li', { y: 40, duration: 0.7, stagger: 0.08, ease: 'back.out(1.5)', delay: 0.3, clearProps: 'transform' });
  gsap.from('.ds-bubble', { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(2.5)', delay: 0.7 });
  gsap.fromTo('.ds-dd', { rotation: 4 }, { rotation: 18, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 });
})();
