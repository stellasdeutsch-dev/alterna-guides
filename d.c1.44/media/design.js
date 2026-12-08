/* c1-turkce-mutfak: как на сайте, карточки бенто наклоняются за курсором (tilt), заголовок выезжает строками,
   а верный выбор героя заставляет магниты подпрыгнуть. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const cards = document.querySelectorAll('.mf-hc');
  if (!cards.length) return;
  gsap.from('.mf-hc', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
  gsap.from('.mf-magnet', { scale: 0.4, opacity: 0, duration: 0.6, stagger: 0.08, delay: 0.4, ease: 'back.out(2)' });
  if (matchMedia('(hover: hover)').matches) {
    cards.forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(c, { rotationY: x * 10, rotationX: -y * 10, transformPerspective: 700, duration: 0.4 });
      });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotationX: 0, rotationY: 0, duration: 0.6 }));
    });
  }
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.st-opt');
    if (!opt || opt.dataset.ok !== 'true') return;
    gsap.fromTo('.mf-magnet', { y: 0 }, { y: -12, duration: 0.18, yoyo: true, repeat: 1, stagger: 0.06, ease: 'power2.out' });
  });
})();
