/* ============================================================
   APEXSHIELD ROOFING — FAQ ACCORDION
   Animated expandable FAQ with GSAP height transitions
   ============================================================ */

(function () {
  'use strict';

  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isOpen = btn.classList.contains('open');
      const answer = btn.nextElementSibling;
      const allAnswers = document.querySelectorAll('.faq-answer');
      const allBtns = document.querySelectorAll('.faq-question');

      // Close all others
      allBtns.forEach(function (b, i) {
        if (b !== btn) {
          b.classList.remove('open');
          b.setAttribute('aria-expanded', 'false');
          gsap.to(allAnswers[i], {
            maxHeight: 0,
            duration: 0.3,
            ease: 'power2.inOut'
          });
        }
      });

      if (isOpen) {
        // Close this one
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        gsap.to(answer, {
          maxHeight: 0,
          duration: 0.35,
          ease: 'power2.inOut'
        });
      } else {
        // Open this one
        btn.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');

        // Set max-height to scrollHeight for smooth animation
        gsap.set(answer, { maxHeight: 0 });
        gsap.to(answer, {
          maxHeight: answer.scrollHeight + 40,
          duration: 0.45,
          ease: 'power3.out'
        });
      }
    });
  });

})();
