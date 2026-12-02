"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useRef, type ReactNode } from "react";

export function StoreScene({ photo, children }: { photo: ReactNode; children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 15%"] });

  const clip = useTransform(scrollYProgress, (progress) => {
    const remaining = 1 - progress;
    return `inset(${30 * remaining}% ${28 * remaining}% round ${999 * remaining}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);
  const blur = useTransform(scrollYProgress, [0.6, 1], ["blur(8px)", "blur(0px)"]);

  return (
    <div ref={target}>
      <motion.div
        className="group/store relative isolate grid min-h-[32rem] place-items-center overflow-clip bg-sand text-paper lg:min-h-[clamp(34rem,50vw,52rem)] motion-safe:lg:[clip-path:var(--store-clip)] focus-within:[clip-path:none]!"
        style={reducedMotion ? undefined : { "--store-clip": clip } as MotionStyle}
      >
        <motion.div
          className="absolute inset-0 -z-20 motion-safe:lg:scale-(--store-scale)"
          style={reducedMotion ? undefined : { "--store-scale": scale } as MotionStyle}
        >
          {photo}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/35 bg-linear-to-b from-ink/40 via-ink/55 to-ink/40" />
        <motion.div
          className="container-page py-16 text-center lg:py-24 motion-safe:lg:opacity-(--store-opacity) motion-safe:lg:[filter:var(--store-blur)] group-focus-within/store:opacity-100! group-focus-within/store:filter-none!"
          style={reducedMotion ? undefined : { "--store-opacity": opacity, "--store-blur": blur } as MotionStyle}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
