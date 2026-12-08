/* c1-turkce-ev-esyalari: движение первого экрана сайта turkce-ev-esyalari. Цветные буквы по очереди подпрыгивают при
   появлении и при наведении, каракуля-звезда слегка отстаёт при прокрутке. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const letters = [...document.querySelectorAll('.ev-blob > span')];
  if (!letters.length) return;
  const jig = (s) => { s.classList.remove('ev-jig'); void s.offsetWidth; s.classList.add('ev-jig'); };
  letters.forEach((s, i) => {
    s.addEventListener('pointerenter', () => jig(s));
    s.addEventListener('animationend', () => s.classList.remove('ev-jig'));
    setTimeout(() => jig(s), 250 + i * 90);
  });
  const scr = document.querySelector('.ev-scribble');
  let tick = false;
  addEventListener('scroll', () => {
    if (tick || !scr) return;
    tick = true;
    requestAnimationFrame(() => { tick = false; scr.style.translate = `0 ${Math.min(scrollY, 600) * 0.25}px`; });
  }, { passive: true });
})();
