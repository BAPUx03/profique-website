"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE = "a, button, [role='button'], label, summary, select";
const TYPING = "input, textarea, [contenteditable='true']";

/**
 * The studio dot as the cursor. It follows with a little lag and changes over what it is on:
 * a ring over links and buttons, a lime disc with a word over anything with data-cursor="View",
 * gone over text fields. Black over light backgrounds ([data-focus="dark"] or a soft or lime page).
 * It also tells pill buttons where the pointer came in, so their fill grows from there (.pf-btn::after).
 * Fine pointers without reduced motion only; everyone else keeps the system cursor.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    const root = document.documentElement;
    if (!dot || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("pf-cursor");
    const label = dot.firstElementChild as HTMLElement;
    const toX = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3" });
    const toY = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3" });

    // Where the pointer crossed the edge of a pill button, in its own pixels.
    const markEdge = (button: HTMLElement, event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      button.style.setProperty("--ex", `${event.clientX - box.left}px`);
      button.style.setProperty("--ey", `${event.clientY - box.top}px`);
    };

    let pointer = { x: -1, y: -1 };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      dot.dataset.shown = "";
      toX(event.clientX);
      toY(event.clientY);
    };

    // What the dot is over decides its shape and its ink.
    const read = (target: Element | null) => {
      if (!target) return;
      const named = target.closest<HTMLElement>("[data-cursor]");
      dot.dataset.mode = target.closest(TYPING) ? "hidden" : named ? "label" : target.closest(INTERACTIVE) ? "link" : "";
      label.textContent = named?.dataset.cursor ?? "";
      dot.dataset.ink = target.closest('[data-focus="dark"]') || root.dataset.tone ? "dark" : "";
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element;
      const button = target.closest<HTMLElement>(".pf-btn");
      if (button && !button.contains(event.relatedTarget as Node)) markEdge(button, event);
      read(target);
    };

    // Scrolling moves the page under a resting pointer, and the page colour may change with it.
    let frame = 0;
    const onScroll = () => {
      if (frame || pointer.x < 0) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        read(document.elementFromPoint(pointer.x, pointer.y));
      });
    };

    const onOut = (event: PointerEvent) => {
      const button = (event.target as Element).closest<HTMLElement>(".pf-btn");
      if (button && !button.contains(event.relatedTarget as Node)) markEdge(button, event);
      if (!event.relatedTarget) delete dot.dataset.shown;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("pf-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pf-cursor-dot">
      <span />
    </div>
  );
}
