/* c1-turkce-kahve: анимации сайта turkce-kahve. Чашка выезжает, декорации парят, лента бежит, заголовки разделов
   проявляются мазком кисти, при верном выборе взлетают шарики. Только если движение не выключено. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (!document.querySelector('.kh-scene')) return;

  gsap.from('.kh-cof', { y: 40, opacity: 0, scale: 0.92, duration: 1, delay: 0.3, ease: 'power3.out' });
  $$('[data-float]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? -16 : 16, rotate: i % 2 ? 4 : -4, duration: 2.6 + (i % 3) * 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  $$('.kh-mq-track').forEach((t) => gsap.fromTo(t, { xPercent: 0 }, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 }));

  /* заголовки разделов проявляются слева направо, как на сайте */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      io.unobserve(x.target);
      gsap.fromTo(x.target, { clipPath: 'inset(-30% 100% -30% 0)' }, { clipPath: 'inset(-30% -5% -30% 0)', duration: 1, ease: 'power2.inOut', onComplete: () => { x.target.style.clipPath = ''; } });
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('.lx-ph h2, .st-sub').forEach((h) => io.observe(h));
  }

  /* шарики сайта при верном ответе */
  const P = ['balloon-yellow', 'balloon-green', 'balloon-pink', 'balloon-blue', 'btn-red', 'btn-yellow', 'fly-pink', 'fly-red'];
  const party = (k) => {
    for (let i = 0; i < k; i++) {
      const im = document.createElement('img');
      im.className = 'kh-party'; im.alt = ''; im.setAttribute('aria-hidden', 'true');
      im.src = `media/deco/${P[i % P.length]}.webp`;
      im.style.left = `${5 + Math.random() * 80}%`;
      im.style.width = `${50 + Math.random() * 40}px`;
      document.body.appendChild(im);
      gsap.to(im, { y: -(innerHeight + 300), x: (Math.random() - 0.5) * 120, rotate: (Math.random() - 0.5) * 60, duration: 3 + Math.random() * 2, delay: i * 0.12, ease: 'power1.in', onComplete: () => im.remove() });
    }
  };
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.st-opt');
    if (opt && opt.dataset.ok === 'true' && !opt.disabled) setTimeout(() => party(8), 60);
  });
})();
