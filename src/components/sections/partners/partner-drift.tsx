"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, type MotionStyle } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export function PartnerDrift({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const x = useMotionValue("0px");
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!paused && !reducedMotion) x.set(`${60 - 120 * progress}px`);
  });

  return (
    <div className="mt-6 motion-reduce:hidden">
      <div
        ref={target}
        aria-hidden="true"
        data-paused={paused ? "" : undefined}
        className="mx-auto max-w-[1920px] overflow-clip mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] data-paused:[&_.animate-marquee]:[animation-play-state:paused]"
      >
        <motion.div
          className="grid gap-2 motion-safe:lg:-mx-[60px] motion-safe:lg:[&>*:first-child]:translate-x-(--partner-x) motion-safe:lg:[&>*:last-child]:translate-x-[calc(-1*var(--partner-x))]"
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
        className="mx-auto mt-5 grid size-11 place-items-center rounded-full border border-deep-blue text-deep-blue hover:bg-light-green focus-visible:bg-light-green"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
    </div>
  );
}
