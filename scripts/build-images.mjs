// Phase 2 image pipeline (NOT shipped to the client — build-time only).
// For each work: fetch a high-res render from Wikimedia Commons into
// assets/originals/ (git-ignored), then sharp → WebP width 900, quality 80 →
// public/images/<slug>.webp. Also emits src/data/credits.ts for the in-app
// "About images" screen and CREDITS.md attribution.
//   node scripts/build-images.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const origDir = join(root, 'assets', 'originals');
const outDir = join(root, 'public', 'images');

const UA = 'louvre-guide/1.0 (grigory@apexsd.co.uk)';
const API = 'https://commons.wikimedia.org/w/api.php';
const strip = (s) =>
  (s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#160;|&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Verified selections. `author` is the human-facing attribution; for PD/CC0 it
// is the artist (no attribution legally required); for CC BY it is the required
// photographer credit. license/licenseUrl/sourceUrl come live from Commons.
const items = [
  { slug: 'monalisa', title: 'File:Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg', work: 'Мона Лиза', author: 'Леонардо да Винчи' },
  { slug: 'cana', title: 'File:Les Noces de Cana - Paolo Veronese - Musée du Louvre Peintures INV 142 ; MR 384.jpg', work: 'Брак в Кане', author: 'Паоло Веронезе' },
  { slug: 'virgin-rocks', title: 'File:Leonardo Da Vinci - Vergine delle Rocce (Louvre).jpg', work: 'Мадонна в скалах', author: 'Леонардо да Винчи' },
  { slug: 'coronation', title: 'File:Jacques-Louis David - The Coronation of Napoleon (1805-1807).jpg', work: 'Коронация Наполеона', author: 'Жак-Луи Давид' },
  { slug: 'medusa', title: 'File:JEAN LOUIS THÉODORE GÉRICAULT - La Balsa de la Medusa (Museo del Louvre, 1818-19).jpg', work: 'Плот «Медузы»', author: 'Теодор Жерико' },
  { slug: 'liberty', title: 'File:La Liberté guidant le peuple - Eugène Delacroix - Musée du Louvre Peintures RF 129 - après restauration 2024.jpg', work: 'Свобода, ведущая народ', author: 'Эжен Делакруа' },
  { slug: 'nike', title: 'File:Musée du louvre winged victory of samothrace.jpg', work: 'Ника Самофракийская', author: 'фото: Sergey Meniailenko' },
  { slug: 'dying-slave', title: 'File:Dying slave Louvre MR 1590, Louvre.jpg', work: 'Умирающий раб (Микеланджело)', author: 'фото: CC0' },
  { slug: 'canova', title: "File:Psyché ranimée par le baiser de l'Amour, Louvre.jpg", work: 'Амур и Психея (Канова)', author: 'фото: CC0' },
  { slug: 'venus', title: 'File:Venus de Milo Louvre Ma399 n4.jpg', work: 'Венера Милосская', author: 'фото: Marie-Lan Nguyen' },
  { slug: 'sphinx', title: 'File:Grand sphinx de Tanis - Musée du Louvre Antiquités égyptiennes N 23 ; A 23 ; Salt 3837.jpg', work: 'Большой Сфинкс из Таниса', author: 'фото: Shonagon' },
  { slug: 'scribe', title: 'File:Le Scribe accroupi - Musée du Louvre Antiquités égyptiennes E 3023.jpg', work: 'Сидящий писец', author: 'фото: Shonagon' },
];

async function imageinfo(title) {
  const u = new URL(API);
  u.search = new URLSearchParams({
    action: 'query',
    titles: title,
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: '1800',
    format: 'json',
  }).toString();
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  const d = await r.json();
  const p = Object.values(d.query.pages)[0];
  if (!p || p.missing !== undefined) throw new Error('missing: ' + title);
  return p.imageinfo[0];
}

await mkdir(origDir, { recursive: true });
await mkdir(outDir, { recursive: true });

const credits = [];
let totalBytes = 0;

for (const it of items) {
  const ii = await imageinfo(it.title);
  const m = ii.extmetadata || {};
  const url = ii.thumburl || ii.url;

  // Download high-res render into assets/originals/ (git-ignored).
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`download ${it.slug}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const origPath = join(origDir, `${it.slug}.jpg`);
  await writeFile(origPath, buf);

  // Convert → WebP, width 900, quality 80.
  const outPath = join(outDir, `${it.slug}.webp`);
  const info = await sharp(buf)
    .resize({ width: 900, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(outPath);
  totalBytes += info.size;

  const license = strip(m.LicenseShortName?.value) || 'Public domain';
  const licenseUrl = strip(m.LicenseUrl?.value);
  const attributionRequired = strip(m.AttributionRequired?.value) === 'true';
  credits.push({
    slug: it.slug,
    work: it.work,
    author: it.author,
    license,
    licenseUrl,
    source: ii.descriptionurl,
    attributionRequired,
  });
  console.log(
    `${it.slug.padEnd(13)} ${(info.size / 1024).toFixed(1).padStart(6)} KB  ${info.width}x${info.height}  ${license}`,
  );
}

console.log(`\nTOTAL webp: ${(totalBytes / 1024 / 1024).toFixed(2)} MB (${items.length} images)`);

// Emit credits.ts
const ts =
  `// AUTO-GENERATED by scripts/build-images.mjs — do not edit by hand.\n` +
  `// Attribution data for the "Об изображениях" screen and license compliance.\n\n` +
  `export type Credit = {\n` +
  `  slug: string;\n  work: string;\n  author: string;\n  license: string;\n` +
  `  licenseUrl: string;\n  source: string;\n  attributionRequired: boolean;\n};\n\n` +
  `export const credits: Credit[] = ${JSON.stringify(credits, null, 2)};\n\n` +
  `export const creditBySlug: Record<string, Credit> = Object.fromEntries(\n` +
  `  credits.map((c) => [c.slug, c]),\n);\n`;
await writeFile(join(root, 'src', 'data', 'credits.ts'), ts);
console.log('wrote src/data/credits.ts');

// Emit CREDITS.md
let md =
  `# Атрибуция изображений\n\n` +
  `Все файлы конвертированы в WebP (ширина 900px, качество 80) из оригиналов\n` +
  `Wikimedia Commons. Живопись — точные репродукции произведений в общественном\n` +
  `достоянии (PD-Art). Фотографии скульптур — только CC0 / PD / CC BY; лицензия\n` +
  `каждого снимка проверена по странице файла на Commons.\n\n` +
  `| Файл | Работа | Автор / фотограф | Лицензия | Источник |\n` +
  `|---|---|---|---|---|\n`;
for (const c of credits) {
  md += `| ${c.slug}.webp | ${c.work} | ${c.author} | ${c.license} | ${c.source} |\n`;
}
md +=
  `\n**Требуют указания автора (CC BY):** ` +
  (credits.filter((c) => c.attributionRequired).map((c) => c.work).join(', ') || '—') +
  `. Атрибуция продублирована в интерфейсе на экране «Об изображениях».\n`;
await writeFile(join(root, 'CREDITS.md'), md);
console.log('wrote CREDITS.md');
