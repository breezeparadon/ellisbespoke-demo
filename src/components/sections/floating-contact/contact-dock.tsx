"use client";

import { MessageCircleMore, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import styles from "./contact-dock.module.css";

export function ContactDock({ label, children }: { label: string; children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const dock = useRef<HTMLDivElement>(null);
  const threshold = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listId = useId();

  useEffect(() => {
    let thresholdHeight = 0;
    let shown = false;

    function update() {
      const next = window.scrollY > thresholdHeight;
      if (next === shown) return;

      shown = next;
      setVisible(next);
      if (!next) {
        cancelHoverClose();
        setOpen(false);
      }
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
      cancelHoverClose();
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function onClick(event: MouseEvent) {
      if (event.target instanceof Node && !dock.current?.contains(event.target)) {
        cancelHoverClose();
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;

      event.preventDefault();
      cancelHoverClose();
      setOpen(false);
      trigger.current?.focus({ preventScroll: true });
    }

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function cancelHoverClose() {
    if (closeTimer.current === null) return;

    clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function onPointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (!visible || event.pointerType === "touch" || event.buttons !== 0 ||
        !window.matchMedia("(any-hover: hover)").matches) return;

    cancelHoverClose();
    setOpen(true);
  }

  function onPointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (!open || event.pointerType === "touch") return;

    cancelHoverClose();
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      if (!panel.current?.contains(document.activeElement)) setOpen(false);
    }, 120);
  }

  return (
    <div
      ref={dock}
      data-visible={visible}
      data-open={open}
      className={`${styles.dock} group fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40`}
      inert={!visible}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          cancelHoverClose();
          setOpen(false);
        }
      }}
    >
      <span ref={threshold} aria-hidden="true" className="pointer-events-none invisible absolute h-[60svh]" />
      <button
        ref={trigger}
        type="button"
        aria-controls={listId}
        aria-expanded={open}
        onClick={() => {
          cancelHoverClose();
          setOpen((current) => !current);
        }}
        className={`${styles.shadow} grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-paper text-deep-blue hover:border-deep-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-blue`}
      >
        <span className="sr-only">{label}</span>
        <MessageCircleMore aria-hidden="true" size={20} strokeWidth={1.75} className={`${styles.icon} col-start-1 row-start-1 group-data-[open=true]:rotate-45 group-data-[open=true]:opacity-0`} />
        <X aria-hidden="true" size={20} strokeWidth={1.75} className={`${styles.icon} col-start-1 row-start-1 -rotate-45 opacity-0 group-data-[open=true]:rotate-0 group-data-[open=true]:opacity-100`} />
      </button>
      <div
        ref={panel}
        className={`${styles.panel} absolute right-0 bottom-full w-60 origin-bottom-right pb-3`}
        inert={!visible || !open}
        onClick={(event) => {
          if (!(event.target instanceof Element) || !event.target.closest("a[href]")) return;

          cancelHoverClose();
          setOpen(false);
          if (panel.current?.contains(document.activeElement)) {
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        <ul id={listId} className={`${styles.shadow} rounded-2xl border border-line bg-paper p-1.5`}>
          {children}
        </ul>
      </div>
    </div>
  );
}
