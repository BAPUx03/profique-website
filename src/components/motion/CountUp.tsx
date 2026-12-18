"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
  suffixClassName?: string;
}

/** Counts 0 to value once in view. The server renders the final value. */
export function CountUp({ value, suffix, className = "", suffixClassName = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = numberRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { current: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          current: value,
          duration: 1.6,
          ease: "brand",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.current));
          },
        });
        return () => {
          el.textContent = String(value);
        };
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span ref={numberRef}>{value}</span>
        {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
      </span>
    </span>
  );
}
