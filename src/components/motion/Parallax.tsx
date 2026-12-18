"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ParallaxProps {
  children: ReactNode;
  /** Travel in percent of the element's own height, from +speed to -speed. */
  speed?: number;
  /** Optional rotation in degrees over the same scroll distance. */
  rotate?: number;
  className?: string;
}

export function Parallax({ children, speed = 10, rotate = 0, className = "" }: ParallaxProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          innerRef.current,
          { yPercent: speed, rotate: -rotate },
          {
            yPercent: -speed,
            rotate,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: rootRef, dependencies: [speed, rotate] },
  );

  return (
    <div ref={rootRef} className={className}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
