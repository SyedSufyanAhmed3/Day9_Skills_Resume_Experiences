/* ==========================================================================
   PORTFOLIO — DAY 9 SCRIPT
   Vanilla JavaScript only — no frameworks/libraries
   Handles: navbar state, mobile menu, scroll-reveal, animated progress
   bars & counters, resume download interactions with ripple effect,
   back-to-top control.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------ */
  /* 1. NAVBAR — scroll state + mobile hamburger menu                    */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const handleNavbarScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu after selecting a link
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  /* ------------------------------------------------------------------ */
  /* 2. SCROLL REVEAL — IntersectionObserver driven fade-up / zoom       */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-zoom');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Slight stagger for elements that share a parent grid/list
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('in-view'), delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el, index) => {
    // Stagger skill cards slightly for a premium cascading feel
    if (el.classList.contains('skill-card')) {
      el.dataset.delay = (index % 7) * 90;
    }
    revealObserver.observe(el);
  });


  /* ------------------------------------------------------------------ */
  /* 3. SKILLS — animated progress bars + percentage counters            */
  /* ------------------------------------------------------------------ */
  const skillCards = document.querySelectorAll('.skill-card');

  const animateCount = (el, target, duration = 1400) => {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic for a natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const bar = card.querySelector('.progress-bar');
        const countEl = card.querySelector('.count');
        const target = parseInt(card.dataset.percent, 10) || 0;

        // Fill the bar
        requestAnimationFrame(() => {
          bar.style.width = `${target}%`;
        });

        // Animate the number counting up alongside the bar
        animateCount(countEl, target);

        skillObserver.unobserve(card);
      });
    },
    { threshold: 0.35 }
  );

  skillCards.forEach((card) => skillObserver.observe(card));


  /* ------------------------------------------------------------------ */
  /* 4. RESUME SECTION — ripple effect + download confirmation toast     */
  /* ------------------------------------------------------------------ */
  const rippleButtons = document.querySelectorAll('.ripple-btn');

  rippleButtons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.classList.add('ripple');
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  const downloadBtn = document.getElementById('downloadBtn');
  const downloadToast = document.getElementById('downloadToast');
  let toastTimer = null;

  if (downloadBtn && downloadToast) {
    downloadBtn.addEventListener('click', () => {
      downloadToast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => downloadToast.classList.remove('show'), 3200);
    });
  }


  /* ------------------------------------------------------------------ */
  /* 5. BACK TO TOP BUTTON                                               */
  /* ------------------------------------------------------------------ */
  const backToTop = document.getElementById('backToTop');

  const toggleBackToTop = () => {
    if (window.scrollY > 480) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  };
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ------------------------------------------------------------------ */
  /* 6. FOOTER YEAR                                                      */
  /* ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
