const express = require('express');
const router = express.Router();
const { services, projects, team, testimonials, milestones, stats, values } = require('./data');

router.get('/', (req, res) => {
  res.render('pages/home', {
    title: 'Solstice Solar — Power Beyond Tomorrow',
    description: 'Premium residential and commercial solar design, installation, and monitoring. Engineered systems, not templates.',
    bodyClass: 'page-home',
    services,
    projects: projects.slice(0, 4),
    testimonials,
    stats,
  });
});

router.get('/about', (req, res) => {
  res.render('pages/about', {
    title: 'About — Solstice Solar',
    description: 'Founded in 2016, Solstice Solar has installed over 500MW of solar capacity across the United States.',
    bodyClass: 'page-about',
    team,
    milestones,
    values,
  });
});

router.get('/services', (req, res) => {
  res.render('pages/services', {
    title: 'Services — Solstice Solar',
    description: 'Residential solar, commercial solar, battery storage, and lifetime maintenance — explore every service we offer.',
    bodyClass: 'page-services',
    services,
  });
});

router.get('/projects', (req, res) => {
  res.render('pages/projects', {
    title: 'Projects — Solstice Solar',
    description: 'Explore our portfolio of residential and commercial solar installations across the United States.',
    bodyClass: 'page-projects',
    projects,
  });
});

router.get('/projects/:slug', (req, res, next) => {
  const project = projects.find((p) => p.slug === req.params.slug);
  if (!project) return next();
  res.render('pages/project-detail', {
    title: `${project.title} — Solstice Solar`,
    description: project.summary,
    bodyClass: 'page-project-detail',
    project,
    related: projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 2),
  });
});

router.get('/contact', (req, res) => {
  res.render('pages/contact', {
    title: 'Contact — Solstice Solar',
    description: 'Get a free solar consultation and quote. Talk to our team about residential or commercial solar.',
    bodyClass: 'page-contact',
  });
});

router.post('/contact', (req, res) => {
  // In production: validate + persist lead + send notification email.
  res.render('pages/contact', {
    title: 'Contact — Solstice Solar',
    description: 'Get a free solar consultation and quote. Talk to our team about residential or commercial solar.',
    bodyClass: 'page-contact',
    submitted: true,
  });
});

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${res.locals.siteUrl}/sitemap.xml\n`);
});

router.get('/sitemap.xml', (req, res) => {
  const staticPaths = ['/', '/about', '/services', '/projects', '/contact'];
  const projectPaths = projects.map((p) => `/projects/${p.slug}`);
  const urls = [...staticPaths, ...projectPaths]
    .map((p) => `  <url><loc>${res.locals.siteUrl}${p}</loc></url>`)
    .join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
});

module.exports = router;
