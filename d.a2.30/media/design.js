/* a2-turkce-mak-ma: стопка карточек первого экрана сайта turkce-mak-ma. Каждые 2,6 с карточка переворачивается
   и показывает новый шаг рецепта с фото, задние карточки качаются. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const card = document.querySelector('.mm-scard');
  if (!card) return;
  const img = card.querySelector('.mm-ava');
  const w = card.querySelector('b');
  const r = card.querySelector('small');
  const C = [
    ['p-cafe2', 'Doğrayarak', 'soğanı doğrayarak'],
    ['p-friends', 'Karıştırarak', 'yavaşça karıştırarak'],
    ['p-sun', 'Pişirmeden önce', 'pişirmeden önce yıka'],
    ['p-uni', 'Yıkadıktan sonra', 'fasulyeyi yıkadıktan sonra'],
  ];
  let k = 0, t = null;
  const sw = () => { const c = C[k]; img.src = `media/${c[0]}.webp`; w.textContent = c[1]; r.textContent = c[2]; };
  const next = () => {
    k = (k + 1) % C.length;
    if (!window.gsap) { sw(); return; }
    gsap.to(card, { rotationY: 90, duration: 0.25, ease: 'power2.in', onComplete: () => { sw(); gsap.to(card, { rotationY: 0, duration: 0.5, ease: 'back.out(2)' }); } });
    gsap.to('.mm-b1', { rotation: '-=7', duration: 0.3, yoyo: true, repeat: 1 });
    gsap.to('.mm-b2', { rotation: '+=7', duration: 0.3, yoyo: true, repeat: 1 });
  };
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !t) t = setInterval(next, 2600);
    if (!e.isIntersecting) { clearInterval(t); t = null; }
  }), { threshold: 0.3 }).observe(card);
})();
