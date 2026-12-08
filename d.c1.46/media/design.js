/* c1-turkce-zarf-fiil: анимация первого экрана сайта. Переписка в телефоне появляется по одной реплике
   и начинается заново (тот же таймлайн GSAP, что у #heroChat на сайте). Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const hm = [...document.querySelectorAll('#zf-heroChat .m')];
  if (!hm.length) return;
  gsap.set(hm, { opacity: 0, y: 12 });
  gsap.timeline({ repeat: -1, repeatDelay: 2.4 })
    .to(hm, { opacity: 1, y: 0, duration: 0.4, stagger: 1.1 })
    .to(hm, { opacity: 0, duration: 0.3 }, '+=2');
})();
