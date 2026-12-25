"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Its [data-rise] children grow up from the floor one after another, tied to scroll. Without motion they simply stand. */
export function RiseColumns({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-rise]",
          { scaleY: 0 },
          { scaleY: 1, ease: "power2.out", stagger: 0.15, transformOrigin: "50% 100%", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 70%", scrub: 0.5 } },
        );
      });
    },
    { scope: ref },
  );
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
