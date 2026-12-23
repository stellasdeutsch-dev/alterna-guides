/* a2-turkce-sifat-fiil: вывеска первого экрана сайта turkce-sifat-fiil. Вывеска въезжает снизу, потом каждые 3,2 с
   плашки переворачиваются и собирают новую фразу дня (upuzun, gibi, kadar, saatlerce). Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const sign = document.querySelector('.sf-sign');
  if (!sign) return;
  const pills = sign.querySelector('.sf-sign-pills');
  const cap = sign.querySelector('.sf-sign-ru');
  const SIGN = [
    [['Kaan', 'pink'], ['nasıl', 'box'], ['biri?', 'green'], 'Kaan nasıl bir insan?'],
    [['saçları', 'pink'], ['up', 'box'], ['uzun', 'green'], 'Saçları upuzun.'],
    [['benim', 'pink'], ['gibi', 'box'], ['Göztepeli', 'green'], 'O benim gibi Göztepeli.'],
    [['Serkan Bey', 'pink'], ['kadar', 'box'], ['değil', 'green'], 'Serkan Bey kadar konuşkan değil.'],
    [['saat', 'pink'], ['ler', 'box'], ['ce', 'green'], 'Saatlerce ayaktayım.'],
  ];
  let i = 0, t = null;
  const set = () => {
    const d = SIGN[i];
    pills.innerHTML = d.slice(0, 3).map((p) => `<span class="sf-pl sf-${p[1]}">${p[0]}</span>`).join('');
    cap.textContent = d[3];
    if (window.gsap) {
      gsap.from(pills.children, { rotationX: -90, y: 10, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.09 });
      gsap.from(cap, { y: 8, duration: 0.5, ease: 'power2.out' });
    }
  };
  if (window.gsap) gsap.from(sign, { y: 40, rotation: -2, duration: 1.1, ease: 'power3.out' });
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !t) t = setInterval(() => { i = (i + 1) % SIGN.length; set(); }, 3200);
    if (!e.isIntersecting) { clearInterval(t); t = null; }
  }), { threshold: 0.2 }).observe(sign);
})();
