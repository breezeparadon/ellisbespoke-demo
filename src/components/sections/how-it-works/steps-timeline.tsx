"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";

// The four equal grid tracks put the badges at 12.5%, 37.5%, 62.5%, and 87.5%.
const stitch = "M125 36 c42 -28 83 -28 125 0 s83 28 125 0 s83 -28 125 0 s83 28 125 0 s83 -28 125 0 s83 28 125 0";
const sampleCount = 180;

export function StepsTimeline({ steps }: { steps: { title: string; icon: ReactNode; copy: ReactNode }[] }) {
  const scene = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start 75%", "end 55%"] });
  // Leave a short lead-in for the first badge, which sits at the start of the path.
  const progress = useTransform(scrollYProgress, [0.1, 1], [0, 1], { clamp: false });
  const verticalReveal = useTransform(scrollYProgress, [0.1, 1], [0, 1]);

  return (
    <div ref={scene} className="relative mt-10 lg:mt-14">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-9 left-1/2 origin-top -translate-x-1/2 border-l-2 border-dashed border-deep-blue md:hidden motion-safe:[@media(scripting:enabled)]:scale-y-(--stitch-reveal)"
        style={{ "--stitch-reveal": reducedMotion ? 1 : verticalReveal } as MotionStyle}
      />
      <DesktopStitch progress={progress} reducedMotion={Boolean(reducedMotion)} />
      <ol role="list" className="relative grid gap-y-10 text-center md:grid-cols-2 md:gap-y-12 lg:grid-cols-4">
        {steps.map((step, index) => (
          <TimelineStep
            key={step.title}
            index={index}
            lastIndex={steps.length - 1}
            progress={progress}
            reducedMotion={Boolean(reducedMotion)}
            icon={step.icon}
            copy={step.copy}
          />
        ))}
      </ol>
    </div>
  );
}

function DesktopStitch({ progress, reducedMotion }: { progress: MotionValue<number>; reducedMotion: boolean }) {
  const maskId = useId();
  const path = useRef<SVGPathElement>(null);
  const points = useMotionValue<DOMPoint[]>([]);
  const draw = useTransform(progress, (value) => Math.min(1, Math.max(0, value)));

  useLayoutEffect(() => {
    if (reducedMotion || !path.current) return;
    const line = path.current;
    const svg = line.ownerSVGElement;
    if (!svg) return;

    // Sample once the desktop SVG is rendered. The viewBox handles subsequent resizes.
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === 0) return;
      const length = line.getTotalLength();
      points.set(Array.from({ length: sampleCount + 1 }, (_, index) =>
        line.getPointAtLength((index / sampleCount) * length),
      ));
      observer.disconnect();
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, [points, reducedMotion]);

  const needlePosition = useTransform(() => {
    const samples = points.get();
    if (samples.length === 0) return "translate(12.5%, 36px)";
    const position = draw.get() * sampleCount;
    const index = Math.min(sampleCount - 1, Math.floor(position));
    const from = samples[index];
    const to = samples[index + 1];
    const fraction = position - index;
    const x = from.x + (to.x - from.x) * fraction;
    const y = from.y + (to.y - from.y) * fraction;
    return `translate(${x / 10}%, ${y}px)`;
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[72px] overflow-hidden lg:block">
      <svg className="size-full text-deep-blue" viewBox="0 0 1000 72" preserveAspectRatio="none">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="72">
            <motion.path
              d={stitch}
              fill="none"
              stroke="currentColor"
              className="text-paper"
              strokeWidth="10"
              strokeLinecap="round"
              style={{ pathLength: draw }}
            />
          </mask>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 8" strokeLinecap="round">
          <path
            ref={path}
            d={stitch}
            vectorEffect="non-scaling-stroke"
            mask={reducedMotion ? undefined : `url(#${maskId})`}
            className="motion-reduce:[mask:none]! [@media(scripting:none)]:[mask:none]!"
          />
        </g>
      </svg>
      {!reducedMotion && (
        <motion.div
          className="absolute inset-0 motion-reduce:hidden [@media(scripting:none)]:hidden"
          style={{ transform: needlePosition }}
        >
          <span className="absolute top-0 left-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange" />
        </motion.div>
      )}
    </div>
  );
}

function TimelineStep({ index, lastIndex, progress, reducedMotion, icon, copy }: {
  index: number;
  lastIndex: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  icon: ReactNode;
  copy: ReactNode;
}) {
  const arrival = index / lastIndex;
  const scale = useTransform(progress, [arrival - 0.11, arrival], [0.85, 1]);
  const rotate = useTransform(progress, [arrival - 0.11, arrival], ["-8deg", "0deg"]);
  const y = useTransform(progress, [arrival - 0.11, arrival], ["16px", "0px"]);
  const opacity = useTransform(progress, [arrival - 0.11, arrival], [0.35, 1]);

  return (
    <li className="min-w-0 bg-paper px-3 lg:bg-transparent lg:px-4">
      <motion.div
        className="mx-auto grid size-[72px] place-items-center rounded-full bg-light-green lg:motion-safe:[@media(scripting:enabled)]:scale-(--badge-scale)"
        style={{ "--badge-scale": reducedMotion ? 1 : scale } as MotionStyle}
      >
        <motion.div
          className="lg:motion-safe:[@media(scripting:enabled)]:rotate-(--icon-rotate)"
          style={{ "--icon-rotate": reducedMotion ? "0deg" : rotate } as MotionStyle}
        >
          {icon}
        </motion.div>
      </motion.div>
      <motion.div
        className="pt-5 lg:motion-safe:[@media(scripting:enabled)]:translate-y-(--copy-y) lg:motion-safe:[@media(scripting:enabled)]:opacity-(--copy-opacity)"
        style={{
          "--copy-y": reducedMotion ? "0px" : y,
          "--copy-opacity": reducedMotion ? 1 : opacity,
        } as MotionStyle}
      >
        {copy}
      </motion.div>
    </li>
  );
}
