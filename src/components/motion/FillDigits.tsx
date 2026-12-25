"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Giant outlined numbers that fill with lime from the bottom, one after another, as the page scrolls.
 * Each number is drawn twice: the outline, and a lime copy whose clip rises. Without motion they are filled.
 */
export function FillDigits({ digits }: { digits: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fill]",
          { clipPath: "inset(100% 0 0 0)" },
          { clipPath: "inset(0% 0 0 0)", ease: "none", stagger: 0.5, scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 25%", scrub: 0.4 } },
        );
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden="true" className="grid grid-cols-2 gap-x-4 md:grid-cols-4">
      {digits.map((digit) => (
        <span key={digit} className="relative block font-heading text-[clamp(96px,15vw,240px)] font-extrabold leading-[0.85] tracking-[-0.06em]">
          <span className="block text-transparent [-webkit-text-stroke:2px_var(--brand-lime)]">{digit}</span>
          <span data-fill className="absolute inset-0 block text-brand-lime">
            {digit}
          </span>
        </span>
      ))}
    </div>
  );
}
