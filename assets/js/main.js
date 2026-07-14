// QO Caixilharia — interações
document.documentElement.classList.add('js');

// Reveal on scroll
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach ? els.forEach(function (e) { e.classList.add('is-visible'); }) : null;
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
})();

// Fechar menu mobile ao clicar num link
(function () {
  var nav = document.getElementById('qoNav');
  if (!nav) return;
  nav.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var bsCollapse = bootstrap.Collapse.getInstance(nav);
      if (bsCollapse && nav.classList.contains('show')) bsCollapse.hide();
    });
  });
})();
