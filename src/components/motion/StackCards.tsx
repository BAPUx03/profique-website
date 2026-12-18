"use client";

import { Children, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Sticky stacking cards. Sticking is pure CSS, so it works without JavaScript.
 * GSAP adds the depth: the covered card shrinks and darkens while the next one tilts in.
 * Darkening is a black overlay at 40%, which matches brightness 0.6 without repainting a filter.
 */
export function StackCards({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLUListElement>(null);
  const cards = Children.toArray(children);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-height: 641px)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stack-item]");
        const stickyTop = (item: HTMLElement) => parseFloat(getComputedStyle(item).top) || 0;
        // Scrubs from the moment a card enters until it reaches its sticky position.
        const whileEntering = (item: HTMLElement) => ({
          trigger: item,
          start: "top bottom",
          end: () => `top ${stickyTop(item)}px`,
          scrub: true,
          invalidateOnRefresh: true,
        });

        items.forEach((item, index) => {
          if (index > 0) {
            gsap.fromTo(
              item.querySelector("[data-stack-enter]"),
              { rotateX: 10, y: 60 },
              { rotateX: 0, y: 0, ease: "none", scrollTrigger: whileEntering(item) },
            );
          }

          const next = items[index + 1];
          if (!next) return;
          const depth = items.length - 2 - index;
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: whileEntering(next) })
            .fromTo(item.querySelector("[data-stack-body]"), { scale: 1 }, { scale: 0.92 - depth * 0.02 }, 0)
            .fromTo(item.querySelector("[data-stack-shade]"), { opacity: 0 }, { opacity: 0.4 }, 0);
        });
      });
    },
    { scope: rootRef, dependencies: [cards.length] },
  );

  return (
    <ul ref={rootRef} className="flex flex-col gap-10">
      {cards.map((card, index) => (
        <li
          key={index}
          data-stack-item
          style={{ "--i": index } as CSSProperties}
          className="sticky top-[calc(72px+var(--i)*12px)] [perspective:1200px] md:top-[calc(80px+var(--i)*24px)] [@media(max-height:640px)]:static"
        >
          <div data-stack-enter className="origin-top">
            <div data-stack-body className="relative origin-top overflow-hidden rounded-[32px]">
              {card}
              <div
                data-stack-shade
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-brand-black opacity-0"
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
