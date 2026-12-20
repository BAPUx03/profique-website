"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

export interface SplitRevealProps {
  /** Heading level or element to render. */
  as?: "h1" | "h2" | "h3" | "p";
  /** A full stop at the end becomes the lime dot. */
  text: string;
  /** Characters for short titles, words for longer lines that need to wrap. */
  by?: "chars" | "words";
  id?: string;
  className?: string;
}

/**
 * Mask reveal: pieces slide up from behind their masks once the element is in view and the preloader is out of the way.
 * Then the lime dot drops in and ends the sentence. Reverted on unmount. With reduced motion the text is simply there.
 */
export function SplitReveal({ as: Tag = "h1", text, by = "chars", id, className = "" }: SplitRevealProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const hasDot = text.endsWith(".");
  const words = (hasDot ? text.slice(0, -1) : text).split(" ");
  const lastWord = words.pop();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      // Must get the contextSafe of the matchMedia callback it runs in. The outer one would make the two
      // contexts contain each other, and reverting them would then never end.
      const playInView = (timeline: gsap.core.Timeline, contextSafe?: gsap.ContextSafeFunc) =>
        onIntroReady(
          (contextSafe ?? ((run) => run))(() => {
            ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => timeline.play() });
          }) as () => void,
        );

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (_context, contextSafe) => {
        const split = SplitText.create(el.querySelectorAll("[data-split]"), {
          type: by === "chars" ? "words,chars" : "words",
          mask: by,
          charsClass: "pf-split",
          wordsClass: by === "words" ? "pf-split" : "",
          aria: "none",
        });
        const timeline = gsap.timeline({ paused: true }).from(by === "chars" ? split.chars : split.words, {
          yPercent: 110,
          duration: 0.8,
          ease: "brand",
          stagger: by === "chars" ? 0.03 : 0.06,
        });
        const dot = el.querySelector("[data-dot]");
        if (dot) {
          timeline
            .from(dot, { yPercent: -420, duration: 0.32, ease: "power2.in" }, "-=0.55")
            .from(dot, { opacity: 0, duration: 0.1 }, "<")
            .to(dot, { scaleX: 1.35, scaleY: 0.6, duration: 0.07, yoyo: true, repeat: 1 });
        }
        const unsubscribe = playInView(timeline, contextSafe);
        return () => {
          unsubscribe();
          split.revert();
        };
      });
    },
    { scope: ref, dependencies: [text, by], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.length > 0 ? <span data-split>{words.join(" ")}</span> : null}
        {words.length > 0 ? " " : null}
        <span className="whitespace-nowrap">
          <span data-split>{lastWord}</span>
          {hasDot ? <span data-dot className="pf-dot" /> : null}
        </span>
      </span>
    </Tag>
  );
}
