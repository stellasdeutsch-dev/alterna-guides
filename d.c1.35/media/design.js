/* c1-turkce-reklam: анимации первого экрана сайта turkce-reklam. Заголовок въезжает по словам, как буквы REKLAM (letterIn),
   турецкое название проявляется эффектом scramble, ленту и стикеры двигает CSS. Только без prefers-reduced-motion. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  /* как на сайте: сцена не крутится, когда её не видно */
  const scene = document.querySelector('.lx-scene');
  if (scene && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => scene.classList.toggle('rk-off', !e.isIntersecting))).observe(scene);
  }
  const h1 = document.querySelector('.lx-hero h1');
  if (h1 && !h1.querySelector('.rk-l')) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'rk-l';
      s.style.animationDelay = `${i * 0.08}s`;
      s.textContent = w;
      h1.append(s, i < words.length - 1 ? ' ' : '');
    });
  }
  const tr = document.querySelector('.lx-hero__tr');
  if (tr) {
    const GL = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ%!';
    const txt = tr.textContent;
    let f = 0; const total = 22;
    const step = () => {
      tr.textContent = [...txt].map((c, i) => (c === ' ' || f > total * i / txt.length + 6) ? c : GL[Math.floor(Math.random() * GL.length)]).join('');
      if (++f <= total + 8) requestAnimationFrame(step); else tr.textContent = txt;
    };
    setTimeout(step, 400);
  }
})();
