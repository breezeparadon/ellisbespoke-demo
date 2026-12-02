"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export function PartnerDrift({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["60px", "-60px"]);

  return (
    <div className="mt-6 motion-reduce:hidden">
      <div
        ref={target}
        aria-hidden="true"
        data-paused={paused ? "" : undefined}
        className="overflow-clip mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] data-paused:[&_.animate-marquee]:[animation-play-state:paused]"
      >
        <motion.div
          className="motion-safe:lg:-mx-[60px] motion-safe:lg:translate-x-(--partner-x)"
          style={reducedMotion ? undefined : { "--partner-x": x } as MotionStyle}
        >
          {children}
        </motion.div>
      </div>
      <button
        type="button"
        aria-label="Pause logo animation"
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
        className="mx-auto mt-3 grid size-11 place-items-center rounded-full border border-line text-stone hover:text-petrol"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
    </div>
  );
}
