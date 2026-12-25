"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The full stop of a title that chases the mouse around its section and drops back into place when the mouse leaves.
 * Touch and reduced motion leave it where it is.
 */
export function ChasingDot() {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const dot = ref.current;
    const room = dot?.closest("section, header");
    if (!dot || !room) return;
    gsap.matchMedia().add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const toX = gsap.quickTo(dot, "x", { duration: 0.9, ease: "power3" });
      const toY = gsap.quickTo(dot, "y", { duration: 0.9, ease: "power3" });
      const grow = gsap.quickTo(dot, "scale", { duration: 0.6, ease: "power3" });
      const onMove = (event: Event) => {
        const { clientX, clientY } = event as PointerEvent;
        const box = dot.getBoundingClientRect();
        // Its own resting place, without the movement it already has.
        const homeX = box.left + box.width / 2 - Number(gsap.getProperty(dot, "x"));
        const homeY = box.top + box.height / 2 - Number(gsap.getProperty(dot, "y"));
        toX(clientX - homeX);
        toY(clientY - homeY);
        grow(2.2);
      };
      const onLeave = () => {
        toX(0);
        toY(0);
        grow(1);
      };
      room.addEventListener("pointermove", onMove, { passive: true });
      room.addEventListener("pointerleave", onLeave);
      return () => {
        room.removeEventListener("pointermove", onMove);
        room.removeEventListener("pointerleave", onLeave);
      };
    });
  });
  return <span ref={ref} className="pf-dot relative z-10" />;
}
