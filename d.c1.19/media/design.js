/* c1-turkce-nezaket: конфетти, вход сцены и плавающие пузыри, как на первом экране сайта turkce-nezaket */
(function () {
  var conf = document.querySelector('.nz-conf');
  var still = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (conf) {
    var n = +conf.dataset.n || 12, h = '';
    for (var i = 0; i < n; i++) {
      var big = i % 4 === 0;
      var top = big || still ? 'top:' + (Math.random() * 80).toFixed(1) + '%;' : '';
      h += '<i class="' + (big ? 'nz-b' : '') + '" style="left:' + (Math.random() * 100).toFixed(1) + '%;' + top +
        'animation-duration:' + (big ? 4 + Math.random() * 4 : 7 + Math.random() * 7).toFixed(1) + 's;animation-delay:-' + (Math.random() * 10).toFixed(1) +
        's;opacity:' + (0.5 + Math.random() * 0.5).toFixed(2) + '"></i>';
    }
    conf.innerHTML = h;
  }
  if (still || !window.gsap) return;
  var g = window.gsap;
  g.fromTo('.nz-tbox', { y: 30, scale: 0.9 }, { y: 0, scale: 1, duration: 0.9, ease: 'back.out(2)', delay: 0.25 });
  g.fromTo('.nz-tea', { y: 80, rotation: -8 }, { y: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(1,.55)', delay: 0.3 });
  g.fromTo('.nz-bub', { y: 30, scale: 0.6 }, { y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(2.5)', delay: 0.6 });
  document.querySelectorAll('.nz-fl').forEach(function (el, i) {
    g.to(el, { y: i % 2 ? 10 : -10, rotation: i % 2 ? 2 : -2, duration: 2.4 + i * 0.35, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.4 });
  });
  document.querySelectorAll('.nz-curt').forEach(function (c) {
    g.fromTo(c, { scaleY: 1.04 }, { scaleY: 1, duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 0%' });
  });
})();
