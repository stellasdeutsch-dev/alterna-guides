/* b2-turkce-toptan-pazarlik: бирки морфем на острове выскакивают по одной, как в разборе слова на сайте.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.tp-hero');
  if (!root) return;
  gsap.from(root.querySelector('.tp-h'), { y: 24, opacity: 0, duration: 0.7, ease: 'power2.out' });
  gsap.from(root.querySelectorAll('.tp-btn'), { y: 16, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.2 });
  gsap.from(root.querySelectorAll('.tp-tags span'), { y: -14, opacity: 0, duration: 0.35, stagger: 0.07, ease: 'back.out(2)', delay: 0.25 });
})();
