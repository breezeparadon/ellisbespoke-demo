"use client";

import { Children, isValidElement, useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";

const revealInterval = 0.12;
const lineStart = revealInterval / (1 + revealInterval);

export function StepsTimeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const mobileThresholds = useMotionValue<number[]>([]);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  // Give the first step the same reveal interval before the line starts moving.
  const markerProgress = useTransform(scrollYProgress, [lineStart, 1], [0, 1], { clamp: false });
  const steps = Children.toArray(children);

  useLayoutEffect(() => {
    const items = Array.from(list.current?.children ?? []) as HTMLLIElement[];
    if (reducedMotion || !items.length) return;

    // Mobile rows vary in height as copy wraps. Match the line to the actual marker spacing.
    const measure = () => {
      const end = items[items.length - 1].offsetTop;
      mobileThresholds.set(items.map((item) => item.offsetTop / Math.max(1, end)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [mobileThresholds, reducedMotion, steps.length]);

  return (
    <ol ref={list} role="list" className="relative mt-10 grid lg:mt-14 lg:grid-cols-4">
      {steps.map((step, index) => (
        <TimelineStep
          key={isValidElement(step) ? step.key : index}
          index={index}
          lastIndex={steps.length - 1}
          progress={markerProgress}
          mobileThresholds={mobileThresholds}
          reducedMotion={Boolean(reducedMotion)}
        >
          {step}
        </TimelineStep>
      ))}
    </ol>
  );
}

function TimelineStep({
  index,
  lastIndex,
  progress,
  mobileThresholds,
  reducedMotion,
  children,
}: {
  index: number;
  lastIndex: number;
  progress: MotionValue<number>;
  mobileThresholds: MotionValue<number[]>;
  reducedMotion: boolean;
  children: ReactNode;
}) {
  const segments = Math.max(1, lastIndex);
  const start = index / segments;
  const end = (index + 1) / segments;
  const fillX = useTransform(progress, [start, end], [0, 1]);
  const fillY = useTransform(() => {
    const positions = mobileThresholds.get();
    const from = positions[index] ?? start;
    const to = positions[index + 1] ?? end;
    return Math.min(1, Math.max(0, (progress.get() - from) / Math.max(0.001, to - from)));
  });
  const mobileStart = useTransform(() => mobileThresholds.get()[index] ?? start);
  const desktopReveal = useTransform(progress, [start - revealInterval, start], [0, 1]);
  const mobileReveal = useTransform(() => {
    const finish = mobileStart.get();
    return Math.min(1, Math.max(0, (progress.get() - finish + revealInterval) / revealInterval));
  });
  const desktopOpacity = useTransform(desktopReveal, [0, 1], [0.3, 1]);
  const mobileOpacity = useTransform(mobileReveal, [0, 1], [0.3, 1]);
  const desktopY = useTransform(desktopReveal, [0, 1], ["24px", "0px"]);
  const mobileY = useTransform(mobileReveal, [0, 1], ["24px", "0px"]);
  const desktopFilled = useTransform(progress, (value) => Number(value >= start));
  const mobileFilled = useTransform(() => Number(progress.get() >= mobileStart.get()));

  return (
    <li className="relative min-w-0 pl-16 not-last:pb-10 lg:pt-16 lg:pr-8 lg:pl-0 lg:not-last:pb-0">
      {index < lastIndex && (
        <>
          <span aria-hidden className="absolute top-5 left-5 h-full w-px bg-line lg:hidden">
            <motion.span className="block size-full origin-top bg-deep-blue motion-reduce:transform-none!" style={{ scaleY: reducedMotion ? 1 : fillY }} />
          </span>
          <span aria-hidden className="absolute top-5 left-5 hidden h-px w-full bg-line lg:block">
            <motion.span className="block size-full origin-left bg-deep-blue motion-reduce:transform-none!" style={{ scaleX: reducedMotion ? 1 : fillX }} />
          </span>
        </>
      )}
      <span
        aria-hidden
        className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-line bg-paper text-xs font-medium text-deep-blue tabular-nums"
      >
        {String(index + 1).padStart(2, "0")}
        <motion.span
          className="absolute inset-[-1px] grid place-items-center rounded-full bg-deep-blue text-light-green [opacity:var(--fill-mobile)] lg:[opacity:var(--fill-desktop)] motion-reduce:opacity-100!"
          style={{
            "--fill-desktop": reducedMotion ? 1 : desktopFilled,
            "--fill-mobile": reducedMotion ? 1 : mobileFilled,
          } as MotionStyle}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
      </span>
      <motion.div
        className="translate-y-(--step-mobile-y) [opacity:var(--step-mobile-opacity)] lg:translate-y-(--step-desktop-y) lg:[opacity:var(--step-desktop-opacity)] motion-reduce:translate-y-0! motion-reduce:opacity-100!"
        style={{
          "--step-desktop-y": reducedMotion ? "0px" : desktopY,
          "--step-desktop-opacity": reducedMotion ? 1 : desktopOpacity,
          "--step-mobile-y": reducedMotion ? "0px" : mobileY,
          "--step-mobile-opacity": reducedMotion ? 1 : mobileOpacity,
        } as MotionStyle}
      >
        {children}
      </motion.div>
    </li>
  );
}
