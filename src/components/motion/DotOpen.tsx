"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** The content starts as a small dot and opens to its full size while it scrolls into view. */
export function DotOpen({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "circle(3% at 50% 30%)" },
        { clipPath: "circle(125% at 50% 30%)", ease: "power1.in", scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: 0.3 } },
      );
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
