/* b2-turkce-sifat: анимации сайта “Прилагательное впереди существительного”. Заголовок поднимается, плитки слов
   влетают с поворотом, как #heroTiles, и по нажатию меняются местами (на сайте güzel ev / ev güzel). */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.ts-scene');
  if (!root) return;
  gsap.from('.lx[data-design="b2-turkce-sifat"] .lx-hero h1', { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out' });
  gsap.from(root.querySelectorAll('.ts-tile'), { opacity: 0, y: 40, rotate: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 });
  gsap.from(root.querySelector('.ts-cap'), { opacity: 0, y: 10, duration: 0.5, delay: 0.7 });
  const tiles = root.querySelector('.ts-tiles');
  const a = root.querySelector('.ts-tile--adj');
  const b = root.querySelector('.ts-tile--noun');
  let swapped = false, dx = 0, dy = 0;
  tiles.addEventListener('click', () => {
    if (!swapped) { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); dx = rb.left - ra.left; dy = rb.top - ra.top; }
    swapped = !swapped;
    gsap.to(a, { x: swapped ? dx : 0, y: swapped ? dy : 0, duration: 0.7, ease: 'power3.inOut' });
    gsap.to(b, { x: swapped ? -dx : 0, y: swapped ? -dy : 0, duration: 0.7, ease: 'power3.inOut' });
  });
})();
