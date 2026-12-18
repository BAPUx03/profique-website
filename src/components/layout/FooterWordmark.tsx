"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { gsap, useGSAP } from "@/lib/gsap";

/** Full-width wordmark that rises into view and is cut off by the end of the page. */
export function FooterWordmark() {
  const rootRef = useRef<HTMLDivElement>(null);
  // The footer outlives route changes, so its trigger is rebuilt for each page height.
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-wordmark]",
          { clipPath: "inset(100% 0% 0% 0%)", yPercent: 50 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            yPercent: 20,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "max", scrub: true },
          },
        );
      });
    },
    { scope: rootRef, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="container mt-16 overflow-hidden">
      <div data-wordmark className="translate-y-[20%] motion-safe:translate-y-0">
        <Logo variant="wordmark" color="white" alt="" className="h-auto w-full" />
      </div>
    </div>
  );
}
