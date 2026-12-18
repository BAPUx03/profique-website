"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export interface SplitRevealProps {
  /** Heading level or element to render. */
  as?: "h1" | "h2" | "h3" | "p" | "div";
  /** The text to reveal. The full text is exposed to assistive tech via aria-label. */
  text: string;
  /** Optional suffix that is not split, e.g. a lime full stop. */
  accent?: string;
  className?: string;
}

/**
 * Character mask reveal: each character slides up from behind its mask (yPercent 110 to 0),
 * 0.03s stagger, 0.8s, brand easing. The split is reverted on unmount.
 * With prefers-reduced-motion the element just fades in.
 */
export function SplitReveal({ as = "h1", text, accent, className = "" }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;
  const label = accent ? `${text}${accent}` : text;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" });
        return;
      }

      const target = el.querySelector<HTMLElement>("[data-split]");
      if (!target) return;

      // Created inside the useGSAP context, so revert() on unmount restores the original text.
      const split = SplitText.create(target, { type: "chars", mask: "chars" });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 0.8,
        ease: "brand",
        stagger: 0.03,
      });
    },
    { scope: ref, dependencies: [text] },
  );

  return (
    <Tag ref={ref} aria-label={label} className={className}>
      <span data-split>{text}</span>
      {accent ? (
        <span aria-hidden="true" className="text-brand-lime">
          {accent}
        </span>
      ) : null}
    </Tag>
  );
}
