/* b2-sehir-yollar: движение сайта “Nasıl giderim?” без ScrollTrigger.
   При прокрутке первого экрана человечек опускается, растения и город уходят в параллакс (как на сайте),
   главы, стикеры и планшеты выбора подпрыгивают при появлении (batch .rv: y 34, scale .97, back.out),
   реплики выскакивают по одной, как сообщения чата. Только при prefers-reduced-motion: no-preference. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const $ = (s) => document.querySelector(s);
  const room = $('.b2sy-room');
  if (!room) return;

  /* параллакс первого экрана */
  const scene = room.closest('.lx-scene');
  const man = $('.b2sy-man'), pl = $('.b2sy-plant--l'), pr = $('.b2sy-plant--r'), sky = $('.b2sy-sky');
  let tick = false;
  const onScroll = () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      tick = false;
      const h = scene.offsetHeight || 1;
      const p = Math.min(Math.max(scrollY / h, 0), 1);
      gsap.set(man, { y: 60 * p });
      gsap.set(pl, { y: -80 * p, x: -30 * p });
      gsap.set(pr, { y: -140 * p, x: 30 * p });
      gsap.set(sky, { y: 40 * p });
    });
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* появление блоков: подпрыгивают снизу, без прозрачности, текст виден всегда */
  const pop = (els, from, stagger) => gsap.from(els, { ...from, stagger, clearProps: 'transform' });
  const io = new IntersectionObserver((entries) => {
    const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!batch.length) return;
    batch.forEach((el) => io.unobserve(el));
    const bubbles = batch.filter((el) => el.classList.contains('st-b'));
    const blocks = batch.filter((el) => !el.classList.contains('st-b'));
    if (blocks.length) pop(blocks, { y: 34, scale: 0.97, duration: 0.8, ease: 'back.out(1.7)' }, 0.08);
    if (bubbles.length) pop(bubbles, { y: 20, scale: 0.9, transformOrigin: '0 100%', duration: 0.5, ease: 'back.out(2)' }, 0.25);
  }, { rootMargin: '0px 0px -10% 0px' });
  const start = innerHeight;
  document.querySelectorAll('.st-ch, .st-note, .st-quirk, .st-choice, .st-b, .lx-stats li, .dy-goal__i').forEach((el) => {
    if (el.getBoundingClientRect().top > start) io.observe(el);
  });

  /* выбор: верный вариант подпрыгивает, как кружок-радио в квизе */
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.st-opt');
    if (!opt) return;
    gsap.fromTo(opt, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', clearProps: 'scale' });
  });
})();
