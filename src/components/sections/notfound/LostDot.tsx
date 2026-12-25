"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { throwDot } from "@/lib/throw-dot";

/**
 * The full stop of "404" has fallen off: it drops from the title, bounces and lies on the floor of the page.
 * Pick it up and throw it, and it finds its way home to the end of the title (throwDot). Reduced motion keeps it in place.
 */
export function LostDot() {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const dot = ref.current;
    const room = dot?.closest("main");
    if (!dot || !room) return;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      let letGo: (() => void) | undefined;
      const floor = () => room.getBoundingClientRect().bottom - dot.getBoundingClientRect().bottom - 32;
      gsap
        .timeline({ delay: 1.1, onComplete: () => void (letGo = throwDot(dot, room)) })
        .to(dot, { y: floor, x: () => window.innerWidth * 0.12, duration: 1.1, ease: "bounce.out" });
      return () => letGo?.();
    });
  });
  return <span ref={ref} data-cursor="Throw" className="pf-dot" />;
}
