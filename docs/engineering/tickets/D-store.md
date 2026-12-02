# Ticket D — Store, #ELLISWOMAN, Partners (scenes E8, E9, E10)

Read `docs/engineering/PLAN.md` (rules + SEO), `DESIGN.md`, `docs/engineering/MOTION.md`, `src/content/home.ts`, `docs/scrape/HOME.md`. Look at the screenshots in `docs/scrape/` for the current site.
Motion reference (techniques only, read-only): `/home/breezedev/portfoliobreeze/src/components/sections/` — `contact/contact-scene.tsx` (clip-path morph), `../ui` Marquee usage in `tech-marquee.tsx`.

**You own:** `src/components/sections/{store,community,partners}.tsx` and folders `src/components/sections/{store,community,partners}/`.

- **Store** (`id=store`): full-bleed in-store photo panel (`sizes="100vw"`) with scrim; centered: `<p class=eyebrow>` (white), **`<h2>`** (white), `<address>` pill with `site.address.full` (import `site`), the two `store.actions` as white pills (Get directions opens new tab). Scene E8.
- **Community** (`id=elliswoman`): eyebrow "#ELLISWOMAN", **`<h2>`**, body `<p>`; 4 Instagram tiles (`<a target=_blank rel=noopener>` with `aria-label` "View on Instagram — look N" built from image alt), 2:3 images. Scene E9.
- **Partners** (`id=partners`): h2 (centered, ~1.75rem), Magic UI `Marquee` of logos (height ~72px, `mix-blend-multiply grayscale hover:grayscale-0`). Scene E10.
