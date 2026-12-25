"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { throwDot } from "@/lib/throw-dot";
import { WORDMARK } from "@/lib/wordmark";

/** The logo's own box (viewBox -2 -2 584 121) and the line the letters stand on, in its units. */
const WIDTH = 584;
const HEIGHT = 121;
const BASELINE = 92;
/** How far the pointer reaches, and how much taller the nearest letter gets. */
const REACH = 95;
const STRETCH = 0.42;

/** Left and right edge of every letter. The outlines use only absolute M and C commands, so every even number is an x. */
const LETTERS = WORDMARK.map((letter) => {
  const xs = (letter.d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number).filter((_, index) => index % 2 === 0);
  return { ...letter, left: Math.min(...xs) - 2, right: Math.max(...xs) + 2 };
});

/**
 * Full-width wordmark at the end of every page. Its letters fall in and bounce when the footer is reached,
 * stretch towards the mouse, and can be picked up and thrown around the footer (throwDot); they always come home.
 * Each letter is its own small SVG, so it moves in screen pixels. Reduced motion keeps the logo still.
 */
export function FooterWordmark() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      const room = root?.closest("footer");
      if (!root || !room || !contextSafe) return;
      const safe = contextSafe as <T extends unknown[]>(run: (...args: T) => void) => (...args: T) => void;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = gsap.utils.toArray<HTMLElement>("[data-wordmark-letter]", root);
        let releases: (() => void)[] = [];
        const drop = gsap.timeline({
          paused: true,
          // Once they have landed, they can be picked up.
          onComplete: () => {
            if (releases.length === 0) releases = letters.map((letter) => throwDot(letter, room));
          },
        });
        drop.fromTo(
          letters,
          { y: () => -root.offsetHeight * 1.6, rotation: () => gsap.utils.random(-25, 25) },
          { y: 0, rotation: 0, duration: 1.1, ease: "bounce.out", stagger: { each: 0.07, from: "random" } },
        );

        // The footer stays mounted between pages, so they fall again each time it comes into view.
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.intersectionRatio >= 0.3 && drop.progress() === 0) drop.play();
            else if (!entry.isIntersecting && !letters.some((letter) => letter.dataset.held !== undefined)) drop.pause(0);
          },
          { threshold: [0, 0.3] },
        );
        observer.observe(root);

        const stretch = (index: number, scaleY: number, calm = false) =>
          gsap.to(letters[index], { scaleY, duration: calm ? 1 : 0.35, ease: calm ? "elastic.out(1, 0.45)" : "power3.out", overwrite: "auto" });
        const onMove = safe((event: PointerEvent) => {
          if (event.pointerType !== "mouse" || drop.progress() < 1 || event.buttons) return;
          const box = root.getBoundingClientRect();
          const x = ((event.clientX - box.left) / box.width) * WIDTH - 2;
          LETTERS.forEach((letter, index) => stretch(index, 1 + STRETCH * Math.exp(-(((letter.x - x) / REACH) ** 2))));
        });
        const onLeave = safe(() => {
          if (drop.progress() === 1) LETTERS.forEach((_, index) => stretch(index, 1, true));
        });
        root.addEventListener("pointermove", onMove, { passive: true });
        root.addEventListener("pointerleave", onLeave);
        return () => {
          observer.disconnect();
          releases.forEach((release) => release());
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div className="container mt-4 pb-6 pt-[6%]">
      <div ref={rootRef} aria-hidden="true" className="relative w-full" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
        {LETTERS.map((letter) => (
          <svg
            key={letter.x}
            data-wordmark-letter
            data-cursor="Throw"
            viewBox={`${letter.left} -2 ${letter.right - letter.left} ${HEIGHT}`}
            fill="var(--brand-white)"
            fillRule="evenodd"
            className="pf-letter absolute top-0 h-full overflow-visible"
            style={{
              left: `${((letter.left + 2) / WIDTH) * 100}%`,
              width: `${((letter.right - letter.left) / WIDTH) * 100}%`,
              transformOrigin: `50% ${((BASELINE + 2) / HEIGHT) * 100}%`,
            }}
          >
            <path d={letter.d} />
          </svg>
        ))}
      </div>
    </div>
  );
}
