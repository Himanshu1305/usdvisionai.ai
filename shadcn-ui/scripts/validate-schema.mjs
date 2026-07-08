/**
 * Validates all application/ld+json blocks in the dist/ directory.
 * Exits 1 if any block fails JSON.parse, exits 0 otherwise.
 */
import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const DIST = join(__dirname, '..', 'dist');

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (entry === 'index.html') files.push(full);
  }
  return files;
}

const htmlFiles = walk(DIST);
let total = 0, errors = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const regex = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    total++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      console.error(`FAIL: ${file}\n  ${e.message}`);
      errors++;
    }
  }
}

console.log(`\nJSON-LD validation: ${total - errors}/${total} blocks valid`);
if (errors > 0) process.exit(1);
else console.log('All JSON-LD schemas parse cleanly.');
