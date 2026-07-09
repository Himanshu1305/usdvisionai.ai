/**
 * Build-time prerenderer for USD Vision AI SPA.
 * Uses puppeteer-core + @sparticuz/chromium (Cloudflare Pages / Lambda compatible).
 * On macOS dev machines, falls back to a locally installed Chrome automatically.
 *
 * Usage: node scripts/prerender.mjs
 * Called from: npm run build:seo  (via "vite build && node scripts/prerender.mjs")
 */

import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;
const TIMEOUT_MS = 60_000;
const MAX_RETRIES = 3;

// ── Route list ────────────────────────────────────────────────────────────────

const STATIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/ai-automation',
  '/services/ai-consulting',
  '/services/ai-content-studio',
  '/services/ai-software-development',
  '/services/data-analytics',
  '/case-studies',
  '/process',
  '/contact',
  '/faq',
  '/blog',
  '/careers',
  '/demo',
  '/security',
  '/industries/banking',
  '/industries/healthcare',
  '/industries/manufacturing',
  '/industries/retail',
  '/404',
];

const BLOG_SLUGS = [
  'why-small-businesses-fail-without-ai-automation',
  'ai-chatbot-transformed-customer-service',
  'ai-automation-mistakes-costing-money',
  'build-ai-chatbot-step-by-step-guide',
  'manufacturing-company-ai-transformation',
  'ai-vs-traditional-automation-guide',
  'retail-business-ai-personalization',
  'automate-lead-generation-complete-guide',
  'healthcare-practice-ai-scheduling',
  'ai-content-creation-marketing-guide',
];

const ALL_ROUTES = [
  ...STATIC_ROUTES,
  ...BLOG_SLUGS.map((s) => `/blog/${s}`),
];

// ── Static file server with SPA fallback ─────────────────────────────────────

function startStaticServer() {
  const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf-8');
  const MIME = {
    '.html': 'text/html', '.js': 'application/javascript',
    '.mjs': 'application/javascript', '.css': 'text/css',
    '.json': 'application/json', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon', '.woff': 'font/woff',
    '.woff2': 'font/woff2', '.webp': 'image/webp',
  };

  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      let urlPath = req.url.split('?')[0];
      if (urlPath === '/') urlPath = '/index.html';
      const filePath = join(DIST, urlPath);
      if (existsSync(filePath) && extname(filePath)) {
        try {
          const data = readFileSync(filePath);
          res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
          res.end(data);
          return;
        } catch {}
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(indexHtml);
    });
    server.on('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

// ── Browser launch (puppeteer-core + sparticuz, macOS Chrome fallback) ────────

const LOCAL_CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
];

async function launchBrowser() {
  const puppeteer = await import('puppeteer-core');
  const puppeteerCore = puppeteer.default || puppeteer;

  // On macOS: sparticuz ships Linux-only binaries, skip straight to local Chrome
  if (process.platform !== 'darwin') {
    try {
      const chromiumMod = await import('@sparticuz/chromium');
      const chromium = chromiumMod.default || chromiumMod;
      const executablePath = await chromium.executablePath();
      const browser = await puppeteerCore.launch({
        executablePath,
        args: chromium.args,
        defaultViewport: chromium.defaultViewport,
        headless: 'shell',
      });
      console.log('   Browser: @sparticuz/chromium');
      return browser;
    } catch (err) {
      console.warn(`   sparticuz failed (${err.message}), trying local Chrome…`);
    }
  }

  // macOS dev fallback — walk known Chrome install paths
  for (const executablePath of LOCAL_CHROME_PATHS) {
    if (!existsSync(executablePath)) continue;
    try {
      const browser = await puppeteerCore.launch({
        executablePath,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
        headless: 'shell',
      });
      console.log(`   Browser: local Chrome (${executablePath})`);
      return browser;
    } catch {}
  }

  throw new Error('No Chromium executable found. Install Google Chrome or run on Linux with @sparticuz/chromium.');
}

// ── Per-route prerender ───────────────────────────────────────────────────────

function writeRouteHtml(route, html) {
  let outPath;
  if (route === '/') {
    outPath = join(DIST, 'index.html');
  } else {
    const rel = route.replace(/^\//, '');
    outPath = join(DIST, rel, 'index.html');
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  return outPath;
}

function dirname2(p) {
  const parts = p.split('/');
  parts.pop();
  return parts.join('/') || '/';
}

async function prerenderRoute(page, route, attempt = 1) {
  const url = BASE_URL + route;
  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: TIMEOUT_MS });
    // Let react-helmet-async flush deferred title/meta updates
    await page.evaluate(() => new Promise(r => setTimeout(r, 400)));
    const html = await page.content();
    return { ok: true, html };
  } catch (err) {
    if (attempt < MAX_RETRIES) {
      console.log(`  ↻ Retry ${attempt}/${MAX_RETRIES - 1} for ${route}: ${err.message}`);
      await new Promise(r => setTimeout(r, 1500));
      return prerenderRoute(page, route, attempt + 1);
    }
    return { ok: false, error: err.message };
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  if (!existsSync(DIST)) {
    console.error('ERROR: dist/ does not exist. Run "npm run build" first.');
    process.exit(1);
  }

  // Start static server
  const server = await startStaticServer();
  console.log(`\nStatic server: http://127.0.0.1:${PORT}`);

  // Launch browser
  let browser;
  try {
    browser = await launchBrowser();
  } catch (err) {
    server.close();
    console.error('\n⚠️  PRERENDER SKIPPED — browser could not launch:');
    console.error('   ' + err.message);
    process.exit(1);
  }

  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('console', () => {});
  page.on('pageerror', () => {});

  const results = { succeeded: [], failed: [] };

  console.log(`\nPrerendering ${ALL_ROUTES.length} routes…\n`);

  for (const route of ALL_ROUTES) {
    process.stdout.write(`  ${route.padEnd(55)}`);
    const result = await prerenderRoute(page, route);

    if (result.ok) {
      const outPath = writeRouteHtml(route, result.html);
      const rel = outPath.replace(DIST, 'dist');
      console.log(`✓  → ${rel}`);
      results.succeeded.push(route);
    } else {
      console.log(`✗  FAILED: ${result.error}`);
      results.failed.push({ route, error: result.error });
    }
  }

  await browser.close();
  server.close();

  console.log('\n─────────────────────────────────────────────────');
  console.log(`Prerender complete: ${results.succeeded.length} succeeded, ${results.failed.length} failed.`);

  if (results.failed.length > 0) {
    console.log('\nFailed routes:');
    results.failed.forEach(({ route, error }) => console.log(`  ${route}: ${error}`));
    process.exit(1);
  }

  writeFileSync(
    join(DIST, 'prerender-results.json'),
    JSON.stringify(results, null, 2),
    'utf8',
  );
}

main().catch((err) => {
  console.error('Prerender script crashed:', err);
  process.exit(1);
});
