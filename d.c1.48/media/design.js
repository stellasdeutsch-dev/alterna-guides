/* c1-turkce-fiiller: четыре фазы разреза с сайта (слово, хвост, разрез, корень), здесь про порядок слов:
   ровная фраза “Bu lezzeti kaçırmayın” → глагол просыпается красным → ножницы режут → глагол прыгает вперёд,
   получается “Kaçırmayın bu lezzeti!”. Индикатор фаз под плашками идёт вместе с ними. Без анимации остаётся
   итог: инвертированная фраза. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const split = document.querySelector('.f48-split');
  if (!split) return;
  const verb = split.querySelector('.f48-morph--suf');
  const obj = split.querySelector('.f48-morph--root');
  const chips = [...document.querySelectorAll('.f48-phases span')];

  const flip = (move) => {
    const a = verb.getBoundingClientRect();
    const b = obj.getBoundingClientRect();
    move();
    const a2 = verb.getBoundingClientRect();
    const b2 = obj.getBoundingClientRect();
    for (const [el, from, to] of [[verb, a, a2], [obj, b, b2]]) {
      el.style.transition = 'none';
      el.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
      el.getBoundingClientRect();
      el.style.transition = '';
      el.style.transform = '';
    }
  };

  const phase = (n) => {
    split.classList.remove('p1', 'p2', 'p3', 'p4');
    split.classList.add(`p${n}`);
    chips.forEach((c, i) => {
      c.classList.toggle('on', i === n - 1);
      c.classList.toggle('done', i < n - 1);
    });
  };

  const plain = () => {
    if (split.firstElementChild === verb) flip(() => split.insertBefore(obj, verb));
    obj.textContent = 'Bu lezzeti';
    verb.textContent = 'kaçırmayın';
    phase(1);
  };
  const devrik = () => {
    flip(() => {
      split.insertBefore(verb, obj);
      verb.textContent = 'Kaçırmayın';
      obj.textContent = 'bu lezzeti!';
    });
    phase(4);
  };

  const steps = [[plain, 1600], [() => phase(2), 1300], [() => phase(3), 1100], [devrik, 4200]];
  let i = 0;
  let timer = 0;
  const run = () => {
    const [fn, wait] = steps[i];
    fn();
    i = (i + 1) % steps.length;
    timer = setTimeout(run, wait);
  };
  /* крутим, только пока шапка на экране */
  new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (e.isIntersecting) timer = setTimeout(run, 700);
  }).observe(split);
})();
