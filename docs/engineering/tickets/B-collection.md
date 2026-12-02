# Ticket B — Recommended collection rail + How it works (scenes E3, E4)

Read `docs/engineering/PLAN.md` (rules + SEO), `DESIGN.md`, `docs/engineering/MOTION.md`, `src/content/home.ts`, `docs/scrape/HOME.md`. Look at the screenshots in `docs/scrape/` for the current site.
Motion reference (techniques only, read-only): `/home/breezedev/portfoliobreeze/src/components/sections/` — `showcase/*` (pinned progress), `process/process-timeline.tsx` (line draw).

**You own:** `src/components/sections/{recommended,how-it-works}.tsx` and folders `src/components/sections/{recommended,how-it-works}/`.

- **Recommended** (`id=collection`): must slide over the pinned hero — outer section `relative z-10 bg-paper` with a negative top margin (start with `-mt-[80svh]`, note it in your report; lead tunes in QA). `SectionHeading` (eyebrow + h2), "See the full collection" link. Product card: `<article>` → link wrapping image (3:4, `sizes` ≈ 30vw lg / 78vw mobile), `<p class=eyebrow>` type, **`<h3>`** name (font-display ~1.25rem). Hover: image scale 1.04, underline on name. Scene E3.
- **HowItWorks** (`id=how-it-works`): `SectionHeading`, 4 steps as an `<ol>`; each step: number ("01"), icon (64px, alt ""), **`<h3>`** title, `<p>` body (normal case, stone). Scene E4.
