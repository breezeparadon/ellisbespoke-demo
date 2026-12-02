"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";

const QUERY = "(min-width: 64rem) and (min-height: 44rem)";

/**
 * Mid-page "footer reveal": `children` (top sheet) scrolls away and uncovers `under`,
 * which waits underneath with `sticky bottom-0`.
 *
 * The wrapper is the important part: sticky can only move inside its parent, so `under`
 * is pinned only while the top sheet passes — not from the top of the page.
 */
export function RevealStack({
  children,
  under,
  underClassName,
}: {
  children: ReactNode;
  under: ReactNode;
  /** Background of the slot behind `under`, so its scale-in shows no page gutters. */
  underClassName?: string;
}) {
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const on = wide && !reduced;

  // p: 0 = top sheet's bottom edge at the viewport bottom, 1 = `under` fully uncovered.
  const { scrollY } = useScroll();
  const p = useTransform(scrollY, () => {
    const t = top.current;
    const b = bottom.current;
    if (!t || !b) return 1;
    const uncovered = window.innerHeight - t.getBoundingClientRect().bottom;
    return Math.min(1, Math.max(0, uncovered / b.offsetHeight));
  });

  const radius = useTransform(p, [0, 1], [0, 40]);
  const scale = useTransform(p, [0, 1], [0.94, 1]);
  const opacity = useTransform(p, [0, 0.8], [0.35, 1]);
  const y = useTransform(p, [0, 1], [48, 0]);

  return (
    // overflow-clip (not hidden: that would break sticky) keeps the slot's ::before
    // from poking out above the wrapper when the slot is pushed up to its top.
    <div className="relative overflow-clip">
      <motion.div
        ref={top}
        className="relative z-10 bg-paper"
        style={
          on
            ? {
                borderBottomLeftRadius: radius,
                borderBottomRightRadius: radius,
                boxShadow: "0 30px 60px -30px rgb(20 20 20 / 0.35)",
              }
            : undefined
        }
      >
        {children}
      </motion.div>
      {/* before: extends the slot's background up behind the top sheet, so its rounded
          bottom corners show `under`'s color instead of the page (no height change). */}
      <div
        ref={bottom}
        className={cn(
          on ? "sticky bottom-0 z-0" : "relative",
          "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-12 before:bg-inherit",
          underClassName,
        )}
      >
        <motion.div style={on ? { scale, opacity, y } : undefined}>{under}</motion.div>
      </div>
    </div>
  );
}
