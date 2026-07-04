/* ============================================================
   APEXSHIELD ROOFING — MULTI-STEP LEAD CAPTURE FORM
   3-step form with validation, progress, and success state
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('inspection-form');
  const successState = document.getElementById('form-success-state');
  let currentStep = 1;

  const stepDescriptions = ['Your contact info', 'Your property', 'Roof condition'];

  /* ─── MOVE TO NEXT STEP ─────────────────────────────────── */
  window.nextFormStep = function (step) {
    if (!validateStep(step)) return;

    const current = document.getElementById('form-step-' + step);
    const next = document.getElementById('form-step-' + (step + 1));
    if (!current || !next) return;

    gsap.to(current, {
      opacity: 0,
      x: -32,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: function () {
        current.classList.remove('active');
        current.style.opacity = '';
        current.style.transform = '';
        next.classList.add('active');

        gsap.fromTo(next,
          { opacity: 0, x: 32 },
          { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }
        );

        currentStep = step + 1;
        updateFormProgress(currentStep);
      }
    });
  };

  /* ─── MOVE TO PREV STEP ─────────────────────────────────── */
  window.prevFormStep = function (step) {
    const current = document.getElementById('form-step-' + step);
    const prev = document.getElementById('form-step-' + (step - 1));
    if (!current || !prev) return;

    gsap.to(current, {
      opacity: 0,
      x: 32,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: function () {
        current.classList.remove('active');
        current.style.opacity = '';
        current.style.transform = '';
        prev.classList.add('active');

        gsap.fromTo(prev,
          { opacity: 0, x: -32 },
          { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }
        );

        currentStep = step - 1;
        updateFormProgress(currentStep);
      }
    });
  };

  /* ─── UPDATE PROGRESS BAR ───────────────────────────────── */
  function updateFormProgress(step) {
    const prog = document.querySelectorAll('.progress-step');
    const stepLabel = document.getElementById('step-label');
    const stepDesc = document.getElementById('step-desc');

    prog.forEach(function (p, i) {
      p.classList.remove('active', 'done');
      if (i + 1 < step) p.classList.add('done');
      else if (i + 1 === step) p.classList.add('active');
    });

    if (stepLabel) stepLabel.textContent = step;
    if (stepDesc) stepDesc.textContent = stepDescriptions[step - 1] || '';

    // Update ARIA
    const progressBar = document.querySelector('.form-progress');
    if (progressBar) progressBar.setAttribute('aria-valuenow', step);
  }

  /* ─── FIELD VALIDATION ───────────────────────────────────── */
  function validateStep(step) {
    const stepEl = document.getElementById('form-step-' + step);
    if (!stepEl) return true;

    let valid = true;

    stepEl.querySelectorAll('[required]').forEach(function (field) {
      const val = field.value.trim();
      field.classList.remove('error', 'success');

      if (!val) {
        field.classList.add('error');
        valid = false;
      } else if (field.type === 'email' && !isValidEmail(val)) {
        field.classList.add('error');
        valid = false;
      } else if (field.type === 'tel' && !isValidPhone(val)) {
        field.classList.add('error');
        valid = false;
      } else {
        field.classList.add('success');
      }
    });

    if (!valid) {
      // Shake animation on invalid
      const stepEl2 = document.getElementById('form-step-' + step);
      gsap.fromTo(stepEl2,
        { x: 0 },
        { x: [-8, 8, -6, 6, -4, 4, 0], duration: 0.5, ease: 'power2.inOut' }
      );
    }

    return valid;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /[\d\s\-()+]{7,}/.test(phone);
  }

  /* ─── REAL-TIME VALIDATION ──────────────────────────────── */
  if (form) {
    form.querySelectorAll('.form-input, .form-select').forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.hasAttribute('required')) {
          const val = field.value.trim();
          field.classList.remove('error', 'success');
          if (!val) {
            field.classList.add('error');
          } else if (field.type === 'email' && !isValidEmail(val)) {
            field.classList.add('error');
          } else if (field.type === 'tel' && !isValidPhone(val)) {
            field.classList.add('error');
          } else {
            field.classList.add('success');
          }
        }
      });

      field.addEventListener('input', function () {
        if (field.classList.contains('error')) {
          field.classList.remove('error');
        }
      });
    });

    /* ─── FORM SUBMISSION ─────────────────────────────────── */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep(3)) return;

      const submitBtn = document.getElementById('form-submit');
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }

      // Simulate async submission
      setTimeout(function () {
        showFormSuccess();
      }, 1200);
    });
  }

  /* ─── SUCCESS STATE ──────────────────────────────────────── */
  function showFormSuccess() {
    const formEl = document.getElementById('inspection-form');
    const progressEl = form.closest('.form-wrapper').querySelector('.form-progress');
    const stepInfoEl = form.closest('.form-wrapper').querySelector('p');

    // Hide form elements
    if (progressEl) progressEl.style.display = 'none';
    if (stepInfoEl) stepInfoEl.style.display = 'none';

    gsap.to(formEl, {
      opacity: 0,
      y: -24,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: function () {
        formEl.style.display = 'none';
        if (successState) {
          successState.classList.add('show');
          gsap.fromTo(successState,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
          );
        }
      }
    });
  }

})();
