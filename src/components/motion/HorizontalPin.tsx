"use client";

import { Children, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface HorizontalPinProps {
  children: ReactNode;
  /** Accessible name of the scrollable region. */
  label: string;
  /** Rendered above the track and pinned with it. */
  header: ReactNode;
}

/**
 * From 768px up: the section sticks and vertical scroll moves the track sideways.
 * Sticking is CSS, so the browser holds it in place without layout shifts. The root gets the extra height.
 * Below that, or with reduced motion: a native swipe carousel with scroll snapping.
 */
export function HorizontalPin({ children, label, header }: HorizontalPinProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!root || !viewport || !track) return;
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
        // Swiped by hand: the line follows the carousel and starts at the share of the first card.
        const follow = () => {
          const first = viewport.clientWidth / viewport.scrollWidth;
          const share = viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth);
          gsap.set("[data-pin-progress]", { scaleX: first + (1 - first) * share });
        };
        follow();
        viewport.addEventListener("scroll", follow, { passive: true });
        return () => viewport.removeEventListener("scroll", follow);
      });
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        viewport.scrollLeft = 0;
        const distance = () => Math.max(0, track.offsetWidth - viewport.clientWidth);
        const setHeight = () => {
          root.style.height = `calc(100svh + ${distance()}px)`;
        };
        setHeight();
        ScrollTrigger.addEventListener("refreshInit", setHeight);
        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set("[data-pin-progress]", { scaleX: self.progress }),
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-pin-panel]").forEach((panel, index) => {
          if (index === 0) return;
          gsap.fromTo(
            panel.firstElementChild,
            { scale: 0.94 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: slide,
                start: "left right",
                end: "center center",
                scrub: true,
              },
            },
          );
        });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", setHeight);
          root.style.height = "";
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <div
        className="flex flex-col justify-center gap-8 overflow-hidden py-16 md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:h-svh md:motion-safe:pb-0 md:motion-safe:pt-16"
      >
        <div className="container w-full">
          {header}
          <div aria-hidden="true" className="mt-6 h-0.5 bg-border">
            <div data-pin-progress className="h-full origin-left scale-x-0 bg-brand-lime" />
          </div>
        </div>
        <div
          ref={viewportRef}
          role="region"
          aria-label={label}
          tabIndex={0}
          className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:motion-safe:snap-none md:motion-safe:overflow-x-hidden"
        >
          <div
            ref={trackRef}
            className="flex w-max gap-4 px-[max(var(--gutter),calc((100vw-var(--container))/2))] md:gap-6"
          >
            {Children.map(children, (child) => (
              <div data-pin-panel className="w-[82vw] shrink-0 snap-center md:w-[min(70vw,1000px)]">
                {child}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
