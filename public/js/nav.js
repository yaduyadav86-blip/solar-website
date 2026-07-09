(function () {
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  const backToTop = document.getElementById('backToTop');

  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (!menu.classList.contains('is-open')) {
      nav.classList.toggle('is-hidden', y > lastY && y > 200);
    }
    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  if (window.lenis) {
    window.lenis.on('scroll', onScroll);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen);
      menu.setAttribute('aria-hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (window.lenis) isOpen ? window.lenis.stop() : window.lenis.start();
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (window.lenis) window.lenis.start();
      });
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      if (window.lenis) {
        window.lenis.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
})();
