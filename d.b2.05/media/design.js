/* d.b2.05: как на сайте kasa-turkce, стикеры вокруг кляксы выпрыгивают по очереди и слегка покачиваются,
   экран “BAKİYE” досчитывает до нуля. Только без “уменьшить движение”. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !window.gsap) return;
  const root = document.querySelector('.lx[data-design="b2-kasa-turkce"] .ks-stage');
  if (!root) return;
  const stk = root.querySelectorAll('.ks-stk, .ks-ic, .ks-lcd');
  gsap.from(stk, { y: 30, scale: .6, opacity: 0, duration: .6, ease: 'back.out(2)', stagger: .1, delay: .3 });
  gsap.to(root.querySelectorAll('.ks-stk'), { y: -5, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .4, delay: 1.2 });
  const lcd = root.querySelector('.ks-lcd');
  if (lcd) {
    const small = lcd.querySelector('small').outerHTML;
    const o = { v: 1240 };
    gsap.to(o, { v: 0, duration: 1.6, ease: 'power2.inOut', delay: .8, onUpdate: () => { lcd.innerHTML = small + o.v.toFixed(2).replace('.', ',') + ' ₺'; } });
  }
})();
