# Rajabov Sirojiddin — Kinematik shaxsiy sahifa

Cinematic dark editorial personal site in Uzbek. Two pages, static files only: no backend,
database or admin.

- **Bosh sahifa** (`index.html`): a full-screen film-poster hero. The red-lit portrait fades
  into black. "Yorugʻlik va *soya* orasidagi shaxsiy hikoya" sits on the left, and the name
  **RAJABOV** *Sirojiddin* is the dominant element across the bottom. Around it: frame corner
  marks, a live "KADR 01" timecode, drifting red and orange light, and film grain. Below the hero
  is a short closing scene with a link to the business card. The home portrait is the suit
  photo (`source/portrait-suit.webp`); the vizitka page uses the red-lit portrait.
- **Vizitka** (`contact.html`): a digital business card on a glowing dark panel next to the portrait.
  It has phone, Telegram and Instagram details with a copy-number button, three large action
  buttons (**Telefon qilish**, **Telegram**, **Instagram**) and **Kontaktni saqlash**, which
  downloads a `.vcf` contact file.

**Palette:** `#08090B` · `#121214` · `#B52B16` · `#E85B24` · `#F2C4A5` · `#D8B69A`
**Type:** Cormorant Garamond (headings) and Manrope (interface), both self-hosted.

## Contact details

All contact details live in **`site.config.js`** and are injected at build time:

| | |
|---|---|
| Telefon | +998 91 479 42 77 → `tel:+998914794277` |
| Telegram | @rajaboov_77 → https://t.me/rajaboov_77 |
| Instagram | @rajabovs.77 → https://www.instagram.com/rajabovs.77/ |

The vizitka page also has an **Instagram profile** block: profile photo, @rajabovs.77, name,
bio and the post/follower counts. The counts are a snapshot (02.12.2026) stored in
`site.config.js`, so update them by hand. The three post thumbnails are cut from
`source/instagram-screenshot.webp` by `npm run images`, and the profile photo comes from
`source/avatar-instagram.png`.

The downloadable contact file is `public/rajabov-sirojiddin.vcf`. Update it too if a number changes.
Set `url` in `site.config.js` to the final web address before publishing, so link previews work.

## Photo

`source/portrait-cinematic.webp` is the original photograph. `npm run images` produces resized
and cropped AVIF/WebP/JPEG versions plus the link-preview image, with metadata stripped. The photo
itself is never retouched; all cinematic grading on the site is done with CSS light overlays.

## Commands

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run build
```

```powershell
npm run preview
```

```powershell
npm run images
```

## Motion

- Cinematic image reveal: the photo fades up from black with a slight blur and zoom-out.
- Headline and name rise line by line; details fade in afterwards.
- Slow drifting red and orange light behind everything, plus a light sweep over the photo.
- Subtle parallax on the portrait (scroll, and pointer on desktop).
- Page transitions: in Chrome, Edge and Safari 18.2+ the portrait morphs between the pages.
  Other browsers get a dark fade.
- `prefers-reduced-motion` turns motion off.

## Deploy

`npm run build` produces a static `dist/` folder for any static host (Netlify, Vercel,
Cloudflare Pages, GitHub Pages…). Paths are relative.

Earlier design versions are kept in `archive/` (`v2-electric`, `v3-warm`).
