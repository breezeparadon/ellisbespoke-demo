# Ticket R2-P — Instagram chips + two-row partner marquee

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (CI palette), `docs/engineering/MOTION.md` (engine + fallbacks). Read-only: `src/app/**`, `src/content/**`, `src/components/shared/**`, `src/components/ui/**`, `public/**`. Motion: `motion/react`, motion values only, `useReducedMotion` + `< lg` fallbacks, no horizontal overflow at 360px. Checks: `npx tsc --noEmit`, `npx eslint <your files>`. Report as PLAN asks. Do not commit.

**You own:** `src/components/sections/community.tsx`, `src/components/sections/community/**`, `src/components/sections/partners.tsx`, `src/components/sections/partners/**`.

**A. #ELLISWOMAN tiles**
- Remove the hover overlay / "View on Instagram" text entirely.
- Always-visible chip on every tile, top-left inset 12px: pill `bg-paper/90 backdrop-blur-sm text-deep-blue`, 12px 600,
  `InstagramIcon` (`import { InstagramIcon } from "@/components/shared/instagram-icon"`, size-4) + `community.chip` text.
  Chip is decorative inside the link (link keeps its `aria-label`, opens IG in a new tab — unchanged).
- Hover/focus: image `scale 1.04` only, chip `bg-light-green`. Keep the parallax columns.

**B. Our fabric partners**
- Two marquee rows: row 1 = logos 1–6, row 2 = logos 7–11 (split `partners.logos`). Row 1 moves left, row 2 **reverse** (Magic UI
  `Marquee reverse`), different durations (40s / 48s) so they don't sync. Keep the scrubbed extra drift, opposite per row.
- Logos bigger: each logo **150px wide** (`w-[150px] h-auto`, images are 400×300 so ≈112px tall), gap ~40px on lg / 24px mobile;
  mobile width 110px.
- Keep grayscale + multiply, hover to color; pause on hover; keep the keyboard pause button (one button pauses both rows).
- Reduced motion: two static centered wrapping rows.
