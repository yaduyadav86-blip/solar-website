(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ============ Magnetic buttons ============ */
  if (!prefersReduced && !isTouch && window.gsap) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = 0.35;
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, { x: x * strength, y: y * strength, duration: 0.5, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* ============ Testimonial slider ============ */
  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    const slides = slider.querySelectorAll('.testimonial-slide');
    const dots = slider.querySelectorAll('.testimonial-dots span');
    const prevBtn = slider.querySelector('[data-testimonial-prev]');
    const nextBtn = slider.querySelector('[data-testimonial-next]');
    let index = 0;

    function show(i) {
      slides[index].classList.remove('is-active');
      dots[index]?.classList.remove('is-active');
      index = (i + slides.length) % slides.length;
      slides[index].classList.add('is-active');
      dots[index]?.classList.add('is-active');
    }

    prevBtn?.addEventListener('click', () => show(index - 1));
    nextBtn?.addEventListener('click', () => show(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

    let autoplay = setInterval(() => show(index + 1), 6000);
    slider.addEventListener('mouseenter', () => clearInterval(autoplay));
    slider.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => show(index + 1), 6000);
    });
  }

  /* ============ Project filters ============ */
  const filterTabs = document.querySelector('.filter-tabs');
  if (filterTabs) {
    const buttons = filterTabs.querySelectorAll('button');
    const cards = document.querySelectorAll('[data-project-category]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.getAttribute('data-filter');
        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-project-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  /* ============ ROI Calculator ============ */
  const calc = document.querySelector('[data-calculator]');
  if (calc) {
    const billInput = calc.querySelector('[data-calc-bill]');
    const sunInput = calc.querySelector('[data-calc-sun]');
    const billOutput = calc.querySelector('[data-calc-bill-out]');
    const sunOutput = calc.querySelector('[data-calc-sun-out]');
    const savingsOut = calc.querySelector('[data-calc-savings]');
    const paybackOut = calc.querySelector('[data-calc-payback]');
    const systemOut = calc.querySelector('[data-calc-system]');

    function update() {
      const bill = parseFloat(billInput.value);
      const sunHours = parseFloat(sunInput.value);
      billOutput.textContent = `$${bill}/mo`;
      sunOutput.textContent = `${sunHours} hrs/day`;

      const RATE_PER_KWH = 0.16; // avg. US residential utility rate, $/kWh
      const annualBill = bill * 12;
      const annualUsageKwh = annualBill / RATE_PER_KWH;
      const systemSizeKw = annualUsageKwh / (sunHours * 365 * 0.85);
      const estCost = systemSizeKw * 2750;
      const annualSavings = annualBill * 0.9;
      const paybackYears = estCost / annualSavings;

      systemOut.textContent = `${systemSizeKw.toFixed(1)} kW`;
      savingsOut.textContent = `$${Math.round(annualSavings).toLocaleString('en-US')}/yr`;
      paybackOut.textContent = `${paybackYears.toFixed(1)} yrs`;
    }

    billInput.addEventListener('input', update);
    sunInput.addEventListener('input', update);
    update();
  }

  /* ============ Floating label select detection ============ */
  document.querySelectorAll('.field select').forEach((select) => {
    const sync = () => {
      select.closest('.field').classList.toggle('select-filled', !!select.value);
    };
    select.addEventListener('change', sync);
    sync();
  });

  /* ============ Services sticky side-nav active state ============ */
  const sideNavLinks = document.querySelectorAll('.services-sidenav a');
  if (sideNavLinks.length && window.gsap) {
    const sections = Array.from(sideNavLinks).map((link) =>
      document.querySelector(link.getAttribute('href'))
    );
    sections.forEach((section, i) => {
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: 'top 40%',
        end: 'bottom 40%',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      });
    });
    function setActive(i) {
      sideNavLinks.forEach((l) => l.classList.remove('is-active'));
      sideNavLinks[i]?.classList.add('is-active');
    }
  }

  /* ============ Contact form success scroll ============ */
  const successBanner = document.querySelector('.form-success');
  if (successBanner) {
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
})();
