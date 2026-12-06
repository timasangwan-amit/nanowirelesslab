// Theme is first applied by a tiny inline script in each page's <head> (no white flash).
// This file handles the mobile menu, the theme toggle, and the active nav link.
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.nav-menu-btn');
  const links = document.querySelector('.nav-links');

  if (btn && links) {
    const setOpen = function (open) {
      links.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () {
      setOpen(!links.classList.contains('open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // Theme toggle (fallback in case the inline <head> script did not run)
  const root = document.documentElement;
  if (!root.hasAttribute('data-theme')) {
    let saved = null;
    try { saved = localStorage.getItem('nanowireless_theme'); } catch (e) {}
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) root.setAttribute('data-theme', 'dark');
  }

  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem('nanowireless_theme', next); } catch (e) {}
      window.dispatchEvent(new Event('themechanged'));
    });
  }

  // Scroll reveal (skipped when the visitor prefers reduced motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      '.approach-head, .area-head, .area-grid, .area-foot, .vision-line .wrap, .news-row, .team-grid, ' +
      '.pi-full, .student-card, .position, .contact-grid, .resource, .apps'
    );
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (el) {
      // Items inside a closed <details> are revealed straight away when it opens
      if (el.closest('details:not([open])')) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Mark active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === path || href.endsWith('/' + path)) {
      a.classList.add('active');
    }
  });
});
