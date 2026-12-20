"use client";

import { SplitReveal } from "@/components/motion/SplitReveal";
import { useId, useRef } from "react";
import { RevealItems } from "@/components/motion/RevealItems";
import { Logo } from "@/components/ui/Logo";
import { logoNotes, logoSizes } from "@/content/about";
import { gsap, useGSAP } from "@/lib/gsap";
import { MARK } from "@/lib/mark";

/** The line between the p and the F, in the units of the mark. */
const SEAM = 73.5;

/** How our own logo is built: the p and the F slide together on scroll and become one mark. */
export function AboutLogo() {
  const rootRef = useRef<HTMLElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: "[data-logo-stage]", start: "top 85%", end: "center 50%", scrub: 0.5 },
          })
          .fromTo("[data-logo-p]", { x: -34, opacity: 0.25 }, { x: 0, opacity: 1, duration: 0.7 }, 0)
          .fromTo("[data-logo-f]", { x: 34, opacity: 0.25 }, { x: 0, opacity: 1, duration: 0.7 }, 0)
          .fromTo("[data-logo-whole]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.7)
          .fromTo(
            "[data-logo-echo]",
            { scale: 1, opacity: 0, svgOrigin: "74 59.5" },
            { scale: (index: number) => 1.18 + index * 0.18, opacity: (index: number) => 0.5 - index * 0.15, duration: 0.3 },
            0.7,
          );
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} aria-labelledby="about-logo" className="overflow-hidden bg-surface">
      <div className="container grid items-center gap-10 py-(--section-space) md:grid-cols-2 md:gap-12 lg:gap-20">
        <div data-logo-stage className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-brand-black md:rounded-[32px]">
          <svg viewBox="-46 -60.5 240 240" fill="none" role="img" aria-label="The PROFIQUE logo, built from the letters p and F" className="absolute inset-0 size-full">
            <defs>
              <clipPath id={`${id}-p`}>
                <rect x="-2" y="-4" width={SEAM + 2} height="128" />
              </clipPath>
              <clipPath id={`${id}-f`}>
                <rect x={SEAM} y="-4" width="80" height="128" />
              </clipPath>
            </defs>
            {[0, 1, 2].map((echo) => (
              <path key={echo} data-logo-echo d={MARK} stroke="var(--brand-lime)" strokeWidth="0.8" opacity="0" />
            ))}
            <g data-logo-p>
              <path d={MARK} fill="var(--brand-white)" clipPath={`url(#${id}-p)`} />
            </g>
            <g data-logo-f>
              <path d={MARK} fill="var(--brand-lime)" clipPath={`url(#${id}-f)`} />
            </g>
            <path data-logo-whole d={MARK} fill="var(--brand-lime)" />
          </svg>
        </div>

        <div>
          <SplitReveal as="h2" by="words" id="about-logo" text="Our logo follows our own rules." />
          <RevealItems className="mt-8 border-t border-border md:mt-10">
            {logoNotes.map((note) => (
              <li key={note.title} className="border-b border-border py-5">
                <h3>{note.title}</h3>
                <p className="mt-1.5 text-brand-white/80">{note.text}</p>
              </li>
            ))}
          </RevealItems>
        </div>

        <div className="rounded-[24px] bg-brand-lime p-6 text-brand-black md:col-span-2 md:rounded-[32px] md:p-10">
          <h3>Clear at every size</h3>
          <RevealItems className="mt-8 grid grid-cols-2 items-end gap-x-4 gap-y-8 sm:grid-cols-4">
            {logoSizes.map((size) => (
              <li key={size.label}>
                <Logo variant="mark" color="black" height={size.height} alt="" />
                <p className="mt-4 text-[15px] font-semibold">{size.label}</p>
              </li>
            ))}
          </RevealItems>
        </div>
      </div>
    </section>
  );
}
