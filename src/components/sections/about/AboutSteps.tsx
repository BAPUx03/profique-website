"use client";

import { SplitReveal } from "@/components/motion/SplitReveal";
import { useRef } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { processPhases } from "@/content/process";
import { gsap, useGSAP } from "@/lib/gsap";

/** The four phases on one line that fills with lime on scroll: downwards on phones, sideways on wide screens. */
export function AboutSteps() {
  const rootRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 1024px)", motion: "(prefers-reduced-motion: no-preference)" }, (context) => {
        const { wide, motion } = context.conditions as { wide: boolean; motion: boolean };
        if (!motion) return;
        const axis = wide ? "scaleX" : "scaleY";
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: rootRef.current, start: "top 80%", end: wide ? "bottom 60%" : "bottom 65%", scrub: 0.5 },
        });
        timeline.fromTo("[data-step-fill]", { [axis]: 0 }, { [axis]: 1, duration: 4 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step-dot]").forEach((dot, index) => {
          timeline.fromTo(dot, { scale: 0.4, backgroundColor: "#424242" }, { scale: 1, backgroundColor: "#d7ff00", duration: 0.3 }, index);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section className="container py-(--section-space)">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SplitReveal as="h2" by="words" text="From first call to finished files." className="max-w-[16ch]" />
        <TransitionLink href="/process" className="group self-start py-2 font-bold no-underline md:self-auto">
          <span className="draw-underline">See the full process →</span>
        </TransitionLink>
      </div>
      <ol ref={rootRef} className="relative mt-10 grid gap-10 md:mt-16 lg:grid-cols-4 lg:gap-8">
        <li role="presentation" aria-hidden="true" className="absolute bottom-0 left-[9px] top-2 w-0.5 bg-border lg:bottom-auto lg:left-0 lg:right-0 lg:top-[9px] lg:h-0.5 lg:w-auto">
          <span data-step-fill className="block size-full origin-top bg-brand-lime lg:origin-left" />
        </li>
        {processPhases.map((phase) => (
          <li key={phase.title} className="relative pl-10 lg:pl-0 lg:pt-12">
            <span data-step-dot aria-hidden="true" className="absolute left-0 top-1.5 size-5 rounded-full bg-brand-lime ring-8 ring-brand-black lg:top-0" />
            <h3>{phase.title}</h3>
            <p className="mt-2 text-brand-white/80">{phase.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
