/* c1-turkce-hamam: как на сайте, в белой пилюле на изникской ленте сменяются формулы дня,
   шар и пар отстают при прокрутке (параллакс), верный выбор героя поднимает шар выше. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const pills = document.querySelectorAll('.hm-iz-w[data-words]');
  if (!pills.length) return;
  pills.forEach((el, k) => {
    const words = el.dataset.words.split('|');
    let i = 0;
    setInterval(() => {
      i = (i + 1) % words.length;
      gsap.to(el, { opacity: 0, y: -6, duration: 0.3, onComplete: () => { el.textContent = words[i]; gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }); } });
    }, 2600 + k * 500);
  });
  const bal = document.querySelector('.hm-balpos');
  const steam = document.querySelector('.hm-steam');
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => {
      tick = false;
      const y = Math.min(scrollY, 500);
      if (bal) gsap.set(bal, { y: y * -0.25 });
      if (steam) gsap.set(steam, { y: y * -0.1 });
    });
  }, { passive: true });
  document.addEventListener('click', (e) => {
    const opt = e.target.closest('.st-opt');
    if (!opt || opt.dataset.ok !== 'true') return;
    gsap.fromTo('.hm-balin', { y: 0 }, { y: -40, duration: 0.6, yoyo: true, repeat: 1, ease: 'power2.inOut' });
  });
})();
