/* d.b2.03: как на сайте kw-05-cobalt, карточки бенто поднимаются по очереди, чип “Kimlik tespiti” мягко въезжает.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.lx[data-design="b2-kw-05-cobalt"]');
  if (!root) return;
  gsap.from(root.querySelectorAll('.kc-card'), { y: 28, opacity: 0, duration: .6, ease: 'power3.out', stagger: .08, delay: .1 });
  gsap.from(root.querySelectorAll('.kc-c1'), { x: -24, opacity: 0, duration: .7, ease: 'power3.out', delay: .7 });
})();
