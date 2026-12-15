// Lost the Plot: small enhancements. If this script fails, the site still works.
(function () {
  // ── Nav: tap/click/keyboard to open menus (hover still works on desktop) ──
  var items = document.querySelectorAll('.nav-item');
  function closeAll(except) {
    items.forEach(function (it) {
      if (it !== except) { it.classList.remove('open'); var l = it.querySelector('.nav-label'); if (l) l.setAttribute('aria-expanded', 'false'); }
    });
  }
  items.forEach(function (it) {
    var label = it.querySelector('.nav-label');
    if (!label) return;
    label.setAttribute('tabindex', '0');
    label.setAttribute('role', 'button');
    label.setAttribute('aria-expanded', 'false');
    function toggle() {
      var open = !it.classList.contains('open');
      closeAll(it);
      it.classList.toggle('open', open);
      label.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    label.addEventListener('click', toggle);
    label.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      if (e.key === 'Escape') { closeAll(null); }
    });
    it.addEventListener('mouseleave', function () { if (window.matchMedia('(hover: hover)').matches) { it.classList.remove('open'); label.setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-item')) closeAll(null); });

  // ── Fade-up on scroll ──
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('js');

  var sel = '.speaker-entry, .event-entry, .goal-item, .article-entry, .upcoming, .step, .activity, .talk-card, .person, .profile, .copy > p, .intro, .ethos, .form-wrap';
  var els = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function (el) {
    el.classList.add('reveal');
    if (el.classList.contains('step') || el.classList.contains('activity')) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = (idx * 0.12) + 's';
    }
    io.observe(el);
  });
})();
