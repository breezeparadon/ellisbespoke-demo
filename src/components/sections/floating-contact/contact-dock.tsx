"use client";

import { MessageCircleMore, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./contact-dock.module.css";

export function ContactDock({ label, children }: { label: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const dock = useRef<HTMLDivElement>(null);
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

    const desktop = window.matchMedia("(min-width: 64rem)");
    const resetMenu = () => setOpen(false);

    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    desktop.addEventListener("change", resetMenu);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      desktop.removeEventListener("change", resetMenu);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function close() {
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
    }

    function onClick(event: MouseEvent) {
      if (event.target instanceof Node && !dock.current?.contains(event.target)) close();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;

      event.preventDefault();
      close();
    }

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={dock}
      data-visible={visible}
      data-open={open}
      className={`${styles.dock} group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 lg:right-[max(1.5rem,env(safe-area-inset-right))] lg:bottom-[max(1.5rem,env(safe-area-inset-bottom))]`}
      inert={!visible}
    >
      <span ref={threshold} aria-hidden="true" className="pointer-events-none invisible absolute h-[60svh]" />
      <button
        ref={trigger}
        type="button"
        aria-controls={listId}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={`${styles.shadow} relative grid size-14 place-items-center rounded-full bg-deep-blue text-light-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-blue lg:hidden`}
      >
        <span className="sr-only">{label}</span>
        <MessageCircleMore aria-hidden="true" className="col-start-1 row-start-1 size-6 group-data-[open=true]:rotate-45 group-data-[open=true]:opacity-0 motion-safe:transition-[rotate,opacity] motion-safe:duration-250 motion-safe:ease-expo" />
        <X aria-hidden="true" className="col-start-1 row-start-1 size-6 -rotate-45 opacity-0 group-data-[open=true]:rotate-0 group-data-[open=true]:opacity-100 motion-safe:transition-[rotate,opacity] motion-safe:duration-250 motion-safe:ease-expo" />
      </button>
      <div className={`${styles.panel} max-lg:absolute max-lg:right-1 max-lg:bottom-full max-lg:mb-3 lg:rounded-full lg:bg-deep-blue lg:p-1.5`}>
        <span aria-hidden="true" className={`${styles.spark} mx-auto mt-1.5 mb-1.5 hidden size-1.5 rounded-full bg-orange lg:block`} />
        <ul id={listId} className="flex flex-col gap-2 lg:gap-0">
          {children}
        </ul>
      </div>
    </div>
  );
}
