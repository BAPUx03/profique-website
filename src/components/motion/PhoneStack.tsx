"use client";

import { Children, useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * On phones the items stick under the header and stack: the next one slides over while the covered one shrinks and dims.
 * Sticking is CSS (.pf-phone-stack). From 768px up, and on very short screens, it is a plain list.
 */
export function PhoneStack({ children, className = "", itemClassNames = [] }: { children: ReactNode; className?: string; itemClassNames?: string[] }) {
  const rootRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-phone-item]");
        items.slice(0, -1).forEach((item, index) => {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: items[index + 1], start: "top 90%", end: "top 80px", scrub: true },
            })
            .fromTo(item.querySelector("[data-phone-body]"), { scale: 1, rotate: 0 }, { scale: 0.9, rotate: index % 2 ? 1.5 : -1.5 }, 0)
            .fromTo(item.querySelector("[data-phone-shade]"), { opacity: 0 }, { opacity: 0.6 }, 0);
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <ul ref={rootRef} className={`pf-phone-stack ${className}`}>
      {Children.map(children, (child, index) => (
        <li data-phone-item className={itemClassNames[index] ?? ""}>
          <div data-phone-body className="relative origin-top max-md:overflow-hidden max-md:rounded-[28px]">
            {child}
            <div data-phone-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-brand-black opacity-0 md:hidden" />
          </div>
        </li>
      ))}
    </ul>
  );
}
