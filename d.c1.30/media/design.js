/* c1-turkce-doktor: анимации первого экрана сайта turkce-doktor. Заголовок поднимается, спасательный круг въезжает
   с упругим elastic, чипы выпрыгивают и покачиваются, капсулы плавают, круг наклоняется за курсором.
   Вращение круга, троса и бегущая полоса сделаны в CSS. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const buoy = document.querySelector('.td-buoy-wrap');
  if (!buoy) return;
  gsap.fromTo('.lx-hero h1', { y: 30 }, { y: 0, duration: 1, ease: 'power3.out' });
  gsap.fromTo(buoy, { scale: 0.6, rotation: -40 }, { scale: 1, rotation: 0, duration: 1.4, ease: 'elastic.out(1,.55)', delay: 0.15 });
  gsap.fromTo('.td-chip', { y: 24, scale: 0.8 }, { y: 0, scale: 1, duration: 0.8, stagger: 0.12, ease: 'back.out(2.5)', delay: 0.5 });
  document.querySelectorAll('.td-chip').forEach((el, i) => gsap.to(el, { y: i % 2 ? 9 : -9, duration: 2.4 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.4 }));
  document.querySelectorAll('.td-pill').forEach((el, i) => gsap.to(el, { y: i % 2 ? 12 : -12, rotation: '+=' + (i % 2 ? 14 : -14), duration: 3 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  if (matchMedia('(hover: hover)').matches) {
    const rx = gsap.quickTo(buoy, 'rotationX', { duration: 0.6, ease: 'power3' });
    const ry = gsap.quickTo(buoy, 'rotationY', { duration: 0.6, ease: 'power3' });
    addEventListener('pointermove', (e) => { rx((e.clientY / innerHeight - 0.5) * -30); ry((e.clientX / innerWidth - 0.5) * 40); }, { passive: true });
  } else {
    gsap.to(buoy, { rotationY: 22, rotationX: -12, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.6 });
  }
})();
