(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particles = [];
  const PARTICLE_COUNT = window.innerWidth < 720 ? 60 : 140;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle() {
    const cx = width * 0.72;
    const cy = height * 0.38;
    const angle = Math.random() * Math.PI * 2;
    const radius = 40 + Math.random() * Math.min(width, height) * 0.42;
    return {
      angle,
      radius,
      speed: (Math.random() * 0.15 + 0.03) * (Math.random() > 0.5 ? 1 : -1),
      size: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.5 + 0.2,
      cx,
      cy,
      drift: Math.random() * 20,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, makeParticle);
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    // Sun glow core
    const cx = width * 0.72;
    const cy = height * 0.38;
    const glowRadius = Math.min(width, height) * 0.28;
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
    gradient.addColorStop(0, 'rgba(255, 107, 26, 0.35)');
    gradient.addColorStop(0.5, 'rgba(255, 107, 26, 0.12)');
    gradient.addColorStop(1, 'rgba(255, 107, 26, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    particles.forEach((p) => {
      p.angle += p.speed * 0.01;
      const wobble = Math.sin(time * 0.0003 + p.drift) * 6;
      const x = p.cx + Math.cos(p.angle) * (p.radius + wobble);
      const y = p.cy + Math.sin(p.angle) * (p.radius + wobble) * 0.65;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 200, 160, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  init();
  requestAnimationFrame(draw);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(init, 250);
  });
})();
