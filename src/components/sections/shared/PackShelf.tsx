"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Pack } from "@/content/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Packs on coloured cards. They rise in as a row and lean forward on hover. */
export function PackShelf({ packs }: { packs: Pack[] }) {
  const rootRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-pack]", { opacity: 0, y: 90, rotate: 4 });
        ScrollTrigger.batch(gsap.utils.toArray<HTMLElement>("[data-pack]"), {
          start: "top 92%",
          once: true,
          onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, rotate: 0, duration: 1, ease: "brand", stagger: 0.09 }),
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <ul ref={rootRef} className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 xl:grid-cols-4">
      {packs.map((pack) => (
        <li key={pack.src} data-pack className="group">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]" style={{ background: pack.background }}>
            <Image
              src={pack.src}
              alt={pack.alt}
              fill
              sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 48vw"
              className={`transition-[scale,rotate] duration-reveal ease-brand group-hover:scale-[1.07] ${
                pack.flat ? "object-cover object-top" : "object-contain p-[10%] drop-shadow-[0_18px_22px_rgba(0,0,0,0.3)] group-hover:-rotate-3"
              }`}
            />
          </div>
          <h3 className="mt-4 text-lg">{pack.name}</h3>
          <p className="text-[15px] text-muted">{pack.brand}</p>
        </li>
      ))}
    </ul>
  );
}
