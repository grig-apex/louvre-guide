// Research helper (NOT shipped). For each artwork, search Wikimedia Commons and
// print real candidate files with license / artist / dimensions so we can verify
// we picked the right work under an acceptable licence. No filename guessing.
//   node scripts/research-images.mjs
const UA = 'louvre-guide/1.0 (grigory@apexsd.co.uk)';
const API = 'https://commons.wikimedia.org/w/api.php';

const strip = (s) => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

const works = [
  // paintings (PD-Art expected)
  { key: 'monalisa', q: 'Mona Lisa Leonardo da Vinci Louvre painting' },
  { key: 'cana', q: 'Wedding at Cana Veronese Louvre painting' },
  { key: 'virgin-rocks', q: 'Virgin of the Rocks Leonardo Louvre painting' },
  { key: 'coronation', q: 'Coronation of Napoleon David Louvre painting' },
  { key: 'medusa', q: 'Raft of the Medusa Gericault Louvre painting' },
  { key: 'liberty', q: 'Liberty Leading the People Delacroix Louvre painting' },
  // sculptures / objects (need CC0/PD/CC BY on the PHOTO)
  { key: 'nike', q: 'Winged Victory of Samothrace Louvre sculpture' },
  { key: 'dying-slave', q: 'Dying Slave Michelangelo Louvre sculpture' },
  { key: 'canova', q: 'Psyche Revived by Cupid Kiss Canova Louvre sculpture' },
  { key: 'venus', q: 'Venus de Milo Louvre sculpture' },
  { key: 'sphinx', q: 'Great Sphinx of Tanis Louvre' },
  { key: 'scribe', q: 'Seated Scribe Louvre Egyptian statue' },
];

async function search(q) {
  const u = new URL(API);
  u.search = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: q,
    gsrnamespace: '6', // File:
    gsrlimit: '7',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
  }).toString();
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  const d = await r.json();
  const pages = d.query?.pages ? Object.values(d.query.pages) : [];
  pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  return pages;
}

for (const w of works) {
  console.log(`\n================ ${w.key} :: "${w.q}"`);
  try {
    const pages = await search(w.q);
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii) continue;
      const m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName?.value);
      const artist = strip(m.Artist?.value).slice(0, 90);
      console.log(
        `  [${ii.width}x${ii.height} ${ii.mime}] ${lic}\n     ${p.title}\n     artist: ${artist}`,
      );
    }
  } catch (e) {
    console.log('  ERROR', e.message);
  }
}
