"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Starts tilted in 3D and straightens as it reaches the centre of the viewport. */
export function TiltIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          innerRef.current,
          { rotateX: 8, rotateZ: -3, y: 80 },
          {
            rotateX: 0,
            rotateZ: 0,
            y: 0,
            ease: "none",
            // The static wrapper is the trigger, so the tilt never shifts its own measurements.
            scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "center center", scrub: true },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`[perspective:1000px] ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
