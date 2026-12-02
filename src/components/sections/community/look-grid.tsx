"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

export function LookGrid({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const oddY = useTransform(scrollYProgress, [0, 1], ["-40px", "40px"]);
  const evenY = useTransform(scrollYProgress, [0, 1], ["80px", "-80px"]);

  return (
    <div ref={target} className="mt-9 motion-safe:lg:mt-12 motion-safe:lg:pb-8">
      <motion.div
        className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6 motion-safe:lg:[&>*:odd]:translate-y-(--look-odd-y) motion-safe:lg:[&>*:even]:translate-y-(--look-even-y)"
        style={reducedMotion ? undefined : { "--look-odd-y": oddY, "--look-even-y": evenY } as MotionStyle}
      >
        {children}
      </motion.div>
    </div>
  );
}
