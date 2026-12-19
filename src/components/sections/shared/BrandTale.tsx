"use client";

import { useRef } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/** The story behind a brand in a few short lines. The words light up while the visitor scrolls, and the studio icon turns beside them. */
export function BrandTale({ lines, name }: { lines: string[]; name: string }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits = gsap.utils.toArray<HTMLElement>("[data-tale]").map((line) => {
          const split = SplitText.create(line, { type: "words", aria: "none" });
          gsap.fromTo(
            split.words,
            { opacity: 0.2, y: 14 },
            { opacity: 1, y: 0, ease: "none", stagger: 0.1, scrollTrigger: { trigger: line, start: "top 88%", end: "bottom 58%", scrub: 0.4 } },
          );
          return split;
        });
        gsap.fromTo("[data-tale-icon]", { rotation: -50 }, { rotation: 40, ease: "none", scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        return () => splits.forEach((split) => split.revert());
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} data-brand-tale aria-label={`The story of ${name}`} className="container grid gap-8 py-[clamp(72px,12vw,180px)] md:grid-cols-12">
      <div className="md:col-span-3">
        <div className="w-24 md:sticky md:top-32 md:w-[min(14vw,190px)]">
          <div data-tale-icon>
            <PfIcon ring="#ffffff" className="block w-full" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-[clamp(20px,2.6vw,40px)] md:col-span-9">
        {lines.map((line, index) => (
          <p
            key={line}
            data-tale
            className={`max-w-[24ch] font-heading text-[clamp(30px,4.6vw,72px)] font-bold leading-[1.08] tracking-[-0.035em] ${index === lines.length - 1 ? "text-brand-lime" : ""}`}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
