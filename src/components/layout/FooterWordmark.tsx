"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { WORDMARK } from "@/lib/wordmark";

/** The line the letters stand on, in the units of the logo. */
const BASELINE = 92;
/** How far the pointer reaches, and how much taller the nearest letter gets. */
const REACH = 95;
const STRETCH = 0.42;

/** Full-width wordmark. The letters rise when the end of the page is reached and stretch towards the pointer. A tap sends a wave through them. */
export function FooterWordmark() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      const svg = root?.querySelector("svg");
      if (!root || !svg || !contextSafe) return;
      const safe = contextSafe as <T extends unknown[]>(run: (...args: T) => void) => (...args: T) => void;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = gsap.utils.toArray<SVGPathElement>("[data-letter]", root);
        letters.forEach((letter, index) => gsap.set(letter, { svgOrigin: `${WORDMARK[index].x} ${BASELINE}` }));
        const rise = gsap
          .timeline({ paused: true })
          .fromTo(letters, { y: 150 }, { y: 0, duration: 0.9, ease: "brand", stagger: 0.05 })
          .fromTo(letters, { scaleY: 1 }, { scaleY: 1.22, duration: 0.2, ease: "power2.out", stagger: 0.045, yoyo: true, repeat: 1, immediateRender: false }, 0.75);

        // The footer stays mounted between pages, so it plays again each time it comes into view.
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.intersectionRatio >= 0.2 && rise.progress() === 0) rise.play();
            else if (!entry.isIntersecting) rise.pause(0);
          },
          { threshold: [0, 0.2] },
        );
        observer.observe(root);

        const stretch = (index: number, scaleY: number, calm = false) =>
          gsap.to(letters[index], { scaleY, duration: calm ? 1 : 0.35, ease: calm ? "elastic.out(1, 0.45)" : "power3.out", overwrite: "auto" });
        const onMove = safe((event: PointerEvent) => {
          if (event.pointerType !== "mouse" || rise.progress() < 1) return;
          const box = svg.getBoundingClientRect();
          const x = ((event.clientX - box.left) / box.width) * 584 - 2;
          WORDMARK.forEach((letter, index) => stretch(index, 1 + STRETCH * Math.exp(-(((letter.x - x) / REACH) ** 2))));
        });
        const onLeave = safe(() => {
          if (rise.progress() === 1) WORDMARK.forEach((_, index) => stretch(index, 1, true));
        });
        const onDown = safe((event: PointerEvent) => {
          if (event.pointerType !== "mouse" && rise.progress() === 1) rise.play(0.75);
        });
        root.addEventListener("pointermove", onMove, { passive: true });
        root.addEventListener("pointerleave", onLeave);
        root.addEventListener("pointerdown", onDown, { passive: true });
        return () => {
          observer.disconnect();
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
          root.removeEventListener("pointerdown", onDown);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} aria-hidden="true" className="container mt-4 overflow-hidden pb-6 pt-[6%]">
      <svg viewBox="-2 -2 584 121" fill="var(--brand-white)" fillRule="evenodd" className="block h-auto w-full overflow-visible">
        {WORDMARK.map((letter) => (
          <path key={letter.x} data-letter d={letter.d} />
        ))}
      </svg>
    </div>
  );
}
