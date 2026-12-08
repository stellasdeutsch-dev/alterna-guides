/* c1-turkce-tapu: анимации сайта turkce-tapu. Документ и ключ в первом экране плавают (CSS), карточки глав поднимаются
   с лёгким отскоком при появлении (.rv сайта), строки слов выезжают слева (.trow). Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap || !('IntersectionObserver' in window)) return;
  const batch = (sel, from, to) => {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) return;
    gsap.set(els, from);
    const io = new IntersectionObserver((es) => {
      const show = es.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!show.length) return;
      show.forEach((el) => io.unobserve(el));
      gsap.to(show, { ...to, stagger: 0.08, clearProps: 'transform,opacity' });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  };
  batch('.st-ch, .dy-goal, .dy-you', { y: 32 }, { y: 0, duration: 0.7, ease: 'back.out(1.4)' });
  batch('.st-words li', { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
})();
