/* a2-turkish-keske: анимации первого экрана сайта turkish-keske (день a2.15: поломки в квартире). Телефон въезжает снизу, счётчик карточки растёт до 4,
   стикеры падают с отскоком и потом плавают, в строке телефона печатаются фразы дня. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const $ = (s) => document.querySelector(s);
  const phone = $('.tk-phone');
  if (!phone) return;

  const phrases = [
    ['Musluk akıyor', 'banyo'],
    ['Lamba yanmıyor', 'koridor'],
    ['Pencere kapanmıyor', 'salon'],
    ['Sifon çalışmıyor', 'tuvalet'],
    ['Ustanın gelmesi gerek', '-mAsI gerek'],
  ];
  const line = $('.tk-line');
  const ru = $('.tk-ru');
  let pi = 0, ci = phrases[0][0].length, del = true, timer = null, on = false;
  const tick = () => {
    const p = phrases[pi][0];
    if (del) {
      ci -= 1; line.textContent = p.slice(0, ci);
      if (ci <= 0) { del = false; pi = (pi + 1) % phrases.length; ru.textContent = ''; }
      timer = setTimeout(tick, 35); return;
    }
    ci += 1; line.textContent = p.slice(0, ci);
    if (ci >= p.length) { ru.textContent = phrases[pi][1]; del = true; timer = setTimeout(tick, 2300); return; }
    timer = setTimeout(tick, 70 + Math.random() * 60);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !on) { on = true; timer = setTimeout(tick, 1600); }
      if (!e.isIntersecting) { on = false; clearTimeout(timer); }
    }), { threshold: 0.1 }).observe(phone);
  }

  if (!window.gsap) return;
  const cnt = $('.tk-n');
  const o = { v: 0 };
  gsap.timeline({ delay: 0.15 })
    .from('.lx-app > *', { y: -30, duration: 0.6, ease: 'back.out(2)', stagger: 0.1 })
    .from(phone, { y: 220, x: 60, rotation: 12, duration: 1.1, ease: 'power3.out' }, '<.1')
    .to(o, { v: 4, duration: 1.6, ease: 'power2.out', onUpdate: () => { cnt.textContent = Math.round(o.v); } }, '-=.5')
    .from('.tk-stick', { y: -160, rotation: '+=40', scale: 0.4, duration: 1, ease: 'bounce.out', stagger: 0.15 }, '<')
    .from('.lx-hero__meta', { y: 30, scale: 0.6, duration: 0.6, ease: 'back.out(2.5)' }, '<.2');
  gsap.to('.tk-stick', { y: '-=10', duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4, delay: 2.5 });
})();
