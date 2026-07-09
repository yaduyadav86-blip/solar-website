const express = require('express');
const router = express.Router();

// Generates a branded SVG placeholder for any /images/* request that isn't
// backed by a real file in /public/images. Swap real photography into
// /public/images with matching filenames to replace these automatically —
// express.static (mounted before this router) will take priority.

const GRADIENTS = [
  ['#1A1A1A', '#0A0A0A'],
  ['#2A1B10', '#0A0A0A'],
  ['#1A1A1A', '#2A1408'],
  ['#241610', '#0A0A0A'],
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function labelFromFile(file) {
  return file
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

router.get(/^\/(.+)\.(jpg|jpeg|png|webp)$/, (req, res) => {
  const file = req.params[0] + '.' + req.params[1];
  const label = labelFromFile(file);
  const idx = hashString(file) % GRADIENTS.length;
  const [c1, c2] = GRADIENTS[idx];
  const cx = 200 + (hashString(file + 'x') % 1200);
  const cy = 150 + (hashString(file + 'y') % 700);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="0 0 1600 1200">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
      <radialGradient id="glow" cx="${cx}" cy="${cy}" r="700" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FF6B1A" stop-opacity="0.35" />
        <stop offset="60%" stop-color="#FF6B1A" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#FF6B1A" stop-opacity="0" />
      </radialGradient>
      <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#FAFAF8" stroke-opacity="0.04" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1600" height="1200" fill="url(#bg)" />
    <rect width="1600" height="1200" fill="url(#grid)" />
    <circle cx="${cx}" cy="${cy}" r="700" fill="url(#glow)" />
    <text x="80" y="1120" font-family="Georgia, serif" font-size="34" fill="#FAFAF8" fill-opacity="0.55" letter-spacing="0.5">${label}</text>
    <text x="80" y="1080" font-family="Arial, sans-serif" font-size="15" fill="#FF6B1A" letter-spacing="3" fill-opacity="0.85">SOLSTICE SOLAR — PLACEHOLDER IMAGE</text>
  </svg>`;

  res.set('Content-Type', 'image/svg+xml');
  res.set('Cache-Control', 'public, max-age=86400');
  res.send(svg);
});

module.exports = router;
