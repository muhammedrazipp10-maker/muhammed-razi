/* Muhammed Razi – Portfolio interactions */
(function () {
  'use strict';

  var doc = document;
  var nav = doc.getElementById('siteNav');
  var toTop = doc.getElementById('toTop');

  /* ---------- Footer year ---------- */
  var year = doc.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Navbar shadow + back-to-top ---------- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 30);
    if (toTop) toTop.classList.toggle('show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Close mobile menu after clicking a link ---------- */
  var menu = doc.getElementById('navMenu');
  doc.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(function (link) {
    link.addEventListener('click', function () {
      if (menu && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  var links = doc.querySelectorAll('#navMenu .nav-link');
  var sections = [];
  links.forEach(function (l) {
    var id = (l.getAttribute('href') || '').replace('#', '');
    var el = id && doc.getElementById(id);
    if (el) sections.push({ link: l, el: el });
  });

  function setActive() {
    var pos = (window.scrollY || window.pageYOffset) + 140;
    var current = sections[0];
    sections.forEach(function (s) { if (s.el.offsetTop <= pos) current = s; });
    links.forEach(function (l) { l.classList.remove('active'); });
    if (current) current.link.classList.add('active');
  }
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
  setActive();

  /* ---------- Reveal on scroll ---------- */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = Array.prototype.indexOf.call(el.parentNode.children, el);
          el.style.transitionDelay = Math.min(siblings, 6) * 70 + 'ms';
          el.classList.add('show');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('show'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = doc.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var start = null;
    var duration = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
  }

  /* ---------- Hero word rotator ---------- */
  var rot = doc.getElementById('rotator');
  if (rot) {
    var words = ['SEO', 'social media marketing', 'Google Ads', 'content creation', 'lead generation'];
    var i = 0;
    setInterval(function () {
      rot.classList.add('swap');
      setTimeout(function () {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        rot.classList.remove('swap');
      }, 350);
    }, 2600);
  }

  /* ---------- Contact form -> opens email app ---------- */
  var form = doc.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = doc.getElementById('cName');
      var email = doc.getElementById('cEmail');
      var msg = doc.getElementById('cMsg');
      var ok = true;
      [name, email, msg].forEach(function (f) {
        var valid = f.value.trim() !== '' && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      var subject = encodeURIComponent('Portfolio enquiry from ' + name.value.trim());
      var body = encodeURIComponent(msg.value.trim() + '\n\n' + name.value.trim() + '\n' + email.value.trim());
      window.location.href = 'mailto:razi.pp@icloud.com?subject=' + subject + '&body=' + body;
    });
  }
})();
