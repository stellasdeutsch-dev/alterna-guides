/* d.c1.23: снег сайта kw-04-comic-serial, только в первом экране и только без “уменьшить движение”;
   на светлой странице снежинки видны лишь на фото с пальмами, поэтому холст живёт внутри сцены. */
(function () {
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var cv = document.querySelector('.lx[data-design="c1-kw-04-comic-serial"] .kw-snow');
  if (!cv || !cv.getContext) return;
  var sx = cv.getContext('2d'), flakes = [], W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), on = true;
  function rs() {
    var r = cv.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = W * dpr; cv.height = H * dpr; sx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(W * H / 16000); flakes = [];
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.8, v: .25 + Math.random() * .7, d: Math.random() * 6 });
  }
  rs(); window.addEventListener('resize', rs);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; }).observe(cv);
  (function fall(t) {
    if (on) {
      sx.clearRect(0, 0, W, H); sx.fillStyle = 'rgba(255,255,255,.8)'; sx.beginPath();
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i]; f.y += f.v; f.x += Math.sin(t / 1600 + f.d) * .25;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        sx.moveTo(f.x, f.y); sx.arc(f.x, f.y, f.r, 0, 6.283);
      }
      sx.fill();
    }
    requestAnimationFrame(fall);
  })(0);
})();
