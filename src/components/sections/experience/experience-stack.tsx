"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionStyle } from "motion/react";
import { cn } from "@/lib/utils";

function StackFrame({ children, caption, index, hasNext, setArrival }: {
  children: ReactNode;
  caption: string;
  index: number;
  hasNext: boolean;
  setArrival: (index: number, arrived: boolean) => void;
}) {
  const nextFrame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: nextFrame,
    offset: ["start 45%", "start 10%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, hasNext ? 0.92 : 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, hasNext ? 0.5 : 1]);
  const nextArrived = useTransform(() => scrollYProgress.get() === 1);

  useMotionValueEvent(nextArrived, "change", (arrived) => {
    if (hasNext) setArrival(index + 1, arrived);
  });

  return (
    <Fragment>
      <div
        className={cn(
          "min-w-0 [@media(scripting:enabled)]:lg:motion-safe:sticky [@media(scripting:enabled)]:lg:motion-safe:top-[10svh]",
          hasNext && "[@media(scripting:enabled)]:lg:motion-safe:mb-[7svh]",
        )}
      >
        <motion.div
          className="origin-top [@media(scripting:enabled)]:lg:motion-safe:scale-(--frame-scale) [@media(scripting:enabled)]:lg:motion-safe:opacity-(--frame-opacity)"
          style={{ "--frame-scale": scale, "--frame-opacity": opacity } as MotionStyle}
        >
          {children}
        </motion.div>
        <h3 className="mt-3 border-t border-line pt-3 text-base leading-snug text-ink sm:text-xl [@media(scripting:enabled)]:lg:motion-safe:hidden">
          {caption}
        </h3>
      </div>
      <div ref={nextFrame} aria-hidden="true" className="hidden [@media(scripting:enabled)]:lg:motion-safe:block" />
    </Fragment>
  );
}

const formatNumber = (number: number) => String(number).padStart(2, "0");

export function ExperienceStack({ heading, frames }: {
  heading: ReactNode;
  frames: { title: string; photo: ReactNode }[];
}) {
  const [arrivals, setArrivals] = useState(() => frames.map((_, index) => index === 0));
  const active = arrivals.lastIndexOf(true);

  function setArrival(index: number, arrived: boolean) {
    setArrivals((current) => current.map((value, position) => position === index ? arrived : value));
  }

  return (
    <div className="grid min-w-0 gap-8 [@media(scripting:enabled)]:lg:motion-safe:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] [@media(scripting:enabled)]:lg:motion-safe:gap-16">
      <div className="self-start [@media(scripting:enabled)]:lg:motion-safe:sticky [@media(scripting:enabled)]:lg:motion-safe:top-[max(6rem,14svh)]">
        <div className="max-w-[29rem]">{heading}</div>
        <div className="mt-8 hidden max-w-[26rem] border-t border-line pt-5 [@media(scripting:enabled)]:lg:motion-safe:block">
          <p aria-hidden="true" className="mb-5 flex items-baseline gap-2 text-sm text-stone tabular-nums">
            <span className="font-display text-3xl leading-none text-deep-blue">{formatNumber(active + 1)}</span>
            <span>/ {formatNumber(frames.length)}</span>
          </p>
          <ul aria-hidden="true" className="space-y-3">
            {frames.map(({ title }, index) => (
              <li key={title} className={cn("border-l pl-3", active === index ? "border-orange text-ink" : "border-line text-stone")}>
                <p className="text-sm leading-snug font-medium">{title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 [@media(scripting:enabled)]:lg:motion-safe:mx-auto [@media(scripting:enabled)]:lg:motion-safe:block [@media(scripting:enabled)]:lg:motion-safe:w-full [@media(scripting:enabled)]:lg:motion-safe:max-w-[54svh] [@media(scripting:enabled)]:lg:motion-safe:pb-[8svh]">
        {frames.map(({ title, photo }, index) => (
          <StackFrame
            key={title}
            caption={title}
            index={index}
            hasNext={index < frames.length - 1}
            setArrival={setArrival}
          >
            {photo}
          </StackFrame>
        ))}
      </div>
    </div>
  );
}
