import { copyFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = resolve(__dirname, '..', 'dist');
const src = resolve(dist, 'index.html');
const dest = resolve(dist, '404.html');

if (existsSync(src)) {
  copyFileSync(src, dest);
  console.log('✓ Copied index.html → 404.html for SPA fallback');
} else {
  console.warn('! dist/index.html missing — skipping 404 copy');
}
