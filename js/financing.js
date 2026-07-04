/* ============================================================
   APEXSHIELD ROOFING — FINANCING CALCULATOR
   Dynamic monthly payment estimator with smooth animation
   ============================================================ */

(function () {
  'use strict';

  const slider = document.getElementById('loan-slider');
  const monthlyDisplay = document.getElementById('monthly-payment');
  const loanAmountDisplay = document.getElementById('loan-amount');

  if (!slider || !monthlyDisplay || !loanAmountDisplay) return;

  // Loan parameters
  const APR = 0.099;            // 9.9% annual interest rate
  const MONTHS = 60;             // 60-month term
  const MONTHLY_RATE = APR / 12;

  function calculateMonthly(principal) {
    // Standard amortization formula
    const payment = principal * (MONTHLY_RATE * Math.pow(1 + MONTHLY_RATE, MONTHS)) /
                    (Math.pow(1 + MONTHLY_RATE, MONTHS) - 1);
    return Math.round(payment);
  }

  function formatNumber(num) {
    return num.toLocaleString('en-US');
  }

  let animObj = { val: parseInt(monthlyDisplay.textContent, 10) || 197 };

  function updateDisplay(loanValue, animate) {
    const monthly = calculateMonthly(loanValue);

    loanAmountDisplay.textContent = formatNumber(loanValue);

    if (animate) {
      gsap.to(animObj, {
        val: monthly,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: function () {
          monthlyDisplay.textContent = Math.round(animObj.val).toLocaleString();
        }
      });
    } else {
      animObj.val = monthly;
      monthlyDisplay.textContent = formatNumber(monthly);
    }
  }

  // Initial render
  updateDisplay(parseInt(slider.value, 10), false);

  slider.addEventListener('input', function () {
    updateDisplay(parseInt(this.value, 10), true);
  });

  // Animate on scroll into view
  const observer = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      // Animate slider from default to current
      observer.disconnect();
    }
  });
  const financingSection = document.getElementById('financing');
  if (financingSection) observer.observe(financingSection);

})();
