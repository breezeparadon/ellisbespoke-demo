# Ticket C — About, Values, Experience (scenes E5, E6, E7)

Read `docs/engineering/PLAN.md` (rules + SEO), `DESIGN.md`, `docs/engineering/MOTION.md`, `src/content/home.ts`, `docs/scrape/HOME.md`. Look at the screenshots in `docs/scrape/` for the current site.
Motion reference (techniques only, read-only): `/home/breezedev/portfoliobreeze/src/components/sections/` — `wordmark/wordmark-text.tsx`, `about/about-motion.tsx` (word reveal), `services/service-stack.tsx` (sticky stack).

**You own:** `src/components/sections/{about,values,experience}.tsx` and folders `src/components/sections/{about,values,experience}/`.

- **About** (`id=about`): giant decorative wordmark (aria-hidden), `<p class=eyebrow>` tagline, **`<h2 id=about-title>`** heading, 2 body paragraphs (word reveal), "Read our story" link; collage image right (lg) / below (mobile); script PNG decorative strip. Scene E5.
- **Values** (`id=values`): band with gradient `from-paper to-sand`. h2 = `values.heading` (visually modest, ~1.75rem, centered). 3 items: icon (alt ""), **`<h3>`** title (Montserrat 600 uppercase tracking OK via class — still an h3), `<p>` body. Scene E6.
- **Experience** (`id=experience`): `SectionHeading`, 4 photo items; each caption is an **`<h3>`**. Scene E7 (sticky stack + counter on lg; 2×2 grid mobile).
