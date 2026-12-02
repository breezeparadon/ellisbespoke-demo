# Ticket CI-1 — Apply the ELLIS CI palette + official logo across the page

Read `docs/engineering/PLAN.md` (rules), **`DESIGN.md` §1 (new CI palette — source of truth)**, and look at
`docs/design/ci-palette.png` (attached). Tokens already exist in `globals.css`:
`bg-/text-/border-` + `ink deep-blue light-green orange cream sand paper stone line`.
Official logo: `import { EllisLogo } from "@/components/shared/ellis-logo"` (`currentColor`, pass `className` for size/color).

**You own:** everything under `src/components/sections/**`. Read-only: `src/app/**`, `src/content/**`,
`src/components/shared/**`, `src/components/ui/**`. Do not change layout or motion logic — color/brand only,
except where a line below says otherwise.

Goal: the page reads as ELLIS — **deep-blue + light-green** signature, black type, orange as a rare spark,
cream as warm detail. Replace every remaining `petrol`/`lime` class with `deep-blue`/`light-green`.

1. **SiteNav**: replace the typed "ELLIS" with `EllisLogo` (h ≈ 22px desktop / 18px mobile, keep the link + aria-label on
   the link; set the SVG `aria-hidden` there). White over the hero, `text-deep-blue` once the nav is solid.
   Nav links ink; hover/active underline in orange (2px). Mobile menu: title = `EllisLogo` deep-blue; panel bg paper.
2. **Hero**: CTA pill stays white; hover → `bg-light-green text-deep-blue`.
3. **Recommended**: progress hairline fill → `orange`. Card type eyebrow → `text-deep-blue`.
4. **HowItWorks**: line + filled step circles → `deep-blue` (circle text light-green when filled).
5. **About**: big letters → `text-deep-blue`. Primary button: `bg-deep-blue text-paper`, hover `bg-ink`.
   Add a short orange rule (w-12 h-[2px]) above the tagline.
6. **Values**: band becomes **deep-blue**: section bg `bg-deep-blue`, h2 `text-light-green`, h3 `text-paper`,
   body `text-paper/75`, top border `border-paper/15`. Icons are black PNGs → `invert` (or `brightness-0 invert`)
   so they read white. (Lead will set the RevealStack slot to deep-blue.)
7. **Experience**: counter number `text-deep-blue`; active caption marker `border-orange`.
8. **Store**: address pill `bg-paper/10 border-cream/40`; buttons white → hover `bg-light-green text-deep-blue`.
9. **Community**: eyebrow "#ELLISWOMAN" `text-orange` (it is 12px uppercase — make it `text-sm font-semibold` so it
   counts as bold large-ish; acceptable as decorative label). Hover overlay `bg-deep-blue/70` with light-green text.
10. **Partners**: pause button border `border-deep-blue` text deep-blue.
11. **SiteFooter**: `bg-light-green text-deep-blue`; replace the typed giant "ELLIS" with `EllisLogo`
    (`w-full max-w-5xl mx-auto`, aria-hidden); borders `border-deep-blue/25`.
12. **FloatingContact**: buttons `bg-paper text-deep-blue border-line`; hover `bg-deep-blue text-light-green`.
    LINE and WhatsApp currently share one icon — give WhatsApp `Phone`-free distinct lucide icon
    (`MessageCircleMore` for LINE, `MessageCircle` for WhatsApp) so they differ.

Checks: `npx tsc --noEmit`, `npx eslint src/components/sections`, `grep -rn "petrol\|lime" src/components/sections` must be empty.
Report as the PLAN asks.
