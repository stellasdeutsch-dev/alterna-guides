/* c1-turkce-istek-kipi: анимации первого экрана сайта “İstek Kipi”. Баблы появляются по шагам: вопрос,
   ошибка с зачёркнутым хвостом, потом верная форма, и так по кругу. Заголовок поднимается, как слова .hero__title .w,
   декор слегка следует за курсором (data-depth на сайте). Без движения сразу видны вопрос и верный ответ. */
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const scene = document.querySelector('.ik-scene');
  if (!scene) return;
  const [q, bad, good] = scene.querySelectorAll('.ik-bubble');
  const show = (el, on) => el && el.classList.toggle('is-show', on);
  const run = () => {
    show(q, false); show(bad, false); show(good, false);
    setTimeout(() => show(q, true), 300);
    setTimeout(() => show(bad, true), 1500);
    setTimeout(() => { show(bad, false); show(good, true); }, 3300);
  };
  run();
  setInterval(run, 8000);
  if (window.gsap) {
    gsap.from('.lx[data-design="c1-turkce-istek-kipi"] h1', { y: 40, rotation: 3, opacity: 0, duration: 0.9, ease: 'power3.out' });
    gsap.from(scene.querySelectorAll('.ik-minicard'), { y: 30, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'back.out(1.6)', delay: 0.4 });
    const deco = document.querySelector('.ik-deco');
    if (deco && matchMedia('(pointer: fine)').matches) {
      addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        gsap.to(deco, { x: x * 18, y: y * 14, duration: 0.6, ease: 'power2.out' });
      }, { passive: true });
    }
  }
})();
