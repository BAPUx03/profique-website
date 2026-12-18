"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

interface ScrubTextProps {
  text: string;
  as?: "p" | "h2";
  className?: string;
}

/** Words fill from 20% to 100% opacity, tied to scroll progress. */
export function ScrubText({ text, as: Tag = "p", className = "" }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, { type: "words", aria: "none" });
        gsap.fromTo(
          split.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    { scope: ref, dependencies: [text] },
  );

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
