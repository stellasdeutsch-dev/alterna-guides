/* b2-turkce-araba-kiralama: анимации сайта “Türkçe за рулём”. Заголовок поднимается, как слова .hero-h на сайте,
   теги на сцене выпрыгивают по одному, машина въезжает слева. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.ak-hero');
  if (!root) return;
  gsap.from('.lx[data-design="b2-turkce-araba-kiralama"] h1', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' });
  gsap.from(root.querySelectorAll('.ak-tag'), { scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2)', delay: 0.2 });
  gsap.from(root.querySelector('.ak-pcar'), { x: -180, duration: 1.1, ease: 'power2.out', delay: 0.3 });
})();
