/* b2-turkce-zaman: первый экран появляется, как на сайте (rv, rv-l, rv-r): заголовок поднимается,
   золотая карточка выезжает слева, ледяная справа, цифры и плашка следом. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.tz-hero');
  if (!root) return;
  const ease = 'power3.out';
  gsap.from(root.querySelectorAll('.tz-h span, .tz-kick'), { y: 24, opacity: 0, duration: 0.7, ease, stagger: 0.08 });
  gsap.from(root.querySelector('.tz-card--gold'), { x: -40, opacity: 0, duration: 0.8, ease, delay: 0.2 });
  gsap.from(root.querySelector('.tz-card--ice'), { x: 40, opacity: 0, duration: 0.8, ease, delay: 0.2 });
  gsap.from(root.querySelector('.tz-vs'), { scale: 0.6, opacity: 0, duration: 0.6, ease, delay: 0.35 });
  gsap.from(root.querySelectorAll('.tz-stats > *'), { y: 16, opacity: 0, duration: 0.6, ease, delay: 0.4, stagger: 0.06 });
})();
