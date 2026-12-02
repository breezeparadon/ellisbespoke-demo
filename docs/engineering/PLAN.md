# Build plan — roles, ownership, rules

**Lead engineer:** Claude Code — scrape, content/SEO contract, tokens, tickets, review, checks, browser QA.
**Builders:** Codex agents — one ticket each, exclusive file ownership, each in its own git worktree.

Sources of truth (read before coding):
1. `AGENTS.md` — Next.js **16**: APIs differ from older versions. Check `node_modules/next/dist/docs/`.
2. `DESIGN.md` — tokens, type, layout, a11y/SEO rules.
3. `docs/engineering/MOTION.md` — scroll scenes (your ticket names which).
4. `src/content/home.ts` — ALL copy, image paths/sizes/alt, and the heading outline. Read-only.
5. `docs/scrape/HOME.md` + `docs/scrape/*.jpg` — what the live site looks like today.

## Architecture

```
src/app/layout.tsx, page.tsx, globals.css         lead
src/content/home.ts                               lead (copy + SEO outline)
src/components/shared/{section,section-heading,json-ld}.tsx   lead
src/components/ui/{button,marquee,blur-fade}.tsx  vendor (shadcn / Magic UI)
src/components/sections/<name>.tsx                one per section, ticket-owned (currently stubs)
src/components/sections/<name>/*                  that section's client/motion helpers
```

| # | File | Export | id | Ticket |
|---|---|---|---|---|
| — | `site-nav.tsx` | `SiteNav` | — | A |
| 1 | `hero.tsx` | `Hero` | `top` | A |
| 2 | `recommended.tsx` | `Recommended` | `collection` | B |
| 3 | `how-it-works.tsx` | `HowItWorks` | `how-it-works` | B |
| 4 | `about.tsx` | `About` | `about` | C |
| 5 | `values.tsx` | `Values` | `values` | C |
| 6 | `experience.tsx` | `Experience` | `experience` | C |
| 7 | `store.tsx` | `Store` | `store` | D |
| 8 | `community.tsx` | `Community` | `elliswoman` | D |
| 9 | `partners.tsx` | `Partners` | `partners` | D |
| — | `site-footer.tsx` | `SiteFooter` | — | A |
| — | `floating-contact.tsx` | `FloatingContact` | — | A |

`page.tsx` already wraps sections in `<main className="relative z-10 bg-paper">` (for the footer reveal).

## SEO rules (the live site has 13 × h1 — this is the fix)

- Exactly **one `<h1>`** = `hero.h1`. Each section: `<section id aria-labelledby="<id>-title">` with one
  `<h2 id="<id>-title">` (use `SectionHeading` or same markup). Products, steps, values, experience
  captions = `<h3>`. Eyebrows/kickers/taglines = `<p>`. Wordmarks/decorative script = `aria-hidden`.
- Images: `next/image` with the `alt`, `width`, `height` from content; `sizes` always; decorative → `alt=""`.
- Links: real `<a>`/`next/link`; external links `rel="noopener"` + `target="_blank"` only for Instagram/LINE/WhatsApp/Maps.
- Address in `<address>`; phone as `tel:` link.

## Rules for every builder

1. Touch **only** files listed in your ticket. Anything else → "Requests for lead" in your report.
2. **No network:** no `npm install`. Available: next 16, react 19, tailwind v4, `motion/react`, radix-ui,
   lucide-react, `@/components/ui/{button,marquee,blur-fade}`, `cn` from `@/lib/utils`.
3. **Do not run `next build` / `next dev`** (dev server is Docker on :3500; the lead does browser QA).
   Verify with `npx tsc --noEmit`, `npx eslint <your files>`. Other agents work in parallel.
4. Server Components by default; `"use client"` only in small helpers under `sections/<name>/`.
5. Every visible string from `@/content/home` — no hard-coded copy.
6. Tokens only (`bg-paper text-ink text-stone border-line bg-sand text-petrol bg-lime`, `font-display`,
   `eyebrow`, `container-page`) — no hex, no default palette (`gray-*` …).
7. Motion per MOTION.md: transform/opacity/clip-path only, motion values not state, reduced-motion fallback,
   `< lg` fallback, no horizontal overflow at 360px.
8. Finish with a short report: files changed, checks + results, deviations, requests for lead.
