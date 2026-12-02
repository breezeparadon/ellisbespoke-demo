"use client";

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { Fragment, useRef, type ReactNode } from "react";

function WordmarkLetter({ letter, index, progress }: { letter: string; index: number; progress: MotionValue<number> }) {
  const start = index * 0.045;
  const y = useTransform(progress, [start, start + 0.27], ["105%", "0%"]);

  return (
    <motion.span
      className="inline-block lg:motion-safe:[@media(scripting:enabled)]:translate-y-(--letter-y)"
      style={{ "--letter-y": y } as MotionStyle}
    >
      {letter}
    </motion.span>
  );
}

function RevealWord({ word, index, count, progress }: { word: string; index: number; count: number; progress: MotionValue<number> }) {
  const start = (index / count) * 0.88;
  const opacity = useTransform(progress, [start, start + 0.12], [0.15, 1]);

  return (
    <motion.span
      className="lg:motion-safe:[@media(scripting:enabled)]:opacity-(--word-opacity)"
      style={{ "--word-opacity": opacity } as MotionStyle}
    >
      {word}
    </motion.span>
  );
}

function RevealParagraphs({ paragraphs }: { paragraphs: string[] }) {
  const copy = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: copy, offset: ["start 80%", "end 60%"] });
  const lines = paragraphs.map((paragraph) => paragraph.split(" "));
  const count = lines.reduce((total, words) => total + words.length, 0);
  let index = 0;

  return (
    <div ref={copy} className="mt-6 space-y-4 text-[0.9375rem] leading-[1.7] lg:text-base">
      {lines.map((words, paragraphIndex) => (
        <p key={paragraphs[paragraphIndex]}>
          {words.map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <RevealWord word={word} index={index++} count={count} progress={scrollYProgress} />
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

export function AboutScene({ wordmark, paragraphs, heading, action, collage, script }: {
  wordmark: string;
  paragraphs: string[];
  heading: ReactNode;
  action: ReactNode;
  collage: ReactNode;
  script: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const letters = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  const letterProgress = useScroll({ target: letters, offset: ["start end", "end 30%"] }).scrollYProgress;
  const photoProgress = useScroll({ target: photo, offset: ["start end", "end start"] }).scrollYProgress;
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const scriptX = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const photoClip = useTransform(photoProgress, [0, 0.45], ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]);
  const photoY = useTransform(photoProgress, [0, 1], [60, -60]);

  return (
    <div ref={scene}>
      <div ref={letters} aria-hidden="true" className="border-b border-line pb-3 lg:pb-5">
        <motion.div
          className="overflow-hidden text-center text-[clamp(6rem,18vw,17rem)] leading-[0.88] font-semibold tracking-[0.04em] text-deep-blue lg:motion-safe:[@media(scripting:enabled)]:translate-x-(--wordmark-x)"
          style={{ "--wordmark-x": wordmarkX } as MotionStyle}
        >
          {Array.from(wordmark, (letter, index) => (
            <WordmarkLetter key={index} letter={letter} index={index} progress={letterProgress} />
          ))}
        </motion.div>
      </div>

      <div className="grid items-center gap-10 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:pt-16">
        <div className="max-w-[34rem]">
          {heading}
          <RevealParagraphs paragraphs={paragraphs} />
          <div className="mt-7">{action}</div>
        </div>
        <div ref={photo} className="min-w-0 w-full max-w-[34.5rem] justify-self-center lg:justify-self-end">
          <motion.div
            className="lg:motion-safe:[@media(scripting:enabled)]:translate-y-(--photo-y) lg:motion-safe:[@media(scripting:enabled)]:[clip-path:var(--photo-clip)]"
            style={{ "--photo-y": photoY, "--photo-clip": photoClip } as MotionStyle}
          >
            {collage}
          </motion.div>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none mx-auto mt-12 w-full max-w-5xl opacity-70 lg:mt-20 lg:motion-safe:[@media(scripting:enabled)]:translate-x-(--script-x)"
        style={{ "--script-x": scriptX } as MotionStyle}
      >
        {script}
      </motion.div>
    </div>
  );
}
