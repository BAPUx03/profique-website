"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ClipRevealProps {
  /** Fills the window, e.g. an image or a scene. */
  children: ReactNode;
  /** Sets the aspect ratio, e.g. "aspect-video". */
  className?: string;
}

/** Expands from an inset rounded window to full size while the content settles from 1.2 to 1. */
export function ClipReveal({ children, className = "aspect-video" }: ClipRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: rootRef.current, start: "top 95%", end: "top 35%", scrub: true },
        });
        timeline
          .fromTo(
            "[data-clip]",
            { clipPath: "inset(12% 15% 12% 15% round 24px)" },
            { clipPath: "inset(0% 0% 0% 0% round 24px)" },
            0,
          )
          .fromTo("[data-zoom]", { scale: 1.2 }, { scale: 1 }, 0);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <div data-clip className="absolute inset-0 overflow-hidden rounded-[24px]">
        <div data-zoom className="absolute inset-0">
          {children}
        </div>
      </div>
    </div>
  );
}
