/* b2-turkce-modal: путник сайта идёт вверх по склону, ноги и рука качаются, строки фразы выезжают снизу.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.md-hero');
  if (!root) return;
  const swing = (sel, from, to, origin) => {
    const el = root.querySelector(sel);
    if (!el) return;
    gsap.fromTo(el, { rotation: from, svgOrigin: origin }, { rotation: to, svgOrigin: origin, duration: 0.65, ease: 'sine.inOut', repeat: 9, yoyo: true });
  };
  swing('.md-leg-b', -14, 12, '-1 -30');
  swing('.md-leg-f', 12, -12, '-2 -30');
  swing('.md-arm', -6, 8, '-5 -51');
  gsap.from(root.querySelectorAll('.md-h span'), { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
})();
