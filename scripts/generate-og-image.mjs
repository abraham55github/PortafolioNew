// Generates the social share image (public/og-image.jpg, 1200x630) and the
// Apple touch icon (public/apple-touch-icon.png, 180x180, from public/favicon.svg).
// Run: node scripts/generate-og-image.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

const WIDTH = 1200;
const HEIGHT = 630;
const BG = '#0b3c49';
const ACCENT = '#69932e';
const FONT = 'Arial, Helvetica, sans-serif';

// Photo frame (right side), with a green accent block offset behind it,
// mirroring the hero section on the site.
const PHOTO = { x: 770, y: 95, w: 340, h: 420, r: 28 };
const ACCENT_OFFSET = 18;

async function generateOgImage() {
  const roundedMask = Buffer.from(
    `<svg width="${PHOTO.w}" height="${PHOTO.h}"><rect width="${PHOTO.w}" height="${PHOTO.h}" rx="${PHOTO.r}" fill="#fff"/></svg>`
  );
  const photo = await sharp(join(publicDir, 'img', 'sacofoto1r1.webp'))
    .resize(PHOTO.w, PHOTO.h, { fit: 'cover', position: 'top' })
    .composite([{ input: roundedMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const overlay = Buffer.from(`<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <rect x="${PHOTO.x + ACCENT_OFFSET}" y="${PHOTO.y + ACCENT_OFFSET}" width="${PHOTO.w}" height="${PHOTO.h}" rx="${PHOTO.r}" fill="${ACCENT}"/>
  <rect x="80" y="150" width="72" height="8" rx="4" fill="${ACCENT}"/>
  <text x="80" y="250" font-family="${FONT}" font-size="76" font-weight="700" fill="#ffffff">Abraham Otero</text>
  <text x="80" y="325" font-family="${FONT}" font-size="46" font-weight="700" fill="${ACCENT}">Desarrollador full-stack</text>
  <text x="80" y="395" font-family="${FONT}" font-size="30" fill="#ffffff" fill-opacity="0.85">Java · Quarkus · Spring Boot · Angular · AWS</text>
  <text x="80" y="520" font-family="${FONT}" font-size="34" font-weight="700" fill="#ffffff">aotero<tspan fill="${ACCENT}">.dev</tspan></text>
</svg>`);

  await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: BG } })
    .composite([
      { input: overlay, top: 0, left: 0 },
      { input: photo, top: PHOTO.y, left: PHOTO.x },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(join(publicDir, 'og-image.jpg'));
  console.log('✓ public/og-image.jpg (1200x630)');
}

async function generateAppleTouchIcon() {
  const svg = readFileSync(join(publicDir, 'favicon.svg'));
  const icon = await sharp(svg, { density: 300 }).resize(140, 140).png().toBuffer();
  // Opaque white square background with padding: iOS ignores transparency.
  await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
    .composite([{ input: icon, top: 20, left: 20 }])
    .png()
    .toFile(join(publicDir, 'apple-touch-icon.png'));
  console.log('✓ public/apple-touch-icon.png (180x180)');
}

await generateOgImage();
await generateAppleTouchIcon();
