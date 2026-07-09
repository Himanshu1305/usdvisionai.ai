import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '../public/images/og-default.jpg');

// 1200×630 navy/gold branded OG image rendered via SVG → sharp → JPEG
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <!-- Navy layered background -->
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a3358"/>
      <stop offset="48%" stop-color="#0d1b2d"/>
      <stop offset="100%" stop-color="#1e3a5f"/>
    </linearGradient>
    <!-- Gold gradient for wordmark -->
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#c9a961"/>
      <stop offset="50%" stop-color="#e8d4a0"/>
      <stop offset="100%" stop-color="#c9a961"/>
    </linearGradient>
    <!-- Radial top glow -->
    <radialGradient id="glow" cx="50%" cy="0%" r="70%">
      <stop offset="0%" stop-color="rgba(42,74,115,0.55)"/>
      <stop offset="100%" stop-color="rgba(42,74,115,0)"/>
    </radialGradient>
    <!-- Gold accent glow -->
    <radialGradient id="goldglow" cx="50%" cy="45%" r="45%">
      <stop offset="0%" stop-color="rgba(201,169,97,0.07)"/>
      <stop offset="100%" stop-color="rgba(201,169,97,0)"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect width="1200" height="630" fill="url(#goldglow)"/>

  <!-- Decorative border lines -->
  <rect x="40" y="40" width="1120" height="550" rx="12" ry="12"
        fill="none" stroke="#c9a961" stroke-width="1" stroke-opacity="0.3"/>
  <rect x="48" y="48" width="1104" height="534" rx="10" ry="10"
        fill="none" stroke="#c9a961" stroke-width="0.5" stroke-opacity="0.15"/>

  <!-- Corner accents -->
  <line x1="40" y1="40" x2="140" y2="40" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="40" y1="40" x2="40" y2="140" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="1160" y1="40" x2="1060" y2="40" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="1160" y1="40" x2="1160" y2="140" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="40" y1="590" x2="140" y2="590" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="40" y1="590" x2="40" y2="490" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="1160" y1="590" x2="1060" y2="590" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>
  <line x1="1160" y1="590" x2="1160" y2="490" stroke="#c9a961" stroke-width="2" stroke-opacity="0.8"/>

  <!-- Diamond logo mark -->
  <g transform="translate(600, 195)">
    <polygon points="0,-40 34.6,20 -34.6,20" fill="none" stroke="url(#gold)" stroke-width="2"/>
    <polygon points="0,-28 24.2,14 -24.2,14" fill="rgba(201,169,97,0.12)"/>
    <line x1="-34.6" y1="20" x2="34.6" y2="20" stroke="url(#gold)" stroke-width="1.5" stroke-opacity="0.6"/>
  </g>

  <!-- USD VISION AI wordmark -->
  <text x="600" y="308" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="62" font-weight="700" letter-spacing="6"
        fill="url(#gold)">USD VISION AI</text>

  <!-- Divider -->
  <line x1="480" y1="338" x2="720" y2="338" stroke="#c9a961" stroke-width="1" stroke-opacity="0.4"/>

  <!-- Tagline -->
  <text x="600" y="378" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="22" font-weight="400" letter-spacing="3"
        fill="#e8d4a0" fill-opacity="0.85">AI AUTOMATION &amp; INTELLIGENT SYSTEMS</text>

  <!-- URL badge -->
  <rect x="440" y="488" width="320" height="38" rx="19" ry="19"
        fill="rgba(201,169,97,0.08)" stroke="#c9a961" stroke-width="1" stroke-opacity="0.35"/>
  <text x="600" y="512" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif"
        font-size="15" letter-spacing="1.5"
        fill="#c9a961" fill-opacity="0.9">usdvisionai.com</text>
</svg>`;

const buf = Buffer.from(svg);

sharp(buf)
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(outPath)
  .then(() => console.log(`✓ og-default.jpg written → ${outPath}`))
  .catch(err => { console.error(err); process.exit(1); });
