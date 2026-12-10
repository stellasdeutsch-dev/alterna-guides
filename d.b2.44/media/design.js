/* d.b2.44: движение и полоса прочитанного сайта turkce-goc-idaresi.
   Полоса .prog: мятная, 5px, растёт с прокруткой (это индикатор, а не анимация, работает всегда).
   При prefers-reduced-motion: no-preference цветные колонки первого экрана поднимаются по очереди,
   а карточки глав, плашки и пузыри подъезжают снизу при появлении (как ScrollTrigger.batch('.rv') на сайте),
   только сдвигом, без прозрачности: текст виден всегда. */
(() => {
  const root = document.querySelector('.lx[data-design="b2-turkce-goc-idaresi"]');
  if (!root) return;
  const bar = document.createElement('div');
  bar.className = 'b2goc-prog';
  bar.setAttribute('aria-hidden', 'true');
  root.appendChild(bar);
  let tick = false;
  const upd = () => {
    tick = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();

  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  gsap.from('.b2goc-ha', { y: 30, duration: 0.7, stagger: 0.1, ease: 'power2.out', clearProps: 'transform' });
  const io = new IntersectionObserver((entries) => {
    const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!batch.length) return;
    batch.forEach((el) => io.unobserve(el));
    gsap.from(batch, { y: 28, duration: 0.6, stagger: 0.08, ease: 'power2.out', clearProps: 'transform' });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.st-ch, .st-note, .st-quirk, .st-choice, .st-b, .dy-goal__i, .st-words li').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
  });
})();
