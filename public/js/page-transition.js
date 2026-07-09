(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  document.body.appendChild(overlay);

  const FLAG = 'solstice:pageTransition';

  function isInternalLink(link) {
    if (!link || !link.href) return false;
    if (link.target === '_blank' || link.hasAttribute('download')) return false;
    if (link.origin !== window.location.origin) return false;
    if (link.href === window.location.href) return false;
    if (link.getAttribute('href')?.startsWith('#')) return false;
    return true;
  }

  // Arriving from an internal nav: overlay starts fully covering, then reveals.
  if (sessionStorage.getItem(FLAG) === '1') {
    sessionStorage.removeItem(FLAG);
    if (!prefersReduced && typeof gsap !== 'undefined') {
      overlay.style.transformOrigin = 'top';
      gsap.set(overlay, { scaleY: 1 });
      gsap.to(overlay, {
        scaleY: 0,
        duration: 0.6,
        ease: 'power4.inOut',
        delay: 0.05,
        onComplete: () => {
          overlay.style.transformOrigin = 'bottom';
        },
      });
    }
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!isInternalLink(link)) return;

    e.preventDefault();
    const dest = link.href;

    if (prefersReduced || typeof gsap === 'undefined') {
      window.location.href = dest;
      return;
    }

    overlay.style.transformOrigin = 'bottom';
    overlay.classList.add('is-active');
    gsap.to(overlay, {
      scaleY: 1,
      duration: 0.55,
      ease: 'power4.inOut',
      onComplete: () => {
        sessionStorage.setItem(FLAG, '1');
        window.location.href = dest;
      },
    });
  });
})();
