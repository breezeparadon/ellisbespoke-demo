"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

export function PartnerDrift({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const x = useMotionValue("0px");
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!reducedMotion) x.set(`${60 - 120 * progress}px`);
  });

  return (
    <div className="mt-6 motion-reduce:hidden">
      <div
        ref={target}
        aria-hidden="true"
        className="mx-auto max-w-[1920px] overflow-clip mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <motion.div
          className="grid gap-2 motion-safe:lg:-mx-[60px] motion-safe:lg:[&>*:first-child]:translate-x-(--partner-x) motion-safe:lg:[&>*:last-child]:translate-x-[calc(-1*var(--partner-x))]"
          style={reducedMotion ? undefined : { "--partner-x": x } as MotionStyle}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
