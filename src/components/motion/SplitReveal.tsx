"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

export interface SplitRevealProps {
  /** Heading level or element to render. */
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  /** Optional suffix, e.g. a lime full stop. */
  accent?: string;
  /** Characters for short titles, words for longer lines that need to wrap. */
  by?: "chars" | "words";
  className?: string;
}

/**
 * Mask reveal: pieces slide up from behind their masks once the element is in view
 * and the preloader is out of the way. Reverted on unmount. Reduced motion gets a 0.3s fade.
 */
export function SplitReveal({ as: Tag = "h1", text, accent, by = "chars", className = "" }: SplitRevealProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const target = el?.querySelector<HTMLElement>("[data-split]");
      if (!el || !target) return;

      // Must get the contextSafe of the matchMedia callback it runs in. The outer one would make the two
      // contexts contain each other, and reverting them would then never end.
      const playInView = (tween: gsap.core.Tween, contextSafe?: gsap.ContextSafeFunc) =>
        onIntroReady(
          (contextSafe ?? ((run) => run))(() => {
            ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tween.play() });
          }) as () => void,
        );

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", (_context, contextSafe) =>
        playInView(gsap.from(el, { opacity: 0, duration: 0.3, ease: "power1.out", paused: true }), contextSafe),
      );
      mm.add("(prefers-reduced-motion: no-preference)", (_context, contextSafe) => {
        const split = SplitText.create(target, {
          type: by === "chars" ? "words,chars" : "words",
          mask: by,
          charsClass: "pf-split",
          wordsClass: by === "words" ? "pf-split" : "",
          aria: "none",
        });
        const unsubscribe = playInView(
          gsap.from(by === "chars" ? split.chars : split.words, {
            yPercent: 110,
            duration: 0.8,
            ease: "brand",
            stagger: by === "chars" ? 0.03 : 0.06,
            paused: true,
          }),
          contextSafe,
        );
        return () => {
          unsubscribe();
          split.revert();
        };
      });
    },
    { scope: ref, dependencies: [text, by], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">
        {text}
        {accent}
      </span>
      <span aria-hidden="true">
        <span data-split>{text}</span>
        {accent ? <span className="text-brand-lime">{accent}</span> : null}
      </span>
    </Tag>
  );
}
