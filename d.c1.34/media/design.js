/* c1-turkce-banka: покачивание банковской карты с сайта turkce-banka. Сама плавает по синусу, за указателем наклоняется
   в его сторону. Работает только без prefers-reduced-motion и пока первый экран виден. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const card = document.querySelector('.bk-card');
  const stage = document.querySelector('.bk-stage');
  if (!card || !stage) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, auto = true, on = true, raf = 0;
  const t0 = performance.now();
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    auto = false; tx = x * 30; ty = -y * 26;
  });
  stage.addEventListener('pointerleave', () => { auto = true; });
  const loop = (now) => {
    if (auto) { const k = (now - t0) / 1000; tx = Math.sin(k * 0.8) * 14; ty = Math.cos(k * 0.6) * 8; }
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    card.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg) rotateZ(${-6 + cx * 0.1}deg)`;
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  raf = requestAnimationFrame(loop);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(loop);
    })).observe(stage);
  }
})();
