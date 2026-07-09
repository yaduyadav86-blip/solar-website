(function () {
  const preloader = document.getElementById('preloader');
  const countEl = document.getElementById('preloaderCount');
  if (!preloader) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    preloader.style.display = 'none';
    document.body.classList.add('is-loaded');
    return;
  }

  let progress = 0;
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    progress = Math.min(100, Math.round((elapsed / duration) * 100));
    if (countEl) countEl.textContent = progress;
    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      finish();
    }
  }
  requestAnimationFrame(tick);

  function finish() {
    if (window.gsap) {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          document.body.classList.add('is-loaded');
          document.dispatchEvent(new CustomEvent('preloader:done'));
        },
      });
    } else {
      preloader.classList.add('preloader--done');
      preloader.style.transition = 'transform 0.8s ease';
      preloader.style.transform = 'translateY(-100%)';
      setTimeout(() => {
        preloader.style.display = 'none';
        document.body.classList.add('is-loaded');
        document.dispatchEvent(new CustomEvent('preloader:done'));
      }, 800);
    }
  }
})();
