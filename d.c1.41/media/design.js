/* c1-turkce-diziler: анимации первого экрана сайта “Турецкие сериалы”. Столбики эквалайзера растут снизу,
   процент “anlıyorum” досчитывает до 85, полоса понимания заполняется, виджеты всплывают с мягкой тенью. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const hv = document.querySelector('.dz-hv');
  if (!hv) return;
  const num = hv.querySelector('.dz-wg-n span');
  const tl = gsap.timeline({ delay: 0.15 });
  tl.from(hv.querySelector('.dz-img'), { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0)
    .from(hv.querySelectorAll('.dz-bars i'), { height: 0, duration: 0.9, stagger: 0.05, ease: 'power3.out' }, 0.2)
    .from(hv.querySelectorAll('.dz-wg'), { y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'back.out(1.4)' }, 0.4)
    .from(hv.querySelector('.dz-pbar i'), { scaleX: 0, duration: 1.2, ease: 'power2.out' }, 0.7);
  if (num) {
    const o = { v: 0 };
    tl.to(o, { v: 85, duration: 1.2, ease: 'power2.out', onUpdate: () => { num.textContent = Math.round(o.v); } }, 0.7);
  }
})();
