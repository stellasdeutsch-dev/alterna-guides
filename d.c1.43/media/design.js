/* c1-turkish-catilari: как на сайте, слово в портале собирается по слоям, суффиксы-орбиты кружат вокруг треугольника,
   а верный выбор героя бьёт молнией по порталу. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const pw = document.querySelectorAll('.ct-pw span');
  if (!pw.length) return;
  gsap.from(pw, { y: -40, opacity: 0, scale: 1.4, duration: 0.5, stagger: 0.14, ease: 'back.out(2)', delay: 0.2 });
  gsap.from('.ct-legend span', { opacity: 0, y: 8, duration: 0.4, stagger: 0.12, delay: 0.9 });
  document.querySelectorAll('.ct-orb').forEach((o, i) => {
    gsap.to(o, { x: i % 2 ? -12 : 12, y: i % 2 ? 10 : -10, duration: 3 + i * 0.7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.st-opt');
    if (!opt || opt.dataset.ok !== 'true') return;
    gsap.fromTo('.ct-bolt', { opacity: 1 }, { opacity: 0, duration: 0.12, yoyo: true, repeat: 5 });
    gsap.fromTo('.ct-pw', { scale: 1 }, { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  });
})();
