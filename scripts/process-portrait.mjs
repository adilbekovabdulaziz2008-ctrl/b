// Generates every image the site uses: source/portrait-suit.webp (home hero) and
// source/portrait-cinematic.webp (business card, link preview).
// The photograph is only resized/cropped — never retouched. All cinematic
// grading on the site is done with CSS overlays on top of the untouched image.
// Metadata is stripped from every output.   Run:  npm run images

import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "source/portrait-cinematic.webp";
const OUT = "public/img";
await mkdir(OUT, { recursive: true });

const meta = await sharp(SRC).metadata();
const k = Math.min(meta.width / 1500, meta.height / 2000); // crops are tuned for 1500×2000
const box = (b) => Object.fromEntries(Object.entries(b).map(([key, v]) => [key, Math.round(v * k)]));

async function variants(name, pipeline, widths) {
  for (const w of widths) {
    const img = pipeline().resize({ width: w });
    await img.clone().avif({ quality: 56, effort: 6 }).toFile(`${OUT}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 82 }).toFile(`${OUT}/${name}-${w}.webp`);
    await img.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(`${OUT}/${name}-${w}.jpg`);
  }
}

// Home page hero: the suit portrait (mirror selfie), cropped above the gold mirror frame.
// Quality is lifted only with global, gentle processing (high-quality resampling, slight
// contrast, fine sharpening) — no retouching of the face or body.
const SUIT = "source/portrait-suit.webp";
const suitMeta = await sharp(SUIT).metadata();
const ks = Math.min(suitMeta.width / 1500, suitMeta.height / 2000);
const sBox = Object.fromEntries(Object.entries({ left: 0, top: 0, width: 1500, height: 1400 }).map(([key, v]) => [key, Math.round(v * ks)]));
for (const w of [640, 1000, 1500]) {
  const img = sharp(SUIT)
    .rotate()
    .extract(sBox)
    .resize({ width: w, kernel: "lanczos3" })
    .linear(1.06, -5)
    .sharpen({ sigma: w >= 1500 ? 0.6 : 0.8, m1: 0.6, m2: 1.6 });
  await img.clone().avif({ quality: 62, effort: 6 }).toFile(`${OUT}/hero-${w}.avif`);
  await img.clone().webp({ quality: 88 }).toFile(`${OUT}/hero-${w}.webp`);
  await img.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(`${OUT}/hero-${w}.jpg`);
}
// Upper-body crop (4:5) for the business card
await variants("card", () => sharp(SRC).rotate().extract(box({ left: 380, top: 560, width: 1040, height: 1300 })), [480, 800]);

// Instagram profile photo (source is a 512×512 squircle export — trim the corners)
for (const w of [160, 320]) {
  const img = sharp("source/avatar-instagram.png").extract({ left: 40, top: 40, width: 432, height: 432 }).resize(w, w);
  await img.clone().webp({ quality: 84 }).toFile(`${OUT}/avatar-${w}.webp`);
  await img.clone().jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/avatar-${w}.jpg`);
}

// Latest Instagram posts, cut from the profile screenshot (1920×1080)
const posts = [247, 599, 951];
for (const [i, left] of posts.entries()) {
  const img = sharp("source/instagram-screenshot.webp").extract({ left, top: 531, width: 349, height: 466 });
  await img.clone().webp({ quality: 86 }).toFile(`${OUT}/post-${i + 1}.webp`);
  await img.clone().jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/post-${i + 1}.jpg`);
}

// Open Graph image
const photo = await sharp(SRC).rotate().extract(box({ left: 300, top: 560, width: 1200, height: 1260 })).resize(600, 630).toBuffer();
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="f" x1="0" x2="1"><stop offset="0.5" stop-color="#08090B"/><stop offset="0.72" stop-color="#08090B" stop-opacity="0"/></linearGradient>
    <radialGradient id="g" cx="0.15" cy="0.9" r="0.7"><stop offset="0" stop-color="#B52B16" stop-opacity="0.55"/><stop offset="1" stop-color="#B52B16" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#f)"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="64" y="110" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="18" letter-spacing="6" fill="#D8B69A">RAQAMLI VIZITKA</text>
  <text x="58" y="420" font-family="Georgia, 'Times New Roman', serif" font-size="118" letter-spacing="4" fill="#F2C4A5">RAJABOV</text>
  <text x="120" y="530" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="104" fill="#E85B24">Sirojiddin</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#08090B" } })
  .composite([{ input: photo, left: 600, top: 0 }, { input: shade, left: 0, top: 0 }])
  .jpeg({ quality: 86 })
  .toFile(`${OUT}/og.jpg`);

console.log("images written to", OUT);
