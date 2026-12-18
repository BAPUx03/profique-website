"use client";

import { useRef } from "react";
import type { ProcessPhase } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";

/** Phases in detail, with a lime line that draws down the left as you scroll. */
export function PhaseTimeline({ phases }: { phases: ProcessPhase[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-timeline]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative pl-8 md:pl-16">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-border">
        <div data-timeline className="h-full origin-top bg-brand-lime" />
      </div>
      <ol className="flex flex-col gap-[clamp(64px,9vw,128px)]">
        {phases.map((phase) => (
          <li key={phase.title} className="grid gap-6 md:grid-cols-12">
            <h3 className="text-[clamp(32px,4vw,56px)] md:col-span-5">{phase.title}</h3>
            <div className="md:col-span-7">
              <p className="text-lg text-brand-white/80">{phase.detail}</p>
              <p className="mt-6 font-semibold">You get</p>
              <ul className="mt-2 border-t border-border">
                {phase.outputs.map((output) => (
                  <li key={output} className="border-b border-border py-3">
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
