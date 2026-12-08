/* c1-alterna-noktalama: анимации сайта. Счётчики в карточках цифр, блоки поднимаются при прокрутке (data-rv),
   магнитные кнопки при точном указателе. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const count = (el) => {
    const target = parseFloat(el.dataset.count), t0 = performance.now();
    const step = (now) => { const p = Math.min((now - t0) / 1500, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  document.querySelectorAll('.lx-scene [data-count]').forEach(count);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('nk-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.st-ch, .st-note, .st-choice, .dy-goal').forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.style.transitionDelay = (Math.min(i % 5, 4) * 0.06) + 's';
      el.classList.add('nk-rv'); io.observe(el);
    });
  }
  if (matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.lx-btn, .lx-next').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }
})();
