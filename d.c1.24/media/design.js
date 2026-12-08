/* c1-turkce-buyuk-harf: движение сайта turkce-buyuk-harf. Строка бежит по волне, большая буква в огромном слове
   переворачивается в маленькую и обратно, в посте на экране телефона по очереди подсвечиваются слова. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const root = document.querySelector('.lx[data-design="c1-turkce-buyuk-harf"] .bh-stage');
  if (!root) return;
  const tp = root.querySelector('.bh-tp');
  const cap = root.querySelector('.bh-cap');
  const words = [...root.querySelectorAll('.bh-w')];
  let off = 0, last = 0, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(root);
  const tick = (t) => {
    if (visible && tp) {
      const dt = last ? Math.min(t - last, 50) : 16;
      off = (off - dt * 0.004) % 50;
      tp.setAttribute('startOffset', `${off}%`);
    }
    last = t;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  let n = 0;
  setInterval(() => {
    if (!visible) return;
    n++;
    if (cap && n % 2 === 0) cap.classList.toggle('is-lo');
    words.forEach((w, i) => w.classList.toggle('is-n', i === n % words.length));
  }, 1600);
})();
