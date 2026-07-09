(function () {
  if (typeof gsap === 'undefined') return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Hero text reveal ---------- */
  function heroReveal() {
    const lines = document.querySelectorAll('.hero__headline .word');
    const subEls = document.querySelectorAll('[data-hero-fade]');
    if (!lines.length) return;

    if (prefersReduced) {
      gsap.set(lines, { y: 0, opacity: 1 });
      gsap.set(subEls, { y: 0, opacity: 1 });
      return;
    }

    gsap.set(lines, { yPercent: 120 });
    gsap.set(subEls, { y: 24, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.2 });
    tl.to(lines, {
      yPercent: 0,
      duration: 1.1,
      stagger: 0.06,
      ease: 'power4.out',
    }).to(subEls, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    }, '-=0.6');
  }

  function runHero() {
    heroReveal();
  }
  if (document.body.classList.contains('is-loaded')) {
    runHero();
  } else {
    document.addEventListener('preloader:done', runHero, { once: true });
  }

  /* ---------- Generic scroll reveals ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  revealEls.forEach((el) => {
    if (prefersReduced) {
      el.style.opacity = 1;
      return;
    }
    gsap.fromTo(
      el,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
        },
      }
    );
  });

  /* ---------- Staggered groups ---------- */
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    const items = group.children;
    if (!items.length) return;
    if (prefersReduced) {
      gsap.set(items, { opacity: 1 });
      return;
    }
    gsap.fromTo(
      items,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
        },
      }
    );
  });

  /* ---------- Split-screen parallax image ---------- */
  document.querySelectorAll('.split__media img').forEach((img) => {
    if (prefersReduced) return;
    gsap.fromTo(
      img,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.split__media'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });

  /* ---------- Marquee ---------- */
  document.querySelectorAll('.marquee__track').forEach((track) => {
    if (prefersReduced) return;
    const width = track.scrollWidth / 2;
    gsap.to(track, {
      x: -width,
      duration: 22,
      ease: 'none',
      repeat: -1,
    });
  });

  /* ---------- Process step line-fill ---------- */
  document.querySelectorAll('.process-step').forEach((step) => {
    const fill = step.querySelector('.process-step__line-fill');
    if (!fill) return;
    if (prefersReduced) {
      gsap.set(fill, { scaleY: 1 });
      step.classList.add('is-active');
      return;
    }
    ScrollTrigger.create({
      trigger: step,
      start: 'top 60%',
      end: 'bottom 60%',
      onEnter: () => step.classList.add('is-active'),
      onLeaveBack: () => step.classList.remove('is-active'),
    });
    gsap.to(fill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: step,
        start: 'top 60%',
        end: 'bottom 60%',
        scrub: true,
      },
    });
  });

  /* ---------- Project card image reveal on scroll (mobile-friendly) ---------- */
  document.querySelectorAll('[data-image-reveal]').forEach((el) => {
    if (prefersReduced) return;
    gsap.fromTo(
      el,
      { clipPath: 'inset(8% 8% 8% 8% round 10px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 10px)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        },
      }
    );
  });

  /* ---------- Refresh on resize ---------- */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 300);
  });
})();
