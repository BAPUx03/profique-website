"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The brands as a cinema. The section stands still while the page scrolls (CSS sticky, .pf-cinema in globals.css),
 * and each brand wipes in over the last one: the slide comes in from the right while its picture holds still inside it,
 * like a curtain drawn across. The covered brand drifts back a little. Scenes off screen are skipped by the browser.
 * Without motion the slides are simply stacked. The slides themselves come from the server (SelectedWork).
 */
export function Cinema({ count, children }: { count: number; children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", root);
        const count = root.querySelector<HTMLElement>("[data-count]");
        const bar = root.querySelector<HTMLElement>("[data-bar]");
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            onUpdate: (self) => {
              const index = Math.min(Math.round(self.progress * (slides.length - 1)), slides.length - 1);
              if (count) count.textContent = String(index + 1).padStart(2, "0");
              if (bar) bar.style.scale = `${self.progress} 1`;
            },
          },
        });
        slides.forEach((slide, index) => {
          if (index === 0) return;
          const inner = slide.querySelector("[data-slide-inner]");
          const previous = slides[index - 1].querySelector("[data-slide-inner]");
          timeline
            // x: 0 replaces the CSS translateX(100%) that holds the slide aside before the script runs; GSAP would otherwise keep it as an offset.
            .fromTo(slide, { xPercent: 100, x: 0 }, { xPercent: 0, x: 0, duration: 1 }, index - 1)
            .fromTo(inner, { xPercent: -100 }, { xPercent: 0, duration: 1 }, index - 1)
            .to(previous, { xPercent: -25, scale: 0.92, duration: 1 }, index - 1);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} data-cinema className="pf-cinema" style={{ "--slides": count } as CSSProperties}>
      <div className="pf-cinema-stage">
        {children}
        {/* Where you are in the cinema. */}
        <div aria-hidden="true" className="pf-cinema-progress pointer-events-none absolute inset-x-0 top-20 z-[20] mix-blend-difference md:top-28">
          <div className="container flex items-center gap-4 text-brand-white">
            <span className="pf-label">Selected work</span>
            <span className="relative h-px flex-1 bg-white/25">
              <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-brand-lime" />
            </span>
            <span className="pf-label tabular-nums">
              <span data-count>01</span> / {String(count).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
