# Ticket A — Nav, Hero, Footer, Floating contact (scenes E1, E2, E11, E12)

Read `docs/engineering/PLAN.md` (rules + SEO), `DESIGN.md`, `docs/engineering/MOTION.md`, `src/content/home.ts`, `docs/scrape/HOME.md`. Look at the screenshots in `docs/scrape/` for the current site.
Motion reference (techniques only, read-only): `/home/breezedev/portfoliobreeze/src/components/sections/` — `hero/hero-scene.tsx`, `site-nav/nav-bar.tsx`, `site-footer.tsx`.

**You own:** `src/components/sections/{site-nav,hero,site-footer,floating-contact}.tsx` and folders
`src/components/sections/{site-nav,hero,site-footer,floating-contact}/`.

- **SiteNav** (`<header>`, fixed top, z-50): left links `nav.left`, centered wordmark "ELLIS" (Montserrat 600, link to #top, `aria-label="ELLIS home"`), right links `nav.right` + a small "EN" pill (static). Mobile: wordmark + menu button opening a full-screen sheet (simple motion panel, focus-trapped enough to close on Esc, body scroll lock optional). Scene E2.
- **Hero**: `hero.image` full-bleed, `priority`, `sizes="100vw"`, dark bottom gradient for contrast. Copy centered: `<p class=eyebrow>` kicker (white), the page's only **`<h1>`** (`hero.h1`, font-display, uppercase OK, clamp 2.75–5.5rem, white), sub `<p>`, white pill CTA with ArrowRight. Scene E1 (curtain open + copy exit). Hero copy must be visible in server HTML.
- **SiteFooter** (`<footer>`, lime bg, ink text): big decorative "ELLIS" wordmark (aria-hidden), nav repeat, `<address>` with `site.address.full`, phone link, contact links, `site.copyright`. Scene E11 (sticky bottom reveal).
- **FloatingContact**: `site.contacts` as 4 circular buttons (lucide Phone, MessageCircle for LINE/WhatsApp with visible-to-SR labels from content, MapPin), `aria-label` = label. Scene E12.
