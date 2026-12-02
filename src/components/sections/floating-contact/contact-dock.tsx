"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function ContactDock({ label, children }: { label: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const threshold = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    let thresholdHeight = 0;
    let shown = false;

    function update() {
      const next = window.scrollY > thresholdHeight;
      if (next === shown) return;

      shown = next;
      setVisible(next);
      if (!next) setOpen(false);
    }

    function measure() {
      thresholdHeight = threshold.current?.getBoundingClientRect().height ?? 0;
      update();
    }

    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      data-visible={visible}
      data-open={open}
      className="group pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col items-end gap-3 opacity-0 motion-safe:translate-y-3 motion-safe:transition-[translate,opacity] motion-safe:duration-350 motion-safe:ease-expo data-[visible=true]:opacity-100 motion-safe:data-[visible=true]:translate-y-0"
      inert={!visible}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open || !trigger.current?.getClientRects().length) return;
        event.stopPropagation();
        setOpen(false);
        trigger.current.focus();
      }}
    >
      <span ref={threshold} aria-hidden="true" className="pointer-events-none invisible absolute h-[60svh]" />
      <ul
        id={listId}
        className="flex flex-col items-center gap-2 self-end [&_a]:pointer-events-auto max-lg:mr-1 max-lg:invisible max-lg:opacity-0 motion-safe:max-lg:translate-y-2 motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-350 motion-safe:ease-expo max-lg:group-data-[open=true]:visible max-lg:group-data-[open=true]:opacity-100 motion-safe:max-lg:group-data-[open=true]:translate-y-0"
      >
        {children}
      </ul>
      <button
        ref={trigger}
        type="button"
        aria-controls={listId}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-deep-blue shadow-sm hover:bg-deep-blue hover:text-light-green lg:hidden"
      >
        {label}
        <ChevronUp aria-hidden="true" className="size-4 group-data-[open=true]:rotate-180 motion-safe:transition-transform" />
      </button>
    </div>
  );
}
