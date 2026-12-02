"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./hero-scene.module.css";

export function HeroScene({ photo, children }: { photo: ReactNode; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.45], ["inset(12% 18% round 24px)", "inset(0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.12, 1]);
  const y = useTransform(scrollYProgress, [0.45, 0.9], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0.45, 0.9], [1, 0]);
  const filter = useTransform(scrollYProgress, [0.45, 0.9], ["blur(0px)", "blur(6px)"]);

  return (
    <div ref={scene} className="motion-safe:lg:h-[180svh]">
      <div className="relative isolate grid min-h-svh items-center overflow-clip pb-12 pt-28 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh">
        <motion.div className={`absolute inset-0 -z-10 overflow-hidden bg-sand ${styles.curtain}`} style={{ clipPath }}>
          <motion.div className={`absolute inset-0 ${styles.photo}`} style={{ scale }}>{photo}</motion.div>
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-linear-to-b from-ink/75 via-ink/55 via-60% to-transparent" />
        <motion.div
          className={`container-page flex flex-col items-center text-center ${styles.copy}`}
          style={{ y, opacity, filter }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
