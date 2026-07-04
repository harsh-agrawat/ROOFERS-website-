/* ============================================================
   APEXSHIELD ROOFING — GSAP SCROLL ANIMATIONS
   Scroll reveals, counters, parallax, timeline, material bars
   ============================================================ */

(function () {
  'use strict';

  // Wait for DOM ready
  window.addEventListener('DOMContentLoaded', function () {

    /* ─── HERO ENTRANCE ANIMATIONS ────────────────────────── */
    const heroTl = gsap.timeline({ delay: 0.2 });

    heroTl
      .to('.hero-pretitle', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      })
      .to('.hero-headline', {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out'
      }, '-=0.3')
      .to('.hero-subheadline', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')
      .to('.hero-trust-bar', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.4')
      .to('.hero-ctas', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.3');

    /* ─── GENERIC SCROLL REVEAL ─────────────────────────────── */
    gsap.utils.toArray('.gsap-fade-up').forEach(function (el, i) {
      gsap.fromTo(el,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          delay: (i % 4) * 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    gsap.utils.toArray('.gsap-fade-left').forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    gsap.utils.toArray('.gsap-fade-right').forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    gsap.utils.toArray('.gsap-scale').forEach(function (el, i) {
      gsap.fromTo(el,
        { opacity: 0, scale: 0.88 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: 'back.out(1.4)',
          delay: i * 0.07,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* ─── ANIMATED COUNTER ────────────────────────────────── */
    document.querySelectorAll('.counter').forEach(function (el) {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      let started = false;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: function () {
          if (started) return;
          started = true;

          // Handle decimal target (4 → display "4.9★")
          if (target === 4 && suffix === '.9★') {
            // Special case: animate from 0 to 4.9
            let starEl = el;
            let obj = { val: 0 };
            gsap.to(obj, {
              val: 4.9,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function () {
                starEl.textContent = obj.val.toFixed(1);
              },
              onComplete: function () {
                starEl.textContent = '4.9★';
              }
            });
            return;
          }

          let obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = Math.round(obj.val);
            },
            onComplete: function () {
              el.textContent = target;
              if (suffix) {
                const parent = el.parentElement;
                parent.innerHTML = parent.innerHTML.replace(
                  el.outerHTML + suffix,
                  '<span>' + target + '<span style="color:var(--red);font-size:0.75em;">' + suffix + '</span></span>'
                );
                // Simple approach: just show with suffix
                el.textContent = target + suffix;
              }
            }
          });
        }
      });
    });

    /* ─── TRUST BAR LOGOS STAGGER ────────────────────────── */
    gsap.utils.toArray('.trust-logo-item').forEach(function (el, i) {
      gsap.fromTo(el,
        { opacity: 0, y: 24 },
        {
          opacity: 0.7,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.trust-bar-logos',
            start: 'top 85%'
          }
        }
      );
    });

    /* ─── PROCESS TIMELINE ────────────────────────────────── */
    const timelineSteps = document.querySelectorAll('.timeline-step');
    const timelineLine = document.getElementById('timeline-line');

    if (timelineLine && timelineSteps.length) {
      ScrollTrigger.create({
        trigger: '#process',
        start: 'top 60%',
        onEnter: function () {
          // Animate the progress line
          gsap.to(timelineLine, {
            width: '80%',
            duration: 2,
            ease: 'power2.inOut'
          });

          // Activate each step sequentially
          timelineSteps.forEach(function (step, i) {
            gsap.delayedCall(i * 0.35 + 0.2, function () {
              step.classList.add('active');
            });
          });
        }
      });
    }

    /* ─── DURABILITY BARS ─────────────────────────────────── */
    document.querySelectorAll('.durability-fill').forEach(function (bar) {
      const width = bar.dataset.width || 0;
      gsap.fromTo(bar,
        { width: '0%' },
        {
          width: width + '%',
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 88%'
          }
        }
      );
    });

    /* ─── PARALLAX HERO ────────────────────────────────────── */
    const heroImg = document.querySelector('.hero-video-bg img');
    if (heroImg) {
      gsap.to(heroImg, {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    /* ─── SERVICE CARDS STAGGER ────────────────────────────── */
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length) {
      gsap.fromTo(serviceCards,
        { opacity: 0, y: 56 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#services',
            start: 'top 80%'
          }
        }
      );
    }

    /* ─── REVIEW CARDS STAGGER ─────────────────────────────── */
    const reviewCards = document.querySelectorAll('.review-card');
    if (reviewCards.length) {
      gsap.fromTo(reviewCards,
        { opacity: 0, y: 48, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#reviews',
            start: 'top 80%'
          }
        }
      );
    }

    /* ─── BENEFIT ITEMS STAGGER ────────────────────────────── */
    const benefitItems = document.querySelectorAll('.benefit-item');
    if (benefitItems.length) {
      gsap.fromTo(benefitItems,
        { opacity: 0, x: -32 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#why-us',
            start: 'top 75%'
          }
        }
      );
    }

    /* ─── MATERIAL CARDS STAGGER ───────────────────────────── */
    const materialCards = document.querySelectorAll('.material-card');
    if (materialCards.length) {
      gsap.fromTo(materialCards,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: '#materials',
            start: 'top 80%'
          }
        }
      );
    }

    /* ─── FAQ SECTION REVEAL ───────────────────────────────── */
    gsap.fromTo('.faq-item',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#faq',
          start: 'top 80%'
        }
      }
    );

    /* ─── FINAL CTA SECTION ────────────────────────────────── */
    gsap.fromTo('.final-cta-content',
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#final-cta',
          start: 'top 75%'
        }
      }
    );

    /* ─── CITY CHIPS STAGGER ───────────────────────────────── */
    gsap.fromTo('.city-chip',
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        stagger: 0.05,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '.city-chips',
          start: 'top 88%'
        }
      }
    );

    /* ─── QUIZ SECTION ENTRANCE ─────────────────────────────── */
    gsap.fromTo('#damage-quiz .text-center > *',
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#damage-quiz',
          start: 'top 80%'
        }
      }
    );

    gsap.fromTo('#quiz-container',
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#quiz-container',
          start: 'top 85%'
        }
      }
    );

    /* ─── ANIMATED GRADIENT SECTIONS (subtle) ──────────────── */
    // Subtle background animation on navy sections
    ['#trust-bar', '#before-after', '#damage-quiz', '#contact-form'].forEach(function (sel) {
      const el = document.querySelector(sel);
      if (!el) return;
      gsap.to(el, {
        backgroundPosition: '100% 50%',
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });
    });

  }); // end DOMContentLoaded

})();
