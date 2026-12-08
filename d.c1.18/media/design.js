/* c1-kw-07-beach: реплики появляются по одной, как сообщения в телефоне на сайте (.phone.is-in .msg). Только без “уменьшить движение”. */
(function () {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('bc-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.st-b').forEach(function (el) { io.observe(el); });
})();
