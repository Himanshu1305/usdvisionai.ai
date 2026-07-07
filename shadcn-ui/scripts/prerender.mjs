/**
 * Playwright-based prerenderer for USD Vision AI SPA.
 * Starts vite preview, visits every route, captures fully-rendered HTML,
 * writes dist/<route>/index.html for each.
 */

import { chromium } from 'playwright';
import { execSync, spawn } from 'child_process';
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;
const TIMEOUT_MS = 60_000;
const MAX_RETRIES = 3;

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

function writeRouteHtml(route, html) {
  let outPath;
  if (route === '/') {
    outPath = join(DIST, 'index.html');
  } else {
    // strip leading slash, normalise
    const rel = route.replace(/^\//, '');
    outPath = join(DIST, rel, 'index.html');
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  return outPath;
}

async function prerenderRoute(page, route, attempt = 1) {
  const url = BASE_URL + route;
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: TIMEOUT_MS });
    const html = await page.content();
    return { ok: true, html };
  } catch (err) {
    if (attempt < MAX_RETRIES) {
      console.log(`  ↻ Retry ${attempt}/${MAX_RETRIES - 1} for ${route}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1500));
      return prerenderRoute(page, route, attempt + 1);
    }
    return { ok: false, error: err.message };
  }
}

async function main() {
  if (!existsSync(DIST)) {
    console.error('ERROR: dist/ does not exist. Run "npm run build" first.');
    process.exit(1);
  }

  console.log('Starting vite preview...');
  const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT)], {
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: false,
  });

  // Give the server a moment to start
  await new Promise((r) => setTimeout(r, 2500));

  const results = { succeeded: [], failed: [] };

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Suppress console noise from the page
  page.on('console', () => {});
  page.on('pageerror', () => {});

  console.log(`\nPrerendering ${ALL_ROUTES.length} routes...\n`);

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
  preview.kill();

  console.log('\n─────────────────────────────────────────────────');
  console.log(`Prerender complete: ${results.succeeded.length} succeeded, ${results.failed.length} failed.`);

  if (results.failed.length > 0) {
    console.log('\nFailed routes:');
    results.failed.forEach(({ route, error }) => console.log(`  ${route}: ${error}`));
    process.exit(1);
  }

  // Summary file consumed by the verification step
  writeFileSync(
    join(DIST, 'prerender-results.json'),
    JSON.stringify(results, null, 2),
    'utf8'
  );
}

main().catch((err) => {
  console.error('Prerender script crashed:', err);
  process.exit(1);
});
