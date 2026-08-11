// Generate PWA PNG icons from the SVG mark. Run at build/setup time only —
// this is NOT shipped to the client and makes no runtime network requests.
//   node scripts/generate-icons.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'public', 'icons');

// Slightly more padding than the favicon so the mark stays inside the maskable
// safe zone (~80% of the canvas).
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0a0a0a"/>
  <line x1="140" y1="356" x2="372" y2="356" stroke="#c8a86b" stroke-width="14" stroke-linecap="round"/>
  <path d="M256 168 L380 356 L132 356 Z" fill="none" stroke="#c8a86b" stroke-width="18" stroke-linejoin="round"/>
  <line x1="256" y1="168" x2="256" y2="356" stroke="#7a6636" stroke-width="10"/>
  <line x1="196" y1="262" x2="316" y2="262" stroke="#7a6636" stroke-width="10"/>
</svg>`;

await mkdir(outDir, { recursive: true });

for (const size of [192, 512]) {
  const out = join(outDir, `icon-${size}.png`);
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(out);
  console.log('wrote', out);
}
