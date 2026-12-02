---
name: ELLIS — motion concept
description: Quiet, editorial luxury tailoring. White space, serif display, photography does the talking; motion is slow, scrubbed and confident.
---

# DESIGN.md — ELLIS home (motion concept)

Brand tokens are taken from the live site (see `docs/scrape/HOME.md`). Motion techniques come from
`~/portfoliobreeze` (read-only reference) — never its colors, fonts, layout or copy.

## 1. Color — ELLIS CI (source: `docs/design/ci-palette.png`)

Tokens in `src/app/globals.css`. Never hard-code hex. Only these five brand colors + neutrals.

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `ink` | `#141414` | Black — body text, primary buttons | 18:1 on white |
| `deep-blue` | `#2D4956` | **Brand primary** — logo, dark bands, links, focus | 9.6:1 on white · 6.9:1 with light-green |
| `light-green` | `#D5E387` | **Brand secondary** — logo pair, footer, highlights on deep-blue | use deep-blue/ink text on it |
| `orange` | `#E94524` | Vivid accent — progress bars, active markers, one CTA hover, tiny badges | 3.9:1 on white → graphics or ≥24px text only |
| `cream` | `#F1CDB1` | Warm accent — thin rules, chips, tints | text on it: ink / deep-blue |
| `paper` | `#FFFFFF` | page | — |
| `stone` / `line` | `#5F5F5F` / `#E6E3DE` | neutrals: secondary text, hairlines | — |
| `sand` | cream 30% tint | image placeholders, soft bands | — |

**Logo pairs (from CI):** `EllisLogo` (`src/components/shared/ellis-logo.tsx`, official SVG) is
deep-blue on light-green, or light-green on deep-blue. On photos: white. On paper: deep-blue (or ink).
Never orange or cream logos. The signature combo for the page = **deep-blue + light-green**;
orange appears at most once per screen as an accent.

`petrol` / `lime` are legacy aliases of deep-blue / light-green.

## 2. Typography

- Display: **DM Serif Text** 400 (`font-display`). H1 clamp(2.75rem, 6vw, 5.5rem), H2 clamp(2rem, 3.6vw, 3.25rem), tracking -0.01em. Uppercase only for H1 kicker-sized words; H2s are sentence case.
- Text: **Montserrat** (`font-sans`) 300/400/500/600. Body 15–16px/1.7. Eyebrows 12px 500 uppercase tracking 0.18em `stone`.
- Wordmark "ELLIS": always the official SVG `EllisLogo`, never typed text in a font (exception: the About per-letter rise may keep Montserrat letters, colored deep-blue). Decorative copies are aria-hidden.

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
