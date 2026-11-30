'use strict';

/**
 * AI Engineer Portfolio — Client Interactivity
 * Modular vanilla JavaScript for navigation, scrollspy, project filtering,
 * reduced-motion-safe scroll reveals, email copy, back-to-top, and footer year.
 */

(function () {
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * 1. Responsive Navbar & Accessible Mobile Menu
   * Dynamically measures whether inline navigation fits without overflow
   * and toggles `.is-wide` on `.site-header`.
   */
  function initResponsiveNav() {
    const header = document.querySelector('.site-header');
    const inner = document.querySelector('.header-inner');
    const toggleBtn = document.querySelector('.menu-toggle');
    const menu = document.getElementById('primary-menu');
    const navLinks = menu ? Array.from(menu.querySelectorAll('a')) : [];

    if (!header || !inner || !toggleBtn || !menu) return;

    let lastWidth = header.getBoundingClientRect().width;
    let wasWide = false;

    function setMenuOpen(open, returnFocus = false) {
      menu.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      if (!open && returnFocus) {
        toggleBtn.focus();
      }
    }

    function updateNavLayout() {
      header.classList.add('is-measuring');
      header.classList.add('is-wide');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      header.classList.toggle('is-wide', fitsInline);

      if (fitsInline) {
        setMenuOpen(false);
      }

      wasWide = fitsInline;
      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (!header.classList.contains('is-wide')) {
          setMenuOpen(false);
        }
      });
    });

    // Close menu on Escape key and restore focus to trigger
    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        toggleBtn.getAttribute('aria-expanded') === 'true'
      ) {
        setMenuOpen(false, true);
      }
    });

    // Close menu when clicking outside the navigation area
    document.addEventListener('click', (event) => {
      if (
        toggleBtn.getAttribute('aria-expanded') === 'true' &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    updateNavLayout();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavLayout);
    }

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const currentWidth = entry.contentRect.width;
        if (wasWide || currentWidth > lastWidth) {
          updateNavLayout();
        }
        lastWidth = currentWidth;
      });
      observer.observe(header);
      observer.observe(menu);
    } else {
      window.addEventListener('resize', updateNavLayout);
    }
  }

  /**
   * 2. Scrollspy for Active Section Indication
   * Highlights the currently visible section link using aria-current="location".
   */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const sectionMap = new Map();
    links.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      if (section) {
        sectionMap.set(section, link);
      }
    });

    function setActiveLink(activeLink) {
      links.forEach((link) => {
        if (link === activeLink) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const targetLink = sectionMap.get(visible[0].target);
          if (targetLink) setActiveLink(targetLink);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionMap.forEach((_, section) => observer.observe(section));
  }

  /**
   * 3. Project Category Filtering
   */
  function initProjectFilters() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const statusLive = document.getElementById('filter-status');

    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let visibleCount = 0;
        projectCards.forEach((card) => {
          const matches = filter === 'all' || card.dataset.category === filter;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        if (statusLive) {
          statusLive.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? '' : 's'}.`;
        }
      });
    });
  }

  /**
   * 4. Subtle Scroll Reveal Animations
   * Opts in only when reduced motion is not preferred and IntersectionObserver exists.
   */
  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /**
   * 5. Copy Email Address with Accessible Feedback
   */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const feedback = document.getElementById('copy-feedback');
    if (!copyBtn || !feedback) return;

    let clearTimer = null;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      if (!email) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        feedback.textContent = `Copied ${email} to your clipboard.`;
      } catch {
        feedback.textContent = `Copy unavailable — please email ${email} directly.`;
      }

      if (clearTimer) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => {
        feedback.textContent = '';
      }, 4500);
    });
  }

  /**
   * 6. Floating Back-to-Top Button
   */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    function toggleVisibility() {
      btn.hidden = window.scrollY < 420;
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });
  }

  /**
   * 7. Dynamic Copyright Year
   */
  function initDynamicYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initResponsiveNav();
    initScrollSpy();
    initProjectFilters();
    initScrollReveal();
    initCopyEmail();
    initBackToTop();
    initDynamicYear();
  });
})();
