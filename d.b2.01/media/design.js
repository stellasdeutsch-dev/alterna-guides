/* d.b2.01: движение сайта turkce-saat. Чайки летят через кадр и покачиваются (как .gull на сайте),
   флаг на башне колышется. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.lx[data-design="b2-turkce-saat"] .ts-hero');
  if (!root) return;
  root.querySelectorAll('.ts-gull').forEach((g, i) => {
    gsap.fromTo(g, { x: -700 - i * 120, y: 0 }, { x: 400, duration: 20 + i * 4, ease: 'none', repeat: -1, delay: -i * 6 });
    gsap.to(g, { y: -14, duration: 1.6 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  const flag = root.querySelector('.ts-flag');
  if (flag) gsap.to(flag, { scaleX: 0.86, transformOrigin: '0% 50%', duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
})();
