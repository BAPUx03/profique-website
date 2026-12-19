"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/* Portrait posters from several campaigns. Decorative here, each one is described on its project page. */
const CARDS = ["/work/samrat/04.webp", "/work/krinks/14.webp", "/work/samrat/13.webp", "/work/krinks/03.webp", "/work/samrat/03.webp"];
const NEXT_EVERY_MS = 2600;

/** Deck of posters in the hero. The front card moves to the back on a timer, and scrolling opens the fan. */
export function HeroDeck({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(root);
    const timer = setInterval(() => {
      if (visible && !document.hidden) setFront((value) => (value + 1) % CARDS.length);
    }, NEXT_EVERY_MS);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-fan]",
          { "--open": 0.62, yPercent: 0 },
          { "--open": 1.25, yPercent: 14, ease: "none", scrollTrigger: { trigger: rootRef.current, start: "top 20%", end: "bottom top", scrub: 0.4 } },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} aria-hidden="true" className={`[container-type:size] ${className}`}>
      <div data-fan className="absolute inset-0" style={{ "--open": 0.62 } as CSSProperties}>
        {CARDS.map((src, index) => {
          // 0 is the front card, then the others take turns right and left of it
          const place = (index - front + CARDS.length) % CARDS.length;
          const offset = place === 0 ? 0 : Math.ceil(place / 2) * (place % 2 ? 1 : -1);
          return (
            <div
              key={src}
              className="pf-fan-card pf-deck-card"
              style={{ "--i": offset, "--drop": Math.abs(offset) ** 1.6, zIndex: 10 - place } as CSSProperties}
            >
              <Image src={src} alt="" fill sizes="(min-width: 768px) 260px, 52vw" loading="eager" className="object-cover" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
