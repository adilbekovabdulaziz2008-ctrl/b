# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primarily **clients**: people who may want to reach Rajabov Sirojiddin. They usually arrive from a
shared link (Telegram, Instagram, a message) on a phone, look briefly, and decide whether and how to
get in touch.

## Product Purpose

A personal digital business card for Rajabov Sirojiddin. Its first job is a **beautiful personal
introduction**: the link should leave a strong, polished impression when shared. Its second job is to make
contacting him effortless (call, Telegram, Instagram, save contact).

Success: a visitor remembers the name and face, and can reach him in one tap.

## Positioning

The site is about the person, not a profession or company. It presents only his name, his own
photographs and his real contact channels, with nothing generic or borrowed.

## Operating Context

- Visitors mostly open the link on mobile phones from a messenger or Instagram; desktop is secondary.
- Contact actions hand off to native apps: phone dialer (`tel:`), Telegram, Instagram, and the
  phone's address book (`.vcf` download).

## Capabilities and Constraints

- Exactly two pages: **Bosh sahifa** (portrait + name) and **Vizitka** (contact card + Instagram profile).
- All visible text is in **Uzbek** (Latin script).
- Static site (Vite, vanilla JS/CSS). **No backend, database or admin panel.**
- Contact data lives in `site.config.js`; the downloadable contact is `public/rajabov-sirojiddin.vcf`.
- **Do not show a profession, job title or activity.** The user decided: name and contact only.
- Never invent biographical facts, achievements, testimonials or numbers.
- Instagram stats (posts/followers/following) are a manual snapshot from 02.12.2026 and go stale.

## Brand Commitments

- Name always written as **Rajabov Sirojiddin** (on posters: RAJABOV / Sirojiddin).
- **His photographs must never be altered**: no retouching, face changes or replacement. Only
  cropping/resizing, plus colour and light overlays layered in CSS on top of the untouched image.
- Contact details (must stay exact):
  - Phone: +998 91 479 42 77 → `tel:+998914794277`
  - Telegram: @rajaboov_77 → https://t.me/rajaboov_77
  - Instagram: @rajabovs.77 → https://www.instagram.com/rajabovs.77/
- Instagram bio, quoted as-is: "Believe in yourself."

## Evidence on Hand

- `source/portrait-cinematic.webp`: main portrait (red/purple lit), used on both pages.
- `source/portrait-original.jpg`: earlier portrait in a uniform (mirror selfie); currently unused.
- `source/avatar-instagram.png`: Instagram profile photo.
- `source/instagram-screenshot.webp`: Instagram profile screenshot; source of the three post thumbnails.
- No profession, biography, clients, testimonials or press exist. Future work must not fabricate them.

## Product Principles

1. The person comes first: his face and name lead every screen.
2. One tap to reach him: every contact channel is a working, obvious action, especially on phones.
3. Truth over filler: only real, user-provided content; leave gaps rather than invent.
4. Respect the photograph: present it, never modify it.
5. Mobile is the primary experience; desktop should feel equally considered.
