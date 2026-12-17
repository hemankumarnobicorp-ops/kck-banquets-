// Generates responsive AVIF/WebP/JPEG (or PNG for transparent art) from /assets
// into /public/images, plus a manifest at src/content/images.json.
// Run: npm run images
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets';
const OUT = 'public/images';
const MANIFEST = 'src/content/images.json';

// kind: photo (avif/webp/jpg, multiple widths) | art (webp/png, transparent) | mask (trimmed png used as CSS mask)
const config = {
  'banquet-hero': { kind: 'photo', widths: [640, 1024, 1366], quality: 72 },
  chef: { kind: 'photo', widths: [600, 1000, 1600] },
  'award-1': { kind: 'photo', widths: [480, 800, 1200] },
  'award-2': { kind: 'photo', widths: [480, 800, 1080] },
  'award-3': { kind: 'photo', widths: [480, 533] },
  'award-4': { kind: 'photo', widths: [480, 800, 1200] },
  'award-5': { kind: 'photo', widths: [480, 800] },
  'award-6': { kind: 'photo', widths: [480, 800, 1024] },
  'award-7': { kind: 'photo', widths: [480, 800] },
  'banquets-1': { kind: 'photo', widths: [480, 768] },
  'banquets-2': { kind: 'photo', widths: [480, 768] },
  'banquets-3': { kind: 'photo', widths: [480, 768] },
  'banquet-post-4': { kind: 'photo', widths: [600, 1000, 1600, 2000] },
  'banquets-post-5': { kind: 'photo', widths: [480, 800, 1080] },
  'banquets-post-6': { kind: 'photo', widths: [480, 800, 1080] },
  'banquets-7': { kind: 'photo', widths: [600, 1000, 1600, 2000] },
  'step-consultation': { kind: 'photo', widths: [480, 800, 1200] },
  'step-menu': { kind: 'photo', widths: [480, 800, 1200] },
  // KCK's own event photos (garden wedding, sadya service).
  'kck-sadya-hall': { kind: 'photo', widths: [480, 960] },
  'kck-sadya-guests': { kind: 'photo', widths: [480, 960] },
  'kck-cake-cutting': { kind: 'photo', widths: [480, 960] },
  'kck-sadya-service': { kind: 'photo', widths: [480, 960] },
  'kck-garden-buffet': { kind: 'photo', widths: [480, 960] },
  'kck-kathakali': { kind: 'photo', widths: [480, 960] },
  'kck-garden-lounge': { kind: 'photo', widths: [480, 960] },
  // Service cards: premium Pexels photos (free licence).
  'svc-buffet': { kind: 'photo', widths: [480, 800, 1200] },
  'svc-decor': { kind: 'photo', widths: [480, 800, 1200] },
  'svc-live': { kind: 'photo', widths: [480, 800, 1200] },
  'svc-drinks': { kind: 'photo', widths: [480, 800, 1200] },
  'svc-desserts': { kind: 'photo', widths: [480, 800, 1200] },
  'svc-service': { kind: 'photo', widths: [480, 800, 1200] },
  'step-venue': { kind: 'photo', widths: [480, 800, 1200] },
  'kck-logo': { kind: 'art', widths: [260, 517] },
  'kck-caterers-logo': { kind: 'art', widths: [160, 320, 480, 800], trim: true },
  'bridal-showers': { kind: 'art', widths: [171] },
  'corporate-parties': { kind: 'art', widths: [213] },
  'housewarming-parties': { kind: 'art', widths: [198] },
  'conde-nast-traveller': { kind: 'mask', widths: [360], trim: true },
  'epicurean-guild-award': { kind: 'mask', widths: [360], trim: true },
  'hospitality-award': { kind: 'mask', widths: [360], trim: true },
  'ndtv-award': { kind: 'mask', widths: [360], trim: true },
  'restaurant-award': { kind: 'mask', widths: [360], trim: true },
  'times-food-nightlife': { kind: 'mask', widths: [360], trim: true },
  'enquire-phone': { kind: 'art', widths: [141, 282] },
  // Gallery photos from the KCK Drive (banquet/ODC shoot and Onam press images).
  'event-guests-dining': { kind: 'photo', widths: [600, 1000, 1600] },
  'event-buffet-blue': { kind: 'photo', widths: [600, 1000, 1600] },
  'event-banquet-room': { kind: 'photo', widths: [600, 1000, 1600] },
  'event-long-table': { kind: 'photo', widths: [600, 1000, 1600] },
  'onam-sadya': { kind: 'photo', widths: [600, 1000, 1600] },
  'onam-sadya-spread': { kind: 'photo', widths: [600, 1000, 1600] },
  'onam-payasams': { kind: 'photo', widths: [600, 1000, 1600] },
  // About mosaic: small tiles cut from the client's collage, kept at their own size.
  'about-spread': { kind: 'photo', widths: [414] },
  'about-prawn': { kind: 'photo', widths: [336] },
  'about-dining': { kind: 'photo', widths: [443] },
  'about-hall': { kind: 'photo', widths: [157] },
  'about-biryani': { kind: 'photo', widths: [159] },
  'about-fishcurry': { kind: 'photo', widths: [167] },
  'about-beef': { kind: 'photo', widths: [155] },
};

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};

for (const file of fs.readdirSync(SRC)) {
  const name = path.parse(file).name;
  const cfg = config[name];
  if (!cfg) {
    console.warn('No config for', file);
    continue;
  }
  let base = sharp(path.join(SRC, file), { limitInputPixels: false }).rotate();
  if (cfg.trim) {
    const buf = await base.trim({ threshold: 1 }).png().toBuffer();
    base = sharp(buf);
  }
  const meta = await base.metadata();
  const widths = cfg.widths.filter((w) => w <= meta.width);
  if (!widths.length) widths.push(meta.width);
  const entry = { width: meta.width, height: meta.height, kind: cfg.kind, widths, formats: [] };

  for (const w of widths) {
    const resized = base.clone().resize({ width: w, withoutEnlargement: true });
    if (cfg.kind === 'photo') {
      const q = cfg.quality ?? 70;
      await resized.clone().avif({ quality: q - 22, effort: 5 }).toFile(`${OUT}/${name}-${w}.avif`);
      await resized.clone().webp({ quality: q + 4 }).toFile(`${OUT}/${name}-${w}.webp`);
      await resized.clone().jpeg({ quality: q + 6, mozjpeg: true }).toFile(`${OUT}/${name}-${w}.jpg`);
      entry.formats = ['avif', 'webp', 'jpg'];
    } else {
      await resized.clone().webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(`${OUT}/${name}-${w}.webp`);
      await resized.clone().png({ compressionLevel: 9, palette: cfg.kind !== 'art' || w < 300 }).toFile(`${OUT}/${name}-${w}.png`);
      entry.formats = ['webp', 'png'];
    }
  }
  manifest[name] = entry;
  console.log(name.padEnd(24), `${meta.width}x${meta.height}`, widths.join(','));
}

// Open Graph image
await sharp(path.join(SRC, 'banquet-hero.jpeg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile('public/og-image.jpg');
// Home-screen icon from the medallion logo
await sharp(path.join(SRC, 'kck-caterers-logo.png'), { limitInputPixels: false })
  .trim({ threshold: 1 })
  .resize(180, 180, { fit: 'contain', background: { r: 244, g: 234, b: 219, alpha: 1 } })
  .png()
  .toFile('public/kck-caterers-icon.png');

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log('Wrote', MANIFEST);
