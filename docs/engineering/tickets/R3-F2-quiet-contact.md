# Ticket R3-F2 — Quieter floating contact: one button that expands

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (CI palette), `docs/engineering/MOTION.md` (engine + fallbacks).
Read-only: everything outside your files. Checks: `npx tsc --noEmit`, `npx eslint src/components/sections/floating-contact*`.
Report as PLAN asks. Do not commit.

**You own:** `src/components/sections/floating-contact.tsx`, `src/components/sections/floating-contact/**`
(rewrite the current deep-blue capsule; delete files you no longer need).

## Why
User feedback: the deep-blue capsule with the orange dot is too prominent. They chose: **one quiet button that expands**.

## Design (same on desktop and mobile)

**Collapsed** — bottom-right (`right-5 bottom-5`, safe-area insets kept):
- One 48px circle: `bg-paper border border-line text-deep-blue shadow-[0_8px_24px_-12px_rgb(20_20_20/0.35)]`,
  icon lucide `MessageCircleMore` 20px (stroke 1.75). Accessible name "Contact" (visually hidden), `aria-expanded`, `aria-controls`.
- Hover: border → `border-deep-blue`. No fill, **no orange dot**, no pulse.
- Appears after the hero (keep the 60svh threshold): `opacity 0→1, y 8→0`, 0.3s.

**Open** (click/tap toggles; on hover-capable pointers also open on hover with ~120ms close delay so moving into the panel works):
- A small card above the trigger, right-aligned (`bottom-full mb-3`, `w-60`): `bg-paper border border-line rounded-2xl p-1.5`
  + the same soft shadow. Origin bottom-right: `scale 0.96→1, opacity 0→1, y 6→0`, 0.25s ease-expo.
- 4 rows, each a full-width link `min-h-11 rounded-xl px-3 flex items-center gap-3`:
  icon 18px `text-deep-blue` (lucide `Phone`; `SiLine`; `SiWhatsapp` from `@icons-pack/react-simple-icons` with `size={18} color="currentColor"`;
  lucide `MapPin`) + label text from `site.contacts[].label` in `text-ink text-sm`.
  Row hover/focus-visible: `bg-sand`. Hairline `border-line` between rows optional (prefer none — spacing only).
  Rows stagger `opacity/y 4→0`, 0.03s apart.
- Trigger icon crossfades/rotates to lucide `X` while open.
- Close on: click outside, Esc (focus returns to trigger), selecting a link, scrolling back above the threshold.
- Links: `tel:` same tab; LINE / WhatsApp / Maps `target=_blank rel=noopener`.

**Constraints:** tokens only (paper, line, deep-blue, ink, sand), no deep-blue/light-green fills, no orange.
Reduced motion: no scale/stagger (instant). `inert` when hidden. Card must fit at 360px (w-60 at right-5 is fine).
