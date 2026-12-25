"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A page title made of giant stacked words, the last one ending in the lime dot. The section stands still while the
 * page scrolls (CSS sticky) and the words peel away upwards one after another, top first, uncovering the page below.
 * Without motion the words simply stand. `label` is what screen readers hear as the title.
 */
export function PeelWords({ words, label, intro }: { words: string[]; label: string; intro: string }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<HTMLElement>("[data-peel]", rootRef.current);
        const timeline = gsap.timeline({
          defaults: { ease: "power2.in" },
          scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        lines.forEach((line, index) => {
          timeline.to(line, { yPercent: -60, rotationX: 75, opacity: 0, transformOrigin: "50% 0%", duration: 1 }, index * 0.7);
        });
        timeline.to("[data-peel-intro]", { opacity: 0, y: -40, duration: 1 }, ">-0.6");
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} data-chapter={label} className="relative h-[220svh]">
      <div className="container sticky top-0 flex h-svh flex-col justify-center pt-16 [perspective:1200px]">
        <h1 aria-label={label} className="pf-display text-[clamp(44px,min(12.5vw,11.5svh),200px)] leading-[0.86]">
          {words.map((word, index) => (
            <span key={word} data-peel aria-hidden="true" className="block whitespace-nowrap">
              {word}
              {index === words.length - 1 ? <span className="pf-dot" /> : null}
            </span>
          ))}
        </h1>
        <p data-peel-intro className="mt-8 max-w-[48ch] text-lg text-brand-white/80">
          {intro}
        </p>
      </div>
    </section>
  );
}
