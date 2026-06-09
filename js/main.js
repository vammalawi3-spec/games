/* ══════════════════════════════════════════════
   EduCore Study — Custom JavaScript
   Smart Study App for Malawi Students
   Author: Timothy Chrispine Kangola
   ══════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Floating Study Objects Background ── */
  function initFloatingObjects() {
    const container = document.getElementById('stars');
    if (!container) return;

    // Education emoji set — books, pens, maths equipment
    const EMOJIS = [
      '📚', '📖', '📝', '✏️', '📐', '📏', '🖊️', '📓',
      '📒', '📔', '📕', '📗', '🔢', '➕', '➗', '✖️',
      '🖋️', '📌', '📎', '✂️', '🔭', '🔬', '💡', '🧮',
      '📊', '📉', '📈', '🗒️', '📋', '🖍️'
    ];

    const OBJECT_COUNT = 55;

    for (let i = 0; i < OBJECT_COUNT; i++) {
      const el = document.createElement('div');
      el.className = 'float-obj';

      const emoji    = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      // tiny: 10–20px font size
      const size     = (10 + Math.random() * 10).toFixed(1);
      const left     = (Math.random() * 100).toFixed(2);
      const top      = (Math.random() * 120).toFixed(2); // allow below fold for parallax feel
      const duration = (18 + Math.random() * 22).toFixed(1); // slow drift 18–40s
      const delay    = -(Math.random() * 30).toFixed(1);     // negative = already mid-animation
      const rotate   = (Math.random() * 360).toFixed(0);
      const opacity  = (0.08 + Math.random() * 0.13).toFixed(2); // very subtle: 8–21%

      el.textContent = emoji;
      el.style.cssText = [
        `left:${left}%`,
        `top:${top}%`,
        `font-size:${size}px`,
        `opacity:${opacity}`,
        `--dur:${duration}s`,
        `--del:${delay}s`,
        `--rot:${rotate}deg`
      ].join(';');

      container.appendChild(el);
    }

    // Keep a small number of classic stars too for depth
    const STAR_COUNT = 60;
    for (let i = 0; i < STAR_COUNT; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size     = (Math.random() * 1.8 + 0.4).toFixed(2);
      const duration = (2.5 + Math.random() * 3).toFixed(2);
      const delay    = (Math.random() * 4).toFixed(2);
      star.style.cssText = [
        `left:${(Math.random() * 100).toFixed(2)}%`,
        `top:${(Math.random() * 100).toFixed(2)}%`,
        `width:${size}px`,
        `height:${size}px`,
        `--d:${duration}s`,
        `--dl:${delay}s`
      ].join(';');
      container.appendChild(star);
    }
  }

  /* ── Scroll Reveal ── */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, index) {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = (index % 4) * 0.08 + 's';
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* ── Smooth Scroll for Nav Links ── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── Navbar: Close collapse on mobile link click ── */
  function initNavbarCollapse() {
    const navMenu = document.getElementById('navMenu');
    const toggler = document.querySelector('.navbar-toggler');
    if (!navMenu || !toggler) return;

    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 992 && navMenu.classList.contains('show')) {
          toggler.click();
        }
      });
    });
  }

  /* ── Navbar: scrolled state ── */
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded', function () {
    initFloatingObjects();
    initScrollReveal();
    initSmoothScroll();
    initNavbarCollapse();
    initNavbarScroll();
  });

})();
