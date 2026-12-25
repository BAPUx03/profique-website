"use client";

import { useId, useRef, type CSSProperties } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { processPhases } from "@/content/process";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Wide screens: a wave across, through four stops (viewBox 1000 x 500). Phones: a wave down the left edge (viewBox 100 x 1000). */
const WIDE = "M-20 300 C40 330 80 330 110 330 C200 330 280 170 370 170 C460 170 540 330 630 330 C720 330 800 170 890 170 C940 170 980 200 1020 220";
const TALL = "M50 -20 C50 60 30 90 30 125 C30 220 70 280 70 375 C70 470 30 530 30 625 C30 720 70 780 70 875 C70 940 50 980 50 1020";
const STOPS = [
  { x: 110, y: 330, tallX: 30, tallY: 125 },
  { x: 370, y: 170, tallX: 70, tallY: 375 },
  { x: 630, y: 330, tallX: 30, tallY: 625 },
  { x: 890, y: 170, tallX: 70, tallY: 875 },
];

/**
 * The four phases on one line that draws itself as the page scrolls, with the studio dot riding its tip.
 * When the dot reaches a stop, that phase unfolds beside it. The section stands still meanwhile (CSS sticky, .pf-process).
 * Without scripts or with reduced motion the whole line and every phase are simply there.
 * With `outputs` (the Process page) each phase also shows what you get, as little stickers that land as it unfolds.
 */
export function ProcessPath({ outputs = false }: { outputs?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      gsap.matchMedia().add(
        { wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)", tall: "(max-width: 767px) and (prefers-reduced-motion: no-preference)" },
        (context) => {
          const wide = Boolean(context.conditions?.wide);
          const path = root.querySelector<SVGPathElement>(wide ? "[data-wide]" : "[data-tall]");
          // The lime line is revealed by a clip that grows along it: the wide line only moves right, the tall one only down.
          const clip = root.querySelector<SVGRectElement>(wide ? "[data-wide-clip]" : "[data-tall-clip]");
          const dot = root.querySelector<HTMLElement>("[data-path-dot]");
          const cards = gsap.utils.toArray<HTMLElement>("[data-phase]", root);
          if (!path || !dot || !clip) return;
          root.dataset.motion = "";
          clip.setAttribute(wide ? "width" : "height", "0");
          const total = path.getTotalLength();
          const [width, height] = wide ? [1000, 500] : [100, 1000];
          // How far along the line each stop is: the sampled point nearest to it.
          const reach = STOPS.map((stop) => {
            let best = 0;
            let bestDistance = Infinity;
            for (let step = 0; step <= 400; step++) {
              const point = path.getPointAtLength((step / 400) * total);
              const distance = Math.hypot(point.x - (wide ? stop.x : stop.tallX), point.y - (wide ? stop.y : stop.tallY));
              if (distance < bestDistance) [best, bestDistance] = [step / 400, distance];
            }
            return best;
          });

          const trigger = ScrollTrigger.create({
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            onUpdate: (self) => {
              // A little ahead of the scroll at the start, so the line is already on its way when the section settles.
              const progress = Math.min(self.progress * 1.08, 1);
              const point = path.getPointAtLength(progress * total);
              clip.setAttribute(wide ? "width" : "height", String(progress >= 1 ? 1100 : (wide ? point.x : point.y) + 40));
              dot.style.left = `${(point.x / width) * 100}%`;
              dot.style.top = `${(point.y / height) * 100}%`;
              cards.forEach((card, index) => card.toggleAttribute("data-open", progress >= reach[index] - 0.01));
            },
          });
          return () => {
            trigger.kill();
            delete root.dataset.motion;
            cards.forEach((card) => card.removeAttribute("data-open"));
            clip.setAttribute(wide ? "width" : "height", "1100");
          };
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} data-chapter="Process" className="pf-process relative">
      <div className="pf-process-stage container flex flex-col pb-10 pt-24 md:pt-32">
        <div className="flex items-end justify-between gap-6">
          <h2 className="max-w-[12ch]">Four phases. No surprises.</h2>
          <TransitionLink href="/process" className="group hidden py-1 font-bold no-underline md:inline-block">
            <span className="draw-underline">How we work →</span>
          </TransitionLink>
        </div>
        <div className="relative mt-8 flex-1 md:mt-4">
          <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 hidden size-full overflow-visible md:block">
            <path d={WIDE} fill="none" stroke="var(--border)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <clipPath id={`${id}-wide`}>
              <rect data-wide-clip x="-40" y="-100" width="1100" height="700" />
            </clipPath>
            <path data-wide d={WIDE} fill="none" stroke="var(--brand-lime)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" clipPath={`url(#${id}-wide)`} />
          </svg>
          <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-y-0 left-0 w-14 overflow-visible md:hidden">
            <path d={TALL} fill="none" stroke="var(--border)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <clipPath id={`${id}-tall`}>
              <rect data-tall-clip x="-100" y="-40" width="300" height="1100" />
            </clipPath>
            <path data-tall d={TALL} fill="none" stroke="var(--brand-lime)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" clipPath={`url(#${id}-tall)`} />
          </svg>
          {/* The dot's box matches the line's own box, so its position along the line is a share of it. */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 md:inset-x-0 md:w-auto">
            <span data-path-dot className="pf-process-dot absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime shadow-[0_0_0_6px_rgb(215_255_0_/_0.18)]" />
          </span>
          <ol>
            {processPhases.map((phase, index) => {
              const stop = STOPS[index];
              const above = stop.y < 250;
              return (
                <li
                  key={phase.title}
                  data-phase
                  data-above={above || undefined}
                  className="pf-phase"
                  style={{ "--x": `${stop.x / 10}%`, "--y": `${stop.y / 5}%`, "--tall-y": `${stop.tallY / 10}%` } as CSSProperties}
                >
                  <span className="pf-label text-brand-lime">{phase.index}</span>
                  <h3 className="mt-1 text-[clamp(22px,2.2vw,32px)]">{phase.title}</h3>
                  <p className={`mt-2 text-[15px] leading-[1.5] text-brand-white/75 ${outputs ? "md:hidden" : ""}`}>{phase.summary}</p>
                  {outputs ? (
                    <ul className="mt-3 hidden flex-wrap gap-1.5 md:flex">
                      {phase.outputs.map((output, outputIndex) => (
                        <li
                          key={output}
                          className="pf-sticker rounded-pill bg-brand-lime px-2.5 py-1 text-[12px] font-bold leading-tight text-brand-black"
                          style={{ "--turn": `${(outputIndex % 2 ? 1 : -1) * (2 + outputIndex)}deg`, "--delay": `${300 + outputIndex * 120}ms` } as CSSProperties}
                        >
                          {output}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
