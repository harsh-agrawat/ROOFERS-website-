/* ============================================================
   APEXSHIELD ROOFING — UI INTERACTIONS
   Header scroll, sticky CTAs, exit intent, scroll progress,
   mobile nav, storm banner, chat bubble
   ============================================================ */

(function () {
  'use strict';

  /* ─── SCROLL PROGRESS BAR ───────────────────────────────── */
  const progressBar = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }

  /* ─── STICKY HEADER ─────────────────────────────────────── */
  const header = document.getElementById('site-header');
  const stormBanner = document.getElementById('storm-banner');
  let bannerHeight = stormBanner ? stormBanner.offsetHeight : 0;

  function updateHeader() {
    const threshold = 80;
    if (!header) return;
    if (window.scrollY > threshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ─── STICKY SIDEBAR ─────────────────────────────────────── */
  const stickySidebar = document.getElementById('sticky-sidebar');
  function updateSidebar() {
    if (!stickySidebar) return;
    if (window.scrollY > window.innerHeight * 0.3) {
      stickySidebar.classList.add('visible');
    } else {
      stickySidebar.classList.remove('visible');
    }
  }

  /* ─── COMBINED SCROLL HANDLER ────────────────────────────── */
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateScrollProgress();
        updateHeader();
        updateSidebar();
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial call

  /* ─── STORM BANNER DISMISS ───────────────────────────────── */
  const bannerCloseBtn = document.getElementById('banner-close-btn');
  if (bannerCloseBtn && stormBanner) {
    bannerCloseBtn.addEventListener('click', function () {
      stormBanner.style.maxHeight = stormBanner.offsetHeight + 'px';
      requestAnimationFrame(function () {
        stormBanner.style.transition = 'max-height 0.4s ease, opacity 0.4s ease';
        stormBanner.style.maxHeight = '0';
        stormBanner.style.opacity = '0';
        stormBanner.style.overflow = 'hidden';
      });
    });
  }

  /* ─── MOBILE HAMBURGER MENU ──────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ─── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = header ? header.offsetHeight : 80;
        const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  /* ─── EXIT INTENT POPUP ──────────────────────────────────── */
  const exitPopup = document.getElementById('exit-popup');
  const exitPopupClose = document.getElementById('exit-popup-close');
  let exitPopupShown = false;
  let exitPopupTimer;

  function showExitPopup() {
    if (exitPopupShown || !exitPopup) return;
    exitPopupShown = true;
    exitPopup.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function hideExitPopup() {
    if (!exitPopup) return;
    exitPopup.classList.remove('show');
    document.body.style.overflow = '';
  }

  // Desktop: exit intent on mouse leave
  if (window.innerWidth > 768) {
    document.addEventListener('mouseleave', function (e) {
      if (e.clientY <= 0) {
        // Delay to avoid triggering instantly
        setTimeout(showExitPopup, 200);
      }
    });
  } else {
    // Mobile: show after 45 seconds
    exitPopupTimer = setTimeout(showExitPopup, 45000);
  }

  if (exitPopupClose) {
    exitPopupClose.addEventListener('click', hideExitPopup);
  }
  if (exitPopup) {
    exitPopup.addEventListener('click', function (e) {
      if (e.target === exitPopup) hideExitPopup();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hideExitPopup();
  });

  /* ─── MAGNETIC BUTTON EFFECT ─────────────────────────────── */
  document.querySelectorAll('.magnetic').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.15,
        duration: 0.4,
        ease: 'power3.out'
      });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)'
      });
    });
  });

  /* ─── BUTTON RIPPLE EFFECT ───────────────────────────────── */
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.25);
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        pointer-events: none;
        transform: scale(0);
        transition: transform 0.5s ease, opacity 0.5s ease;
        opacity: 1;
      `;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      requestAnimationFrame(function () {
        ripple.style.transform = 'scale(1)';
        ripple.style.opacity = '0';
      });
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

  /* ─── LIVE CHAT BUBBLE ────────────────────────────────────── */
  const chatBubble = document.getElementById('live-chat-bubble');
  if (chatBubble) {
    chatBubble.addEventListener('click', function () {
      // Placeholder: open chat or redirect to contact
      document.querySelector('#contact-form').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ─── GLOBAL EXIT FORM SUBMISSION ────────────────────────── */
  window.submitExitForm = function () {
    const name = document.getElementById('popup-name').value.trim();
    const phone = document.getElementById('popup-phone').value.trim();
    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }
    hideExitPopup();
    // Scroll to form
    setTimeout(function () {
      document.querySelector('#contact-form').scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

})();
