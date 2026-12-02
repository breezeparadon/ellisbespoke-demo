"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type FocusEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";

const pinQuery = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

function subscribeToPinQuery(callback: () => void) {
  const media = window.matchMedia(pinQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const getPinPreference = () => window.matchMedia(pinQuery).matches;
const getServerPinPreference = () => false;
const RailPosition = createContext<{
  pinned: boolean;
  x: MotionValue<number>;
  viewportWidth: MotionValue<number>;
} | null>(null);

export function CollectionRail({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pinned = useSyncExternalStore(subscribeToPinQuery, getPinPreference, getServerPinPreference);
  const viewportWidth = useMotionValue(0);
  const travel = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * travel.get());

  useLayoutEffect(() => {
    const frame = viewport.current;
    const row = track.current;
    if (!pinned || !frame || !row) return;

    function measure() {
      if (!frame || !row) return;
      viewportWidth.set(frame.clientWidth);
      travel.set(Math.max(0, row.offsetWidth - frame.clientWidth));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(row);
    return () => observer.disconnect();
  }, [pinned, travel, viewportWidth]);

  function revealFocusedCard(event: FocusEvent<HTMLDivElement>) {
    const wrapper = scene.current;
    const frame = viewport.current;
    const row = track.current;
    const card = event.target.closest("article");
    const distance = travel.get();
    if (!pinned || !wrapper || !frame || !row || !card || !distance) return;

    const left = card.offsetLeft + x.get();
    const right = left + card.offsetWidth;
    if (left >= 4 && right <= frame.clientWidth - 4) return;

    // Keep the focused product in view by moving the same scroll position that drives the rail.
    const target = card.offsetLeft - Math.max(4, (frame.clientWidth - card.offsetWidth) / 2);
    const progress = Math.min(1, Math.max(0, target / distance));
    const start = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollRange = wrapper.offsetHeight - window.innerHeight;
    const top = start + progress * scrollRange;
    window.scrollTo({ top, behavior: "instant" });
  }

  return (
    <div ref={scene} data-pinned={pinned} className="group/rail data-[pinned=true]:h-[300svh]">
      <div className="container-page grid gap-8 py-16 lg:gap-12 lg:py-24 group-data-[pinned=true]/rail:sticky group-data-[pinned=true]/rail:top-0 group-data-[pinned=true]/rail:h-svh group-data-[pinned=true]/rail:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] group-data-[pinned=true]/rail:items-center group-data-[pinned=true]/rail:pt-[5rem] group-data-[pinned=true]/rail:pb-6">
        <div>
          {heading}
          {pinned && (
            <div aria-hidden="true" className="mt-9 h-px max-w-40 bg-line">
              <motion.div
                className="h-full origin-left bg-orange"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          )}
        </div>
        <div
          ref={viewport}
          onFocusCapture={revealFocusedCard}
          className="min-w-0 snap-x snap-mandatory overflow-x-auto scroll-px-1 overscroll-x-contain lg:overflow-visible group-data-[pinned=true]/rail:overflow-clip group-data-[pinned=true]/rail:-mr-[calc(max(0px,(100vw-82.5rem)/2)+2.5rem)]"
        >
          <RailPosition.Provider value={{ pinned, x, viewportWidth }}>
            <motion.div
              ref={track}
              style={{ x: pinned ? x : 0 }}
              className="relative flex w-max gap-4 p-1 lg:grid lg:w-full lg:grid-cols-3 lg:gap-6 group-data-[pinned=true]/rail:flex group-data-[pinned=true]/rail:w-max group-data-[pinned=true]/rail:pr-[calc(max(0px,(100vw-82.5rem)/2)+2.5rem)]"
            >
              {children}
            </motion.div>
          </RailPosition.Provider>
        </div>
      </div>
    </div>
  );
}

export function RailCard({ children }: { children: ReactNode }) {
  return (
    <article className="w-[78vw] shrink-0 snap-start rounded-lg lg:w-auto group-data-[pinned=true]/rail:w-[min(30vw,48svh,28rem)]">
      {children}
    </article>
  );
}

export function RailImage({ children }: { children: ReactNode }) {
  const rail = useContext(RailPosition);
  const image = useRef<HTMLDivElement>(null);
  const cardLeft = useMotionValue(0);
  const cardWidth = useMotionValue(0);

  useLayoutEffect(() => {
    const card = image.current?.closest("article");
    const row = card?.offsetParent;
    if (!rail?.pinned || !card || !row) return;

    const measure = () => {
      cardLeft.set(card.offsetLeft);
      cardWidth.set(card.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(card);
    return () => observer.disconnect();
  }, [rail, cardLeft, cardWidth]);

  const scale = useTransform(() => {
    if (!rail?.pinned) return 1;
    const width = rail.viewportWidth.get();
    const visible = width - cardLeft.get() - rail.x.get();
    const progress = Math.min(1, Math.max(0, visible / Math.max(1, cardWidth.get())));
    return 1 + 0.08 * (1 - progress);
  });

  return (
    <div ref={image} className="aspect-[3/4] overflow-hidden bg-sand">
      <motion.div className="h-full" style={{ scale }}>
        <div className="h-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-expo motion-safe:group-hover:scale-[1.04]">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
