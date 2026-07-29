/* =========================================================
   Portfolio interactions — vanilla, no dependencies.
   No scroll listeners anywhere: everything uses
   IntersectionObserver so scrolling stays cheap.
   ========================================================= */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     1. Mobile nav
     ------------------------------------------------------- */

  var toggle = document.getElementById('nav-toggle');
  var navList = document.getElementById('nav-list');

  function setMenu(open) {
    if (!toggle || !navList) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navList.classList.toggle('is-open', open);
    // Lock the page behind the drawer so background content doesn't scroll under it
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function isMenuOpen() {
    return toggle && toggle.getAttribute('aria-expanded') === 'true';
  }

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      setMenu(!isMenuOpen());
    });

    // Close after tapping any nav link
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMenuOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    // If the viewport grows past the mobile breakpoint while open,
    // reset so the desktop nav isn't left in a locked state.
    window.matchMedia('(min-width: 769px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* -------------------------------------------------------
     2. Sticky nav background
     Watches a 1px sentinel at the top of the document rather
     than listening to scroll events.
     ------------------------------------------------------- */

  var nav = document.getElementById('nav');
  var sentinel = document.getElementById('nav-sentinel');

  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('is-stuck', !entries[0].isIntersecting);
    }, { rootMargin: '-50px 0px 0px 0px' }).observe(sentinel);
  }

  /* -------------------------------------------------------
     3. Reveal on scroll — fires once per element, then unobserves
     ------------------------------------------------------- */

  var revealables = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    // No animation: show everything immediately.
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // one-shot: no ongoing cost
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    Array.prototype.forEach.call(revealables, function (el) {
      revealObserver.observe(el);
    });
  }

  /* -------------------------------------------------------
     4. Scrollspy — highlight the nav link for the section in view
     ------------------------------------------------------- */

  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  var linkFor = {};
  var sections = [];

  Array.prototype.forEach.call(links, function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = document.getElementById(id);
    if (!section) return;
    linkFor[id] = link;
    sections.push(section);
  });

  if (sections.length && 'IntersectionObserver' in window) {
    var visible = {};

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });

      // Pick the topmost section currently in the band.
      var activeId = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) {
          activeId = sections[i].id;
          break;
        }
      }

      Array.prototype.forEach.call(links, function (link) {
        link.classList.remove('is-active');
      });

      if (activeId && linkFor[activeId]) {
        linkFor[activeId].classList.add('is-active');
      }
    }, {
      // Band across the middle of the viewport: a section counts as "current"
      // once its content reaches the reading area.
      rootMargin: '-30% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }
})();
