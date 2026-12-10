/* d.b2.08: как на сайте turkish-b1-23-kogda, рукописный знак “пишется” слева направо (write),
   строка под ним поднимается. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.lx[data-design="b2-turkish-b1-23-kogda"] .kg-hero');
  if (!root) return;
  gsap.fromTo(root.querySelector('.kg-wm'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .9, ease: 'power2.inOut' });
  gsap.from(root.querySelectorAll('.kg-tag span'), { y: 18, duration: .5, stagger: .1, delay: .35, ease: 'power3.out' });
})();
