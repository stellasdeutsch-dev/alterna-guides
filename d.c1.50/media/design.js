/* c1-turkce-edatlar: “бесконечная сборка” из шапки сайта. Плашки падают сверху и складываются в статью:
   тезис, связка ki, безличный метод, двойное отрицание, готовая структура. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const row = document.querySelector('.ed-hl-row');
  const cap = document.querySelector('.ed-hl-cap');
  if (!row || !cap) return;
  const stages = [
    { c: 'giriş: tez', p: [['bu çalışmada', 'root'], ['+', 'op'], ['ileri sürülmektedir', 'aff', 1]] },
    { c: 'alanyazın: ki ile bağla', p: [['belirtmek gerekir', 'root'], ['+', 'op'], ['ki', 'aff', 1]] },
    { c: 'yöntem: kişisiz', p: [['derle', 'root'], ['+', 'op'], ['n', 'aff', 1], ['+', 'op'], ['miştir', 'aff', 1]] },
    { c: 'yöntem', p: [['derlenmiştir', 'res', 1]] },
    { c: 'sonuç: iki olumsuz', p: [['önemsiz', 'root'], ['+', 'op'], ['değil', 'aff', 1], ['+', 'op'], ['dir', 'aff', 1]] },
    { c: 'makale hazır', p: [['tez', 'res', 1], ['alanyazın', 'res', 1], ['yöntem', 'res', 1], ['sonuç', 'res', 1]] },
  ];
  let i = 0;
  let timer = null;
  const draw = () => {
    const st = stages[i];
    row.textContent = '';
    st.p.forEach(([t, kind, fresh], j) => {
      const el = document.createElement('span');
      el.className = `ed-hl ed-hl--${kind} ${fresh ? 'is-enter' : 'is-settle'}`;
      el.lang = 'tr';
      el.textContent = t;
      el.style.animationDelay = `${j * 0.06}s`;
      row.appendChild(el);
    });
    cap.style.animation = 'none';
    void cap.offsetWidth;
    cap.textContent = st.c;
    cap.style.animation = '';
    i = (i + 1) % stages.length;
  };
  const play = () => { if (timer) return; draw(); timer = setInterval(draw, 2300); };
  const stop = () => { clearInterval(timer); timer = null; };
  new IntersectionObserver((es) => { es[es.length - 1].isIntersecting ? play() : stop(); }, { threshold: 0.2 }).observe(row);
})();
