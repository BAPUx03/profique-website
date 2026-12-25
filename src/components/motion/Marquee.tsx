"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop at base speed. */
  duration?: number;
  /** Base direction: 1 moves left, -1 moves right. */
  direction?: 1 | -1;
  pauseOnHover?: boolean;
  className?: string;
}

/**
 * Seamless infinite loop. Scroll velocity speeds it up and scroll direction flips it.
 * Under reduced motion it stays still and can be scrolled by hand.
 */
export function Marquee({
  children,
  duration = 30,
  direction = 1,
  pauseOnHover = false,
  className = "",
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;

      const mm = gsap.matchMedia();
      // Still, the row scrolls by hand, so the keyboard needs to reach it too.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        root.tabIndex = 0;
        return () => root.removeAttribute("tabindex");
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(track, { xPercent: -50, duration, ease: "none", repeat: -1 });
        // Start far into the timeline so it can also run backwards without hitting zero.
        loop.totalTime(duration * 1000);

        let sign: number = direction;
        let hovered = false;
        let boost = 0;
        loop.timeScale(sign);

        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            sign = self.direction * direction;
            boost = Math.min(Math.abs(self.getVelocity()) / 400, 5);
          },
        });

        const tick = () => {
          if (!trigger.isActive) return;
          boost *= 0.94;
          const target = hovered ? 0 : sign * (1 + boost);
          loop.timeScale(gsap.utils.interpolate(loop.timeScale(), target, 0.1));
        };
        gsap.ticker.add(tick);

        const enter = () => {
          hovered = pauseOnHover;
        };
        const leave = () => {
          hovered = false;
        };
        root.addEventListener("pointerenter", enter);
        root.addEventListener("pointerleave", leave);

        return () => {
          gsap.ticker.remove(tick);
          root.removeEventListener("pointerenter", enter);
          root.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: rootRef, dependencies: [duration, direction, pauseOnHover] },
  );

  return (
    <div ref={rootRef} className={`overflow-hidden motion-reduce:overflow-x-auto ${className}`}>
      <div ref={trackRef} className="flex w-max">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
