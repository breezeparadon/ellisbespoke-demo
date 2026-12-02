# MOTION.md — scroll choreography

Goal: the ELLIS home should feel like flipping through a **slow, scroll-scrubbed lookbook** —
photography is pinned, revealed and handed over, never "fade in when visible".
Techniques are taken from `/home/breezedev/portfoliobreeze` (read-only; see its
`docs/engineering/MOTION.md` and `src/components/sections/*`). Copy techniques only.

## Engine (same rules as portfoliobreeze)

- `motion/react`: `useScroll({ target, offset })` → `scrollYProgress` → `useTransform` → `style`
  on `motion.*`, or a CSS variable (`style={{ "--p": p }}`) used via `calc()`.
- Optional softening: `useSpring(p, { stiffness: 140, damping: 30, mass: 0.4 })`.
- Animate only `transform`, `opacity`, `clip-path`, `border-radius`, `filter: blur()` ≤ 10px.
  Never scrub width/height/top/left/margin. No `useState` per scroll frame.
- Non-scrubbed transitions: `ease-expo` = `cubic-bezier(0.16,1,0.3,1)`, 0.5–0.9s.
- Never set `scroll-padding` on `html` (native ViewTimeline treats it as a viewport inset → every
  `useScroll` progress is offset). Use `scroll-margin-top` on targets for anchor offsets.
- The **window** scrolls (unlike the live site's inner scroll div). Smooth wheel scrolling = Lenis (`components/shared/smooth-scroll.tsx`, lead-owned); the window still scrolls natively, so useScroll/sticky are unaffected. Never add `scroll-behavior: smooth`; for programmatic scrolls use `window.scrollTo` (Lenis syncs).
- Server HTML shows the final readable state for above-the-fold copy (no `opacity:0` hero h1).
- Section components stay Server Components; put motion in a thin `"use client"` child file in
  `sections/<name>/`.

## Fallbacks (mandatory)

- `useReducedMotion()` → no pin, no scrub: plain static layout, everything visible.
- `< lg` (1024px): pinned scenes become normal flow unless the scene says otherwise. No horizontal
  overflow at 360px.
- Sticky needs no `overflow: hidden` ancestor (use `overflow-x: clip`; `Section` already does).

## Scenes

| # | Scene | Ticket | Mechanics |
|---|---|---|---|
| E1 | **Hero curtain** | A | Wrapper `h-[180svh]`, inner `sticky top-0 h-svh`. Photo starts `clip-path: inset(12% 18% round 24px)` + `scale 1.12` and opens to `inset(0 round 0)` + `scale 1` over progress 0→0.45 (so the first scroll "opens the curtain"). Copy block: `y 0→-60px`, `opacity 1→0`, `blur 0→6px` over 0.45→0.9. On load (not scrubbed): h1 lines rise from `y 100%` inside `overflow-hidden` line masks, staggered 0.08s — server HTML still renders them in place (animate with `initial={false}` when reduced, or use CSS animation that ends at final state). Next section slides over: `Recommended` has `relative z-10 bg-paper -mt-[80svh]` (lead tunes in QA). |
| E2 | **Nav morph** | A | At top over hero: transparent, white text. After 80px: white bg + hairline, ink text (class transition 0.4s). Hide on scroll down / show on scroll up (`y -100%/0`, 0.3s). Logo letter-spacing tightens `0.3em → 0.04em` on the same switch. |
| E3 | **Collection rail** | B | lg+: wrapper height `≈ 300svh`, inner `sticky top-0 h-svh`; heading left column fixed, the 6 product cards on a horizontal track `x: 0 → -(trackWidth - viewport)` scrubbed. Cards: image `scale 1.08→1` as each enters (per-card progress from track x). Progress bar (hairline, `scaleX`) under the heading. < lg: native horizontal scroll-snap row (`snap-x`, cards 78vw). |
| E4 | **Steps line draw** | B | Hairline across the 4 steps `scaleX 0→1` (lg) / vertical `scaleY` (mobile), `offset ["start 75%","end 55%"]`. Each step number circle fills `ink` when the line passes it; icon + text `y 24→0, opacity 0.3→1` keyed to the same thresholds. |
| E5 | **About: wordmark + word reveal** | C | Huge "ELLIS" wordmark (aria-hidden) slides `x 8% → -8%` across the section pass; letters rise with stagger (portfoliobreeze S2). Body paragraphs: word-by-word opacity `0.15→1` (`offset ["start 80%","end 60%"]`). Collage image: `clip-path inset(0 0 100% 0) → inset(0)` reveal + parallax `y 60→-60px`. Script PNG drifts `x 0→-15%`. |
| E6 | **Values band** | C | Sand gradient band; three columns stagger in (`y 40→0, opacity 0→1`, 0.12s apart, once, `whileInView`). Icons draw-in feel: `scale 0.8→1` + rotate -6°→0. |
| E7 | **Experience: sticky stack of photos** | C | lg+: two columns. Left sticky: eyebrow + h2 + counter "01 / 04" + current caption (h3 list, active one ink, others stone). Right: 4 tall photos, each `sticky top-[10svh]` stacking on top of the previous; previous photo `scale → 0.92` and `opacity → 0.5` as the next arrives (portfoliobreeze S6). < lg: 2×2 grid with captions under images. |
| E8 | **Store: pill → full-bleed morph** | D | portfoliobreeze S10: in-store photo panel grows from a pill: `clip-path: inset(calc((1-p)*30%) calc((1-p)*28%) round calc(999px*(1-p) + 0px*p))`, `offset ["start end","start 15%"]`. Content (eyebrow, h2, address, buttons) fades/unblurs when p > 0.6. Photo itself counter-scales `1.2→1`. |
| E9 | **#ELLISWOMAN parallax columns** | D | 4 Instagram tiles in 4 columns (2 on mobile); columns 2 and 4 move `y 80→-80px`, 1 and 3 `y -40→40px` across the section. Hover: image `scale 1.04`, overlay "View on Instagram". |
| E10 | **Partners marquee** | D | Magic UI `Marquee` (40s) of 11 logos, grayscale + `mix-blend-multiply`; extra scrubbed `x ±60px` by section progress. Pause on hover. |
| E11 | **Footer reveal** | A | Footer `sticky bottom-0 z-0`; `main` gets `relative z-10 bg-paper` so the lime footer is uncovered at the end. Footer contains wordmark, nav repeat, address, contact links, copyright. |
| E12 | **Floating contact** | A | 4 circular buttons bottom-right (Phone, LINE, WhatsApp, Map). Collapsed to one "Contact" pill on mobile that expands (non-scrubbed, 0.35s). Appear after hero (`opacity/y` when scrollY > 60svh). |

## Acceptance

- 1440×900 top→bottom: every scene progresses continuously with the wheel; no pop-in except E2/E12.
- No horizontal scrollbar at 360 / 390 / 768 / 1366 / 1440.
- Anchors `#collection #how-it-works #about #experience #store` land correctly under the nav.
- Reduced motion → static, fully readable page.
