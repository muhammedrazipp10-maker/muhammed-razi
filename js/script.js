/* Muhammed Razi – Portfolio interactions */
(function () {
  'use strict';
  var doc = document;
  var nav = doc.getElementById('siteNav');
  var toTop = doc.getElementById('toTop');
  var word = doc.getElementById('heroWord');

  var year = doc.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Navbar state, back-to-top, subtle hero parallax */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 30);
    if (toTop) toTop.classList.toggle('show', y > 500);
    if (word && !reduce && y < 900) word.style.transform = 'translateY(' + (y * 0.12) + 'px)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Close mobile menu after choosing a link */
  var menu = doc.getElementById('navMenu');
  doc.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(function (l) {
    l.addEventListener('click', function () {
      if (menu && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* Active link on scroll */
  var links = doc.querySelectorAll('#navMenu .nav-link');
  var sections = [];
  links.forEach(function (l) {
    var id = (l.getAttribute('href') || '').replace('#', '');
    var el = id && doc.getElementById(id);
    if (el) sections.push({ link: l, el: el });
  });
  function absTop(el) { return el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset); }
  function setActive() {
    var pos = (window.scrollY || window.pageYOffset) + 160;
    var current = sections[0];
    sections.forEach(function (s) { if (absTop(s.el) <= pos) current = s; });
    links.forEach(function (l) { l.classList.remove('active'); });
    if (current) current.link.classList.add('active');
  }
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();

  /* Reveal on scroll */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var idx = Array.prototype.indexOf.call(el.parentNode.parentNode.children, el.parentNode);
        el.style.transitionDelay = Math.min(Math.max(idx, 0), 5) * 90 + 'ms';
        el.classList.add('show');
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('show'); });
  }

  /* Animated counters */
  var counters = doc.querySelectorAll('[data-count]');
  function run(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0, start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
  }
})();
