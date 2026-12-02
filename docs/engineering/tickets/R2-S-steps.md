# Ticket R2-S — How it works "stitch line" + center the About script strip

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (CI palette), `docs/engineering/MOTION.md` (engine + fallbacks). Read-only: `src/app/**`, `src/content/**`, `src/components/shared/**`, `src/components/ui/**`, `public/**`. Motion: `motion/react`, motion values only, `useReducedMotion` + `< lg` fallbacks, no horizontal overflow at 360px. Checks: `npx tsc --noEmit`, `npx eslint <your files>`. Report as PLAN asks. Do not commit.
Look at the current page via the code; the user feedback was: *the step numbers in circles on a line make the content look off-center; want a new effect.*

**You own:** `src/components/sections/how-it-works.tsx`, `src/components/sections/how-it-works/**`, and **only the script strip** in
`src/components/sections/about/about-scene.tsx` (lines around `--script-x`; do not touch other About motion).

**A. How it works — new scene E4 "Stitch line"** (tailoring motif):
- Remove the numbered circles + straight line. 4 columns on lg (2×2 on md, 1 col mobile), **every column center-aligned**:
  icon badge (72px circle `bg-light-green`, icon 40px centered) → small eyebrow `Step 1` … (`text-orange`, 12px uppercase tracking, it is
  decorative so it may be a `<p>`) → **`<h3>`** title → body `<p>` (`text-stone`, max-w-[30ch] mx-auto).
- Behind the badges (lg): one SVG path, a gentle wave passing through the 4 badge centers, drawn as a **stitch**:
  `stroke: deep-blue`, `stroke-dasharray: 10 8`, `stroke-linecap: round`, width 2. Draw it with scroll: animate a mask/clip or use
  motion's `pathLength` on a *solid* copy used as an SVG `<mask>` over the dashed path (pathLength on a dashed stroke breaks the dashes).
  Offset `["start 75%", "end 55%"]`. A small "needle" dot (`bg-orange`, 8px) rides the end of the drawn line (use `getPointAtLength` once on
  resize → map progress to x/y, or `offset-path`).
- Each badge pops when the stitch reaches it: `scale 0.85→1`, icon `rotate -8°→0`, title/body `y 16→0 opacity 0.35→1`.
- Mobile: vertical stitch line down the center between stacked steps (simple dashed border, `scaleY` reveal), still centered text.
- Reduced motion: all drawn/visible.
- Section heading stays left? **No — center the `SectionHeading`** (`align="center"`) to match the centered columns.

**B. About script strip** ("Empowering Every Woman's Journey" PNG): currently hugs the left. Center it:
`mx-auto w-full max-w-5xl` (image `w-full h-auto`), and make the drift symmetric `x: 6% → -6%` instead of `0% → -15%`.
Keep `pointer-events-none` and aria-hidden/alt="".
