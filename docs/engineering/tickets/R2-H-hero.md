# Ticket R2-H — New hero scene: "Photo into logo" (replaces E1 curtain)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (CI palette), `docs/engineering/MOTION.md` (engine + fallbacks). Read-only: `src/app/**`, `src/content/**`, `src/components/shared/**`, `src/components/ui/**`, `public/**`. Motion: `motion/react`, motion values only, `useReducedMotion` + `< lg` fallbacks, no horizontal overflow at 360px. Checks: `npx tsc --noEmit`, `npx eslint <your files>`. Report as PLAN asks. Do not commit.

**You own:** `src/components/sections/hero.tsx`, `src/components/sections/hero/**` (you may delete `hero-scene.module.css`).

Why: the current curtain (inset clip-path opening) repeats the Store pill→full-bleed morph. Replace it.

**New scene E1 — "Photo into logo"** (lg + motion-safe; wrapper `h-[220svh]`, inner `sticky top-0 h-svh`, `bg-light-green`):
- **At rest (progress 0)** = what server HTML shows: full-bleed photo (`hero.image`), scrim, kicker / **h1** / sub / CTA centered in white — fully readable, no opacity 0.
- **0 → 0.3:** copy exits (y 0→-50px, opacity 1→0, blur 0→6px). Photo scale 1→1.06 (slow push-in).
- **0.25 → 0.85:** the photo is masked by the official ELLIS logo — CSS `mask-image: url(/images/brand/ellis-logo.svg)`,
  `mask-repeat: no-repeat`, `mask-position: center`, `mask-size` scrubbed from a huge value (logo so big the photo is
  effectively uncropped, e.g. `3600%`) down to `min(78vw, 1100px)` width. Drive it with a motion value → CSS variable
  (`--mask-size`), set both `mask-size` and `-webkit-mask-*`. Result: the photo shrinks *into* the ELLIS letters, sitting on light-green
  (CI logo pair: photo-in-logo on light-green).
  Tip: an ease-in curve on mask-size (e.g. map progress through `p => p*p` or a log scale) so the first part doesn't feel instant.
- **0.85 → 1:** a small deep-blue caption fades in under the logo: `hero.sub` (aria-hidden copy, the real one is above) — tracking 0.18em uppercase 12px.
  The logo-photo drifts up `y 0→-4svh`.
- Recommended already slides over with `-mt-[20svh]` — keep the wrapper height so the logo moment is fully visible before that (lead will tune).
- Mobile / reduced motion: static hero exactly like the "at rest" state (no mask).
- Keep: the page's only `<h1>`, `preload`/`priority` on the image, `sizes="100vw"`, CTA link.
