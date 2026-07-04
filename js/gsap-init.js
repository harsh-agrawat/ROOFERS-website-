/* ============================================================
   APEXSHIELD ROOFING — GSAP INITIALIZATION
   ============================================================ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Global GSAP defaults
gsap.defaults({
  ease: 'power3.out',
  duration: 0.8
});

// ScrollTrigger global defaults
ScrollTrigger.defaults({
  start: 'top 85%',
  end: 'bottom 15%',
  toggleActions: 'play none none none'
});

// Smooth scroll config
ScrollTrigger.config({
  limitCallbacks: true,
  syncInterval: 40
});

console.log('[ApexShield] GSAP initialized successfully');
