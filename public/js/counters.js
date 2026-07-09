(function () {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function formatNumber(n) {
    return Math.round(n).toLocaleString('en-US');
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-counter'));
    if (prefersReduced) {
      el.textContent = formatNumber(target);
      return;
    }
    const obj = { val: 0 };
    if (window.gsap) {
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = formatNumber(obj.val);
        },
      });
    } else {
      el.textContent = formatNumber(target);
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
})();
