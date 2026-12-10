/* d.b2.02: перья сайта turkce-tanisma медленно падают в первом экране и покачиваются.
   Перо из символа сайта, заливка сплошная. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const hero = document.querySelector('.lx[data-design="b2-turkce-tanisma"] .tn-hero');
  if (!hero) return;
  const NS = 'http://www.w3.org/2000/svg';
  const feather = () => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 40 120');
    s.setAttribute('class', 'tn-feather');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path d="M22 4c12 16 15 46 9 76-3 15-7 24-9 32-3-12-11-24-13-42C6 45 10 20 22 4z" fill="#f2f4f7" stroke="#d6dbe1"/><path d="M21 116c0-30 1-74 1-112" stroke="#c9cfd6" stroke-width="1.2" fill="none"/>';
    Object.assign(s.style, { position: 'absolute', top: '-80px', width: '22px', height: '66px', zIndex: 3, pointerEvents: 'none' });
    hero.appendChild(s);
    return s;
  };
  for (let i = 0; i < 4; i++) {
    const f = feather();
    const x = 10 + Math.random() * 80;
    gsap.set(f, { left: x + '%', rotation: Math.random() * 60 - 30 });
    gsap.to(f, { y: hero.offsetHeight + 120, duration: 14 + Math.random() * 9, ease: 'none', repeat: -1, delay: i * 3.2 });
    gsap.to(f, { x: 40, rotation: '+=50', duration: 3 + Math.random() * 2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
})();
