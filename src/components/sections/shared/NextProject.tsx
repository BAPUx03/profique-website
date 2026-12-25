"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The next project, scrolled into: its scene starts as a window in the middle of the screen and grows to fill it
 * while the section stands still. Opening it is a plain link, so the scene can grow on into the next page's hero
 * (the ViewTransition around `children`). It does not open by itself: that would cut the visitor off from the footer.
 */
export function NextProject({ href, name, children }: { href: string; name: string; children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom bottom", scrub: 0.4 },
        });
        timeline
          .fromTo("[data-next-window]", { scale: 0.5, borderRadius: 48 }, { scale: 1, borderRadius: 0 }, 0)
          .fromTo("[data-next-name]", { yPercent: 40, opacity: 0.2 }, { yPercent: 0, opacity: 1 }, 0);
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} data-chapter="Next project" className="relative h-[170svh] border-t border-border">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <Link href={href} data-cursor="Open" className="group absolute inset-0 no-underline">
          <span data-next-window className="absolute inset-0 overflow-hidden">
            {children}
            <span className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/20" />
          </span>
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-[var(--gutter)] text-center text-brand-white">
            <span className="pf-label">Next project</span>
            <span data-next-name className="pf-display block text-[clamp(48px,12vw,200px)]">
              {name}
            </span>
            <span className="pf-label mt-2 opacity-80">Open it →</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
