"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface FilterBarProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

/** Text filters with a lime underline that slides to the active one. */
export function FilterBar({ label, options, value, onChange }: FilterBarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const place = (duration: number) => {
        const active = rootRef.current?.querySelector<HTMLElement>("[aria-pressed='true']");
        if (!active) return;
        gsap.to(lineRef.current, {
          x: active.offsetLeft,
          y: active.offsetTop + active.offsetHeight - 2,
          scaleX: active.offsetWidth / 100,
          duration,
          ease: "brand",
        });
      };
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      place(reduceMotion ? 0 : 0.5);
      const bar = rootRef.current;
      const active = bar?.querySelector<HTMLElement>("[aria-pressed='true']");
      if (bar && active && bar.scrollWidth > bar.clientWidth) {
        bar.scrollTo({ left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      }
      const observer = new ResizeObserver(() => place(0));
      if (rootRef.current) observer.observe(rootRef.current);
      return () => observer.disconnect();
    },
    { scope: rootRef, dependencies: [value] },
  );

  return (
    <div ref={rootRef} role="group" aria-label={label} className="pf-rail relative md:flex md:flex-wrap md:gap-x-8 md:gap-y-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          data-cursor="link"
          className={`min-h-11 cursor-pointer whitespace-nowrap py-2 max-md:mr-2 font-semibold transition-colors duration-normal hover:text-brand-white ${
            option === value ? "text-brand-white" : "text-muted"
          }`}
        >
          {option}
        </button>
      ))}
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-0 top-0 h-0.5 w-[100px] origin-left scale-x-0 bg-brand-lime"
      />
    </div>
  );
}
