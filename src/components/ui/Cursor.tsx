"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type CursorState = "default" | "link" | "view" | "text";

const TEXT_FIELD_SELECTOR = "input, textarea, select, [contenteditable='true']";

/** Maps the element under the pointer to a cursor state via data-cursor and text fields. */
function resolveState(target: Element | null): CursorState {
  if (!target) return "default";
  if (target.closest(TEXT_FIELD_SELECTOR)) return "text";

  const value = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
  if (value === "view") return "view";
  if (value === "link") return "link";
  return "default";
}

/**
 * Custom cursor: an 8px white dot that tracks the pointer exactly, plus a 36px ring that follows with lag.
 * Only on fine-pointer devices without reduced motion. The native cursor is hidden only in that case.
 * States come from [data-cursor="link" | "view"] and text fields. Blend mode is difference, except in view state.
 */
export function Cursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!wrapper || !dot || !ring) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const root = document.documentElement;
    root.classList.add("pf-custom-cursor");

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });

    const show = () => gsap.to(wrapper, { opacity: 1, duration: 0.15 });
    const hide = () => gsap.to(wrapper, { opacity: 0, duration: 0.15 });

    const onMove = (event: PointerEvent) => {
      gsap.set(dot, { x: event.clientX, y: event.clientY });
      ringX(event.clientX);
      ringY(event.clientY);
      show();
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const label = ring.firstElementChild;
      const text = target?.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel ?? "View";
      if (label && label.textContent !== text) label.textContent = text;
      wrapper.dataset.state = resolveState(target);
    };

    root.addEventListener("pointerleave", hide);
    root.addEventListener("pointerenter", show);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", hide);
      root.removeEventListener("pointerenter", show);
      root.classList.remove("pf-custom-cursor");
      gsap.killTweensOf([dot, ring, wrapper]);
    };
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden="true" className="pf-cursor" data-state="default">
      <div ref={dotRef} className="pf-cursor-dot" />
      <div ref={ringRef} className="pf-cursor-ring">
        <span className="pf-cursor-label">View</span>
      </div>
    </div>
  );
}
