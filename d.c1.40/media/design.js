/* c1-hastane-istanbul: анимации сайта “Больница в Стамбуле”. Метки времени появляются по одной (.tmark.on),
   бабл выскакивает с пиксельным шагом (pop), заголовок проявляется ступеньками (steps), как буквы героя на сайте. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.hi-hero');
  if (!root) return;
  gsap.from('.lx[data-design="c1-hastane-istanbul"] h1', { opacity: 0, y: 16, scale: 0.94, duration: 0.5, ease: 'steps(4)' });
  gsap.from(root.querySelectorAll('.hi-tmark'), { opacity: 0, y: 10, duration: 0.5, stagger: 0.18, ease: 'power3.out', delay: 0.3 });
  gsap.from(root.querySelector('.hi-bubble'), { opacity: 0, y: 9, scale: 0.96, duration: 0.34, ease: 'steps(3)', delay: 0.6 });
  gsap.from(root.querySelectorAll('.hi-walk'), { x: -14, duration: 0.8, ease: 'steps(6)', stagger: 0.2, delay: 0.2 });
})();
