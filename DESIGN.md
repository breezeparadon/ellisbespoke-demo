---
name: ELLIS — motion concept
description: Quiet, editorial luxury tailoring. White space, serif display, photography does the talking; motion is slow, scrubbed and confident.
---

# DESIGN.md — ELLIS home (motion concept)

Brand tokens are taken from the live site (see `docs/scrape/HOME.md`). Motion techniques come from
`~/portfoliobreeze` (read-only reference) — never its colors, fonts, layout or copy.

## 1. Color (tokens in `src/app/globals.css` — never hard-code hex in components)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FFFFFF` | page background |
| `ink` | `#141414` | headings, body, primary buttons (white text 18:1) |
| `stone` | `#5F5F5F` | secondary text (6.4:1 on white — darker than the site's #696969 for AA at 12px) |
| `line` | `#E6E3DE` | hairlines, card borders |
| `sand` | `#EFE6D6` | values band gradient end, image placeholders |
| `petrol` | `#2D4956` | accent: links hover, step numbers, focus ring |
| `lime` | `#D5E387` | footer bar + one highlight per screen max (ink text on it) |

Photos sit on `sand` while loading. Text over photos: white + `bg-ink/35` scrim or bottom gradient.

## 2. Typography

- Display: **DM Serif Text** 400 (`font-display`). H1 clamp(2.75rem, 6vw, 5.5rem), H2 clamp(2rem, 3.6vw, 3.25rem), tracking -0.01em. Uppercase only for H1 kicker-sized words; H2s are sentence case.
- Text: **Montserrat** (`font-sans`) 300/400/500/600. Body 15–16px/1.7. Eyebrows 12px 500 uppercase tracking 0.18em `stone`.
- Wordmark "ELLIS": Montserrat 600, tracking 0.04em, huge (clamp 6rem–18vw) — decorative only.

## 3. Layout

- `container-page`: max-w 1320px, px 20px (mobile) / 40px (lg).
- Sections: py 96px desktop / 64px mobile. Full-bleed photos break the container.
- Radius: 0 for photos (editorial), 999px for buttons, 8px for product cards.
- Buttons: `ink` pill (white text) or white pill on photos; arrow icon (`ArrowRight` lucide) nudges 4px on hover.

## 4. Imagery

- next/image everywhere, `sizes` required. Hero `priority`. Product images 1292×1709 (3:4).
- Partner logos are JPG-on-white PNGs → show with `mix-blend-multiply` grayscale, color on hover.

## 5. Accessibility / SEO

- One `<h1>` (hero). Every section has an `<h2>`; cards/steps use `<h3>`. Eyebrows are `<p>`.
- Landmarks: `<header>` nav, `<main>`, `<footer>`; address in `<address>`.
- Focus ring 2px `petrol` offset 2px. Reduced motion → static page (see MOTION.md).
- Contrast AA everywhere, including text over photos.
