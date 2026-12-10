/* d.b2.04: как на сайте turkce-ek-fiil, карточка в руке у женщины меняет надпись (там #cardw), здесь фразы окна.
   Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const card = document.querySelector('.lx[data-design="b2-turkce-ek-fiil"] .ef-card');
  if (!card) return;
  const b = card.querySelector('b'), s = card.querySelector('small');
  const lines = [['Gişe 3', 'sıra no. 47'], ['Sonuncu kim?', 'canlı sıra'], ['Tekrar eder misiniz?', 'lütfen'], ['Gişe 3', 'sıra no. 47']];
  let i = 0;
  const next = () => {
    i = (i + 1) % lines.length;
    gsap.to(card, { opacity: 0, y: -6, duration: .25, ease: 'power2.in', onComplete: () => {
      b.textContent = lines[i][0]; s.textContent = lines[i][1];
      gsap.fromTo(card, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .35, ease: 'power2.out' });
    } });
  };
  setInterval(next, 2600);
})();
