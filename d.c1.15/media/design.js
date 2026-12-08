/* c1-turkish-sov: анимации первого экрана сайта (GSAP): вход заголовка, рукописная строка с упругим масштабом,
   летающие объекты и буквы, параллакс от курсора, фишки переставляются из русского порядка в турецкий. */
(function () {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var G = window.gsap;
  if (!G) return;
  var touch = matchMedia('(hover: none)').matches;
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  G.from('.lx-hero h1', { yPercent: 40, rotation: -3, duration: 1, ease: 'back.out(1.8)', delay: .1 });
  G.from('.lx-hero .lx-hero__tr', { scale: .4, rotation: -14, duration: 1.1, ease: 'elastic.out(1,.45)', delay: .45 });
  $$('.lx-scene .sv-fl').forEach(function (o, i) {
    G.to(o, { y: '+=' + (14 + i % 3 * 6), rotation: (i % 2 ? 8 : -8), duration: 2.6 + (i % 3) * .6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  $$('.lx-scene .sv-lt').forEach(function (l, i) {
    G.to(l, { y: '+=' + (9 + i * 3), x: '+=' + (i % 2 ? 7 : -7), rotation: i % 2 ? 14 : -14, duration: 1.9 + i * .35, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  G.from('.lx-scene .sv-lt', { scale: .3, rotation: -90, duration: 1, ease: 'back.out(2.4)', stagger: .12, delay: .6 });
  if (!touch) {
    var objs = $$('.lx-scene .sv-obj').map(function (o) { return { qx: G.quickTo(o, 'x', { duration: 1, ease: 'power3' }), d: parseFloat(o.dataset.depth || .6) }; });
    window.addEventListener('pointermove', function (e) { var nx = e.clientX / window.innerWidth - .5; objs.forEach(function (q) { q.qx(nx * -46 * q.d); }); }, { passive: true });
  }
  /* виджет: русская привычка “тезис сначала” → турецкий порядок “контекст, уступка, тезис” */
  var box = document.querySelector('.lx-scene .sv-chips');
  var lang = document.querySelector('.lx-scene .sv-lang');
  var cap = document.querySelector('.lx-scene .sv-cap');
  if (!box) return;
  var chip = function (r) { return box.querySelector('[data-r="' + r + '"]'); };
  var tr = true;
  function flip() {
    var kids = Array.prototype.slice.call(box.children);
    var first = kids.map(function (k) { return k.getBoundingClientRect(); });
    tr = !tr;
    (tr ? ['b', 'o', 't'] : ['t', 'b', 'o']).forEach(function (r) { box.appendChild(chip(r)); });
    kids.forEach(function (k, i) { var r = k.getBoundingClientRect(); G.from(k, { x: first[i].left - r.left, y: first[i].top - r.top, duration: .8, ease: 'back.out(1.6)' }); });
    if (lang) lang.textContent = tr ? 'TR' : 'RU';
    if (cap) cap.innerHTML = tr ? 'Türkçe: <b>B · Ö · T</b>' : 'Rusça: <b>T · B · Ö</b>';
  }
  setInterval(flip, 3200);
})();
