/* b2-turkce-a2-25-ip: мяч сайта подпрыгивает на корте, тень растёт и сжимается в такт.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.ip-hero');
  if (!root) return;
  const ball = root.querySelector('.ip-ball');
  const shadow = root.querySelector('.ip-shadow');
  if (!ball || !shadow) return;
  const tl = gsap.timeline({ repeat: 2, delay: 1.2 });
  tl.to(ball, { y: -70, duration: 0.45, ease: 'power2.out' })
    .to(shadow, { scale: 0.55, opacity: 0.5, duration: 0.45, ease: 'power2.out' }, '<')
    .to(ball, { y: 0, duration: 0.45, ease: 'power2.in' })
    .to(shadow, { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.in' }, '<');
})();
