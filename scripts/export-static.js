// Renders every route to a real .html file, rewrites root-relative links/assets
// to relative paths, saves the generated placeholder images as real .svg files,
// and copies the CSS/JS — producing a folder that works from a plain static
// file server (or double-clicking index.html, for pages with no nested assets).
//
// Usage: node scripts/export-static.js [outputDir]

const fs = require('fs');
const path = require('path');
const http = require('http');

const app = require('../server');
const { projects } = require('../routes/data');

const OUT_DIR = path.resolve(__dirname, '..', process.argv[2] || 'static-export');
const PORT = 4399;

const STATIC_PAGES = [
  { route: '/', file: 'index.html' },
  { route: '/about', file: 'about.html' },
  { route: '/services', file: 'services.html' },
  { route: '/projects', file: 'projects.html' },
  { route: '/contact', file: 'contact.html' },
  { route: '/this-page-does-not-exist', file: '404.html' },
];

const PROJECT_PAGES = projects.map((p) => ({
  route: `/projects/${p.slug}`,
  file: `projects/${p.slug}.html`,
}));

const ALL_PAGES = [...STATIC_PAGES, ...PROJECT_PAGES];

// Every /images/*.jpg|jpeg|png|webp path is served by routes/images.js as
// generated SVG (real image/svg+xml bytes, fake extension). Rather than
// trusting a hardcoded list (templates can reference images directly, not
// just via routes/data.js), scan each page's actual rendered HTML for every
// src="/images/*.ext" it contains.
function findFakeImagePaths(html) {
  const matches = html.matchAll(/src="(\/images\/[^"]+\.(?:jpg|jpeg|png|webp))"/g);
  return Array.from(matches, (m) => m[1]);
}

function get(route) {
  return new Promise((resolve, reject) => {
    http
      .get(`http://localhost:${PORT}${route}`, (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
      })
      .on('error', reject);
  });
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function fakeImageTarget(pathname) {
  // /images/service-residential.jpg -> images/service-residential.svg
  return pathname.replace(/^\//, '').replace(/\.(jpg|jpeg|png|webp)$/i, '.svg');
}

function rewriteHtml(html, depth) {
  const prefix = '../'.repeat(depth);

  return html.replace(/(href|src|action)="(\/[^"#?]*)((?:\?[^"#]*)?)(#[^"]*)?"/g, (match, attr, pathname, query, hash) => {
    if (pathname.startsWith('//')) return match; // protocol-relative, leave alone

    let target;
    if (/^\/images\/.+\.(jpg|jpeg|png|webp)$/i.test(pathname)) {
      target = fakeImageTarget(pathname);
    } else if (pathname === '/') {
      target = 'index.html';
    } else if (pathname === '/projects') {
      target = 'projects.html';
    } else if (pathname.startsWith('/projects/')) {
      target = `projects/${pathname.slice('/projects/'.length)}.html`;
    } else if (pathname === '/about' || pathname === '/services' || pathname === '/contact') {
      target = `${pathname.slice(1)}.html`;
    } else {
      // covers /css/*, /js/*, /images/favicon.svg, etc. — strip leading slash
      target = pathname.slice(1);
    }

    return `${attr}="${prefix}${target}${query || ''}${hash || ''}"`;
  });
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function main() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const server = app.listen(PORT);
  await new Promise((resolve) => server.once('listening', resolve));

  try {
    console.log(`Exporting ${ALL_PAGES.length} pages...`);
    const fakeImageSet = new Set();
    for (const page of ALL_PAGES) {
      const depth = page.file.split('/').length - 1;
      const { status, body } = await get(page.route);
      const rawHtml = body.toString('utf8');
      findFakeImagePaths(rawHtml).forEach((p) => fakeImageSet.add(p));
      const html = rewriteHtml(rawHtml, depth);
      const outPath = path.join(OUT_DIR, page.file);
      ensureDir(outPath);
      fs.writeFileSync(outPath, html);
      console.log(`  [${status}] ${page.route} -> ${page.file}`);
    }

    console.log('Copying CSS and JS...');
    copyDir(path.resolve(__dirname, '..', 'public', 'css'), path.join(OUT_DIR, 'css'));
    copyDir(path.resolve(__dirname, '..', 'public', 'js'), path.join(OUT_DIR, 'js'));

    console.log('Saving favicon...');
    fs.mkdirSync(path.join(OUT_DIR, 'images'), { recursive: true });
    fs.copyFileSync(
      path.resolve(__dirname, '..', 'public', 'images', 'favicon.svg'),
      path.join(OUT_DIR, 'images', 'favicon.svg')
    );

    const fakeImages = Array.from(fakeImageSet);
    console.log(`Rendering ${fakeImages.length} placeholder images as real .svg files...`);
    for (const imgPath of fakeImages) {
      const { body } = await get(imgPath);
      const outPath = path.join(OUT_DIR, fakeImageTarget(imgPath));
      ensureDir(outPath);
      fs.writeFileSync(outPath, body);
    }

    console.log(`\nDone. Static export written to: ${OUT_DIR}`);
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
