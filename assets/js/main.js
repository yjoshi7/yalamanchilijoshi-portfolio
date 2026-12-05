/* ==========================================================
   Yalamanchili Joshi — Finance Portfolio
   Shared JavaScript
   ========================================================== */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initMobileNav();
    initCurrentYear();
    initRevealOnScroll();
    initSmoothScroll();
    initActiveNav();
  }

  /* MOBILE NAV */
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('mainNav');
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
    function openNav() {
      nav.classList.add('is-open');
      toggle.classList.add('is-active');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
    }

    toggle.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) closeNav();
      else openNav();
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (nav.classList.contains('is-open')) closeNav();
      });
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 900 && nav.classList.contains('is-open')) {
          closeNav();
        }
      }, 200);
    });
  }

  /* CURRENT YEAR */
  function initCurrentYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll('.current-year').forEach(function (el) {
      el.textContent = String(year);
    });
  }

  /* REVEAL ON SCROLL */
  function initRevealOnScroll() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selectors = [
      '.model-card',
      '.compact-project-card',
      '.timeline-item',
      '.stat-card',
      '.strength-card',
      '.skill-group',
      '.learning-card',
      '.fact-card',
      '.cert-card',
      '.edu-card',
      '.interest-group',
      '.info-card',
      '.form-card',
      '.tech-chip'
    ].join(', ');

    const items = document.querySelectorAll(selectors);
    if (!items.length) return;

    document.body.classList.add('js-reveal');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.06
    });

    items.forEach(function (el) {
      el.classList.add('reveal-item');
      observer.observe(el);
    });
  }

  /* SMOOTH ANCHOR SCROLL */
  function initSmoothScroll() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerOffset = 80;

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        const href = link.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: top,
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
        if (history.replaceState) history.replaceState(null, '', href);
      });
    });
  }

  /* ACTIVE NAV FALLBACK */
  function initActiveNav() {
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-main > a').forEach(function (a) {
      const href = a.getAttribute('href') || '';
      if (href.startsWith('http')) return;
      const normalized = (href.split('/').pop() || 'index.html').toLowerCase();
      if (normalized === path && !a.classList.contains('active')) {
        a.classList.add('active');
      }
    });
  }
})();