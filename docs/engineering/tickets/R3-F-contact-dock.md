# Ticket R3-F — Redesign the floating contact (E12)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (CI palette), `docs/engineering/MOTION.md` (engine + fallbacks).
Read-only: `src/app/**`, `src/content/**`, `src/components/shared/**`, `src/components/ui/**`, `package.json`.
Checks: `npx tsc --noEmit`, `npx eslint src/components/sections/floating-contact*`. Report as PLAN asks. Do not commit.

**You own:** `src/components/sections/floating-contact.tsx`, `src/components/sections/floating-contact/**`.

## Problem (user feedback)
Four separate white circles with thin generic icons — LINE and WhatsApp both look like "a chat bubble", nothing
says ELLIS, and the stack feels like a default widget.

## New design — "ELLIS contact dock"

**Desktop (lg+)** — one object, not four:
- A single vertical **capsule** fixed bottom-right (`right-6 bottom-6`): `bg-deep-blue`, `rounded-full`, `p-1.5`,
  soft shadow `shadow-[0_18px_40px_-18px_rgb(20_20_20/0.55)]`, items separated by 1px `bg-light-green/15` hairlines (inset 10px).
- Each item: 48px round button, icon 20px in `text-light-green`.
  Icons: Phone → lucide `Phone`; LINE → `SiLine`; WhatsApp → `SiWhatsapp` (both from `@icons-pack/react-simple-icons`,
  already installed, pass `size={20}` + `color="currentColor"`); Map → lucide `MapPin`.
- Hover/focus-visible on an item: circle fills `bg-light-green`, icon turns `text-deep-blue`, and a **label chip** slides out to the
  left of the capsule (absolute, `right-full mr-3`, vertically centered on that item): `bg-paper text-deep-blue`, 13px 600,
  `rounded-full px-4 py-2`, shadow-sm, text = the contact's `label` from `site.contacts`
  (e.g. "Call 087-694-4999", "LINE @ellisth"). Chip motion: `x 8→0, opacity 0→1`, 0.25s ease-expo; it is
  `aria-hidden` (the link already has `aria-label`).
- Top of the capsule: a tiny 6px `bg-orange` dot with a soft pulse (opacity 1→0.4, 2.4s loop, disabled under reduced motion)
  — the single orange spark on screen, reads as "we're available".
- Appears after the hero (keep the existing 60svh threshold logic): capsule `y 24→0, opacity 0→1`, then items stagger in 0.05s.

**Mobile (< lg)** — one trigger, fan-out:
- Collapsed: a single 56px round `bg-deep-blue` button with `MessageCircleMore` icon in light-green, `aria-expanded`,
  label "Contact" for screen readers (visually hidden).
- Open: the four items fan **upward** above it (stagger 0.04s, `y 12→0, opacity 0→1`), each = round 48px deep-blue button +
  its label chip permanently visible on the left (same chip style). Trigger icon rotates/morphs to `X` (lucide).
  Tap outside or Esc closes; focus returns to the trigger.
- Keep safe-area insets.

**Keep:** links (`tel:`, LINE, WhatsApp, Maps — `target=_blank rel=noopener` except tel), `aria-label`s, `inert` when hidden,
Esc handling, reduced motion = no slide/stagger/pulse (instant show/hide).
No hex; tokens only. No horizontal overflow at 360px; chips must not go off-screen.
