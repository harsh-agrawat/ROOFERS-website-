/* ============================================================
   APEXSHIELD ROOFING — BEFORE / AFTER SLIDER
   Smooth drag comparison with mouse and touch support
   ============================================================ */

(function () {
  'use strict';

  const wrapper = document.getElementById('ba-slider');
  const afterPanel = document.getElementById('ba-after-panel');
  const handle = document.getElementById('ba-handle');

  if (!wrapper || !afterPanel || !handle) return;

  let isDragging = false;
  let currentPercent = 50;

  function getPercent(x) {
    const rect = wrapper.getBoundingClientRect();
    let pct = ((x - rect.left) / rect.width) * 100;
    return Math.max(2, Math.min(98, pct));
  }

  function setSlider(pct) {
    currentPercent = pct;
    afterPanel.style.width = pct + '%';
    handle.style.left = pct + '%';
  }

  // Initialize
  setSlider(50);

  /* ─── MOUSE EVENTS ─────────────────────────────────────── */
  wrapper.addEventListener('mousedown', function (e) {
    isDragging = true;
    setSlider(getPercent(e.clientX));
    wrapper.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    setSlider(getPercent(e.clientX));
  });

  document.addEventListener('mouseup', function () {
    if (isDragging) {
      isDragging = false;
      wrapper.style.cursor = 'ew-resize';
    }
  });

  /* ─── TOUCH EVENTS ─────────────────────────────────────── */
  wrapper.addEventListener('touchstart', function (e) {
    isDragging = true;
    setSlider(getPercent(e.touches[0].clientX));
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchmove', function (e) {
    if (!isDragging) return;
    setSlider(getPercent(e.touches[0].clientX));
  }, { passive: true });

  document.addEventListener('touchend', function () {
    isDragging = false;
  });

  /* ─── KEYBOARD ACCESSIBILITY ────────────────────────────── */
  handle.setAttribute('tabindex', '0');
  handle.setAttribute('role', 'slider');
  handle.setAttribute('aria-valuemin', '0');
  handle.setAttribute('aria-valuemax', '100');
  handle.setAttribute('aria-valuenow', '50');
  handle.setAttribute('aria-label', 'Drag to compare before and after');

  handle.addEventListener('keydown', function (e) {
    let step = 2;
    if (e.key === 'ArrowLeft') {
      setSlider(Math.max(2, currentPercent - step));
      handle.setAttribute('aria-valuenow', currentPercent);
    } else if (e.key === 'ArrowRight') {
      setSlider(Math.min(98, currentPercent + step));
      handle.setAttribute('aria-valuenow', currentPercent);
    }
  });

  /* ─── AUTO ANIMATE ON SCROLL INTO VIEW ─────────────────── */
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Animate slider from 80% → 50% for visual impact
        let start = 80;
        let end = 50;
        let duration = 1200;
        let startTime = null;

        function animate(ts) {
          if (!startTime) startTime = ts;
          let progress = Math.min((ts - startTime) / duration, 1);
          // Ease out cubic
          let eased = 1 - Math.pow(1 - progress, 3);
          setSlider(start + (end - start) * eased);
          if (progress < 1) requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(wrapper);

})();
