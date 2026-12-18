"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import type { Scene } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Animated landscape made from a client's own packs. It fills its positioned parent.
 * Each item has three nested layers, so the movements never fight each other:
 * scroll depth (outer), entrance and pointer shift (middle), slow float in CSS (inner).
 */
export function BrandScene({ scene, label, priority = false }: { scene: Scene; label: string; priority?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const whilePassing = () => ({ trigger: root, start: "top bottom", end: "bottom top", scrub: true });
        if (scene.word) gsap.fromTo("[data-scene-word]", { xPercent: 5 }, { xPercent: -5, ease: "none", scrollTrigger: whilePassing() });
        gsap.utils.toArray<HTMLElement>("[data-scene-depth]").forEach((layer) => {
          const travel = Number(layer.dataset.sceneDepth) * 8;
          gsap.fromTo(layer, { yPercent: travel }, { yPercent: -travel, ease: "none", scrollTrigger: whilePassing() });
        });
        gsap.from("[data-scene-rise]", {
          y: 160,
          scale: 0.8,
          opacity: 0,
          duration: 1.1,
          ease: "brand",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 75%", once: true },
        });
        // The float only runs while the scene can be seen.
        const observer = new IntersectionObserver(([entry]) => root.classList.toggle("pf-scene-on", entry.isIntersecting));
        observer.observe(root);
        return () => observer.disconnect();
      });

      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-scene-rise]").map((layer) => ({
          move: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
          depth: Number(layer.dataset.sceneRise),
        }));
        const onMove = (event: PointerEvent) => {
          const offset = event.clientX / window.innerWidth - 0.5;
          layers.forEach(({ move, depth }) => move(offset * depth * -40));
        };
        root.addEventListener("pointermove", onMove, { passive: true });
        return () => root.removeEventListener("pointermove", onMove);
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={label}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: scene.background, color: scene.ink }}
    >
      <div
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 -ml-[75cqmax] -mt-[75cqmax] size-[150cqmax] rounded-full opacity-[0.12] ${scene.pattern === "rays" ? "pf-rays" : "pf-rings"}`}
      />
      {scene.word ? (
      <div data-scene-word className="absolute inset-0 grid place-items-center">
        <span
          aria-hidden="true"
          className="whitespace-nowrap font-heading font-bold leading-none tracking-[-0.05em]"
          style={{ fontSize: `${Math.min(30, 150 / scene.word.length)}cqw` }}
        >
          {scene.word}
        </span>
      </div>
      ) : null}
      {scene.items.map((item, index) => (
        <div
          key={`${item.src}-${index}`}
          className={`absolute bottom-[var(--bottom)] h-[calc(var(--size)*0.72)] -translate-x-1/2 md:left-[var(--x)] md:h-[var(--size)] ${
            item.mobileX === undefined ? "max-md:hidden" : "left-[var(--mobile-x)]"
          }`}
          style={
            {
              "--x": `${item.x}%`,
              "--mobile-x": `${item.mobileX}%`,
              "--bottom": `${item.bottom}%`,
              "--size": `${item.size}%`,
            } as CSSProperties
          }
        >
          <div data-scene-depth={item.depth} className="h-full">
            <div data-scene-rise={item.depth} className="h-full">
              <div className="pf-float h-full" style={{ animationDelay: `${index * -1.7}s`, animationDuration: `${6 + (index % 3)}s` }}>
                <Image
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 768px) 28vw, 50vw"
                  priority={priority}
                  className="h-full w-auto max-w-none drop-shadow-[0_18px_22px_rgba(0,0,0,0.28)]"
                  style={{ rotate: `${item.rotate}deg` }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
