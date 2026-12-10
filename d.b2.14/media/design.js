/* b2-kw-06-subscriptions: первый экран сайта собирается по частям: плашка поднимается, заголовки
   выезжают с боков, чай и свиток чуть покачиваются. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.ks-hero');
  if (!root) return;
  const ease = 'power3.out';
  gsap.from(root.querySelector('.ks-plate'), { y: 40, opacity: 0, duration: 0.9, ease });
  gsap.from(root.querySelector('.ks-side--l'), { x: -30, opacity: 0, duration: 0.8, ease, delay: 0.15 });
  gsap.from(root.querySelector('.ks-side--r'), { x: 30, opacity: 0, duration: 0.8, ease, delay: 0.15 });
  gsap.to(root.querySelector('.ks-scroll'), { rotation: 2, duration: 3, ease: 'sine.inOut', repeat: 5, yoyo: true });
  gsap.from(root.querySelector('.ks-tea'), { y: 20, opacity: 0, duration: 0.8, ease, delay: 0.4 });
})();
