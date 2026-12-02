"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const transition = { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const };
const card = { waiting: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1 } };
const iconMotion = { waiting: { scale: 0.8, rotate: -6 }, visible: { scale: 1, rotate: 0 } };

export function ValueCard({ index, icon, children }: { index: number; icon: ReactNode; children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.li
      initial={reduced ? false : "waiting"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={card}
      transition={{ ...transition, delay: index * 0.12 }}
      className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-5 md:block max-lg:transform-none! max-lg:opacity-100! motion-reduce:transform-none! motion-reduce:opacity-100! [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100!"
    >
      <motion.div
        variants={iconMotion}
        transition={{ ...transition, delay: index * 0.12 }}
        className="w-fit md:mb-5 max-lg:transform-none! motion-reduce:transform-none! [@media(scripting:none)]:transform-none!"
      >
        {icon}
      </motion.div>
      <div>{children}</div>
    </motion.li>
  );
}
