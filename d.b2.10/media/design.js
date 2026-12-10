/* b2-kw-02-gravity: анимации шаблона kw-02. Логотип и подпись проявляются снизу, как блоки .rv,
   плашки на лошади выпрыгивают по очереди. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.kg-hero');
  if (!root) return;
  const ease = 'power3.out';
  gsap.from(root.querySelector('.kg-logo'), { y: 40, opacity: 0, duration: 0.9, ease });
  gsap.from(root.querySelector('.kg-stage'), { y: 60, opacity: 0, duration: 1, ease, delay: 0.15 });
  gsap.from(root.querySelectorAll('.kg-chip'), { scale: 0.7, opacity: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(2)', delay: 0.6 });
  gsap.from(root.querySelector('.kg-title'), { y: 24, opacity: 0, duration: 0.8, ease, delay: 0.4 });
})();
