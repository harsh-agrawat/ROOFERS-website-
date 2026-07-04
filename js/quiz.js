/* ============================================================
   APEXSHIELD ROOFING — ROOF DAMAGE QUIZ
   4-question interactive lead quiz with scoring and results
   ============================================================ */

(function () {
  'use strict';

  let currentStep = 1;
  let totalRisk = 0;
  let answers = [];

  const totalSteps = 4;
  const progressBar = document.getElementById('quiz-progress');
  const currentLabel = document.getElementById('quiz-current');

  /* ─── ATTACH OPTION LISTENERS ───────────────────────────── */
  document.querySelectorAll('.quiz-option').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const step = parseInt(btn.closest('.quiz-step').dataset.step);
      const risk = parseInt(btn.dataset.risk);

      // Clear siblings
      btn.closest('.quiz-options').querySelectorAll('.quiz-option').forEach(function (b) {
        b.classList.remove('selected');
      });
      btn.classList.add('selected');

      // Store answer
      answers[step - 1] = risk;

      // Progress to next step after short delay
      setTimeout(function () {
        if (step < totalSteps) {
          goToStep(step + 1);
        } else {
          showResult();
        }
      }, 400);
    });
  });

  function goToStep(step) {
    const current = document.querySelector('.quiz-step.active');
    const next = document.querySelector('[data-step="' + step + '"]');
    if (!current || !next) return;

    // Animate out current
    gsap.to(current, {
      opacity: 0,
      x: -40,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: function () {
        current.classList.remove('active');
        current.style.opacity = '';
        current.style.transform = '';

        // Animate in next
        next.classList.add('active');
        gsap.fromTo(next,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
        );

        currentStep = step;
        updateProgress();
      }
    });
  }

  function updateProgress() {
    const pct = ((currentStep - 1) / totalSteps) * 100;
    gsap.to(progressBar, {
      width: pct + '%',
      duration: 0.4,
      ease: 'power2.out'
    });
    if (currentLabel) currentLabel.textContent = currentStep;
  }

  function showResult() {
    // Calculate total risk score
    totalRisk = answers.reduce(function (sum, val) { return sum + (val || 0); }, 0);
    const maxRisk = totalSteps * 4;
    const riskPct = totalRisk / maxRisk;

    const resultEl = document.getElementById('quiz-result');
    const riskIndicator = document.getElementById('risk-indicator');
    const resultTitle = document.getElementById('quiz-result-title');
    const resultText = document.getElementById('quiz-result-text');

    // Determine risk level
    let level, title, text, cssClass;

    if (riskPct >= 0.65) {
      level = 'High Risk';
      cssClass = 'risk-high';
      title = '⚠️ Your Roof Needs Immediate Attention';
      text = 'Based on your answers, your roof shows significant signs of deterioration or damage. Delaying repairs could lead to interior water damage, mold, and structural issues costing $40,000+. A FREE inspection is strongly recommended this week.';
    } else if (riskPct >= 0.35) {
      level = 'Moderate Risk';
      cssClass = 'risk-medium';
      title = '🔍 Your Roof Should Be Inspected';
      text = 'Your roof shows some signs of wear or potential vulnerability. A professional inspection will identify any hidden issues before they become expensive problems. Book your FREE inspection — it takes less than an hour.';
    } else {
      level = 'Low Risk';
      cssClass = 'risk-low';
      title = '✅ Your Roof Appears to Be in Good Shape';
      text = 'Your roof is likely in decent condition, but annual inspections are highly recommended — especially in Texas\'s severe weather climate. A FREE inspection gives you peace of mind and can catch small issues before they grow.';
    }

    // Update DOM
    riskIndicator.className = 'risk-indicator ' + cssClass;
    riskIndicator.textContent = level;
    resultTitle.textContent = title;
    resultText.textContent = text;

    // Show result
    const lastStep = document.querySelector('.quiz-step.active');
    if (lastStep) {
      gsap.to(lastStep, {
        opacity: 0,
        x: -40,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: function () {
          lastStep.classList.remove('active');
          resultEl.classList.add('show');

          // Complete progress bar
          gsap.to(progressBar, { width: '100%', duration: 0.4 });

          gsap.fromTo(resultEl,
            { opacity: 0, y: 32 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
        }
      });
    }
  }

  /* ─── RESET QUIZ ─────────────────────────────────────────── */
  window.resetQuiz = function () {
    currentStep = 1;
    totalRisk = 0;
    answers = [];

    // Reset progress
    if (progressBar) progressBar.style.width = '0%';
    if (currentLabel) currentLabel.textContent = '1';

    // Hide result
    const resultEl = document.getElementById('quiz-result');
    if (resultEl) resultEl.classList.remove('show');

    // Show step 1
    document.querySelectorAll('.quiz-step').forEach(function (s) {
      s.classList.remove('active');
      s.style.opacity = '';
      s.style.transform = '';
      s.querySelectorAll('.quiz-option').forEach(function (b) {
        b.classList.remove('selected');
      });
    });

    const firstStep = document.querySelector('[data-step="1"]');
    if (firstStep) {
      firstStep.classList.add('active');
      gsap.fromTo(firstStep,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  };

})();
