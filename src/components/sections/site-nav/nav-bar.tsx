"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function NavBar({ children }: { children: ReactNode }) {
  const [nav, setNav] = useState({ compact: false, hidden: false });

  useEffect(() => {
    let previous = Math.max(0, window.scrollY);
    let compact = previous > 80;
    let hidden = false;
    const frame = requestAnimationFrame(() => setNav({ compact, hidden }));

    function update() {
      const position = Math.max(0, window.scrollY);
      if (position === previous) return;

      const nextCompact = position > 80;
      const nextHidden = nextCompact && position > previous;
      previous = position;
      if (nextCompact === compact && nextHidden === hidden) return;

      compact = nextCompact;
      hidden = nextHidden;
      setNav({ compact, hidden });
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <header
      data-compact={nav.compact}
      className={cn(
        "group/header fixed inset-x-0 top-0 z-50 border-b motion-safe:transition-[translate,background-color,color,border-color] motion-safe:duration-[300ms,400ms,400ms,400ms] motion-safe:ease-expo",
        nav.compact
          ? "border-line bg-paper text-ink"
          : "border-transparent text-paper [&_:focus-visible]:outline-paper",
        nav.hidden && "motion-safe:-translate-y-full focus-within:translate-y-0 has-[[data-state=open]]:translate-y-0",
      )}
    >
      {children}
    </header>
  );
}
