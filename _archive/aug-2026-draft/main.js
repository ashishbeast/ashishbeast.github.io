(function () {
  const root = document.documentElement;
  const hero = document.getElementById('hero');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Day -> night driven by scroll position through the hero section.
  function updateNight() {
    const heroHeight = hero.offsetHeight || window.innerHeight;
    const progress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
    root.style.setProperty('--t', progress.toFixed(3));
  }

  if (reduced) {
    root.style.setProperty('--t', '1'); // settle into night, no motion
  } else {
    updateNight();
    window.addEventListener('scroll', () => requestAnimationFrame(updateNight), { passive: true });
    window.addEventListener('resize', updateNight);
  }

  // Avalanche signature animation — trigger once when hero is in view.
  const avalanche = document.getElementById('avalanche');
  if (avalanche) {
    if (reduced) {
      avalanche.classList.add('in-view');
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            avalanche.classList.add('in-view');
            io.disconnect();
          }
        });
      }, { threshold: 0.4 });
      io.observe(avalanche);
    }
  }

  // Scroll cue jumps to the first content section.
  const scrollCue = document.getElementById('scrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      document.getElementById('now').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  // Mobile nav toggle.
  const navToggle = document.getElementById('navToggle');
  const topnav = document.querySelector('.topnav');
  if (navToggle && topnav) {
    navToggle.addEventListener('click', () => {
      const isOpen = topnav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    topnav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        topnav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
