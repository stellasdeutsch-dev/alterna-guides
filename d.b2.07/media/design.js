/* d.b2.07: как на сайте turkce-isim, суффиксы-“приложения” выскакивают по очереди (cpop), карточки поднимаются.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.lx[data-design="b2-turkce-isim"] .ti-hero');
  if (!root) return;
  gsap.from(root.querySelectorAll('.ti-mc'), { y: 24, duration: .5, stagger: .06, ease: 'power3.out' });
  gsap.from(root.querySelectorAll('.ti-app'), { scale: .4, duration: .45, stagger: .12, delay: .4, ease: 'back.out(2.2)' });
})();
