"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface SlideLinesProps {
  lines: [string, string];
  /** Placed right after the second line, e.g. a full stop of its own. */
  end?: ReactNode;
  className?: string;
}

/** Two headline lines that slide in from opposite sides, tied to scroll. */
export function SlideLines({ lines, end, className = "" }: SlideLinesProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-slide-line]").forEach((line, index) => {
          gsap.fromTo(
            line,
            { xPercent: index === 0 ? -15 : 15 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <h2 ref={ref} className={className}>
      <span data-slide-line className="block">
        {lines[0]}{" "}
      </span>
      <span data-slide-line className="block">
        {lines[1]}
        {end}
      </span>
    </h2>
  );
}
