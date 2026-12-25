"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import type { Scene, SizedImage } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { loadAhead } from "@/lib/play-in-view";

/**
 * Picture for a poster campaign: the real posters, held like a hand of cards. It fills its positioned parent.
 * Scroll drives one number, --open: 0 is a closed deck, 1 the full fan. Without motion the fan is simply open.
 */
export function PosterFan({ scene, posters, label, eager = false }: { scene: Scene; posters: SizedImage[]; label: string; eager?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const middle = (posters.length - 1) / 2;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fan]",
          { "--open": 0 },
          { "--open": 1, ease: "none", scrollTrigger: { trigger: root, start: "top 90%", end: "top 25%", scrub: 0.6 } },
        );
        // The pattern only turns while the scene can be seen.
        const observer = new IntersectionObserver(([entry]) => root.classList.toggle("pf-scene-on", entry.isIntersecting));
        observer.observe(root);
        const stopLoading = loadAhead(root);
        return () => {
          observer.disconnect();
          stopLoading();
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: scene.background, color: scene.ink }}
    >
      <div
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 -ml-[75cqmax] -mt-[75cqmax] size-[150cqmax] rounded-full opacity-[0.12] ${scene.pattern === "rays" ? "pf-rays" : "pf-rings"}`}
      />
      <div data-fan className="absolute inset-0">
        {posters.map((poster, index) => {
          const offset = index - middle;
          return (
            <div
              key={poster.src}
              className="pf-fan-card"
              style={{ "--ratio": poster.width / poster.height, "--i": offset, "--drop": Math.abs(offset) ** 1.6, zIndex: 10 - Math.abs(offset) } as CSSProperties}
            >
              <Image
                src={poster.src}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 40vw"
                loading={eager ? "eager" : "lazy"}
                className="object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
