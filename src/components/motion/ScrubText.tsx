"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

interface ScrubTextProps {
  /** Plain words, or words with inline pictures ([data-scrub-media]) between them. */
  children: ReactNode;
  as?: "p" | "h2";
  className?: string;
}

/** Words fill from 20% to 100% opacity, tied to scroll progress. Inline pictures open up as the words before them light. */
export function ScrubText({ children, as: Tag = "p", className = "" }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, { type: "words", aria: "none" });
        // Words and pictures in reading order, so each picture opens in its place in the sentence.
        const pieces = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-scrub-media], div, span")).filter(
          (piece) => piece.hasAttribute("data-scrub-media") || split.words.includes(piece),
        );
        const timeline = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
        pieces.forEach((piece, index) => {
          if (piece.hasAttribute("data-scrub-media")) timeline.fromTo(piece, { scale: 0, rotation: -12 }, { scale: 1, rotation: 0, ease: "back.out(2)", duration: 0.3 }, index * 0.1);
          else timeline.fromTo(piece, { opacity: 0.2 }, { opacity: 1, ease: "none", duration: 0.1 }, index * 0.1);
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
