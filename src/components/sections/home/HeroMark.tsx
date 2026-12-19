"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";
import { MARK } from "@/lib/mark";

/** Middle of the mark, in its own units. */
const CENTRE = "74 59.5";

interface HeroMarkProps {
  /** Shown on every screen size. Without it, on phones only. */
  everywhere?: boolean;
  className?: string;
}

/**
 * The mark fills the space it is given. It draws itself, fills with lime and then
 * keeps sending out waves. Scrolling tilts it and pulls copies out from behind it.
 */
export function HeroMark({ everywhere = false, className = "" }: HeroMarkProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(`${everywhere ? "" : "(max-width: 767px) and "}(prefers-reduced-motion: no-preference)`, () => {
        const loop = gsap
          .timeline({ paused: true })
          .to("[data-mark-orbit]", { rotation: 360, svgOrigin: CENTRE, duration: 14, ease: "none", repeat: -1 }, 0)
          .to("[data-mark-float]", { y: -5, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0)
          .fromTo("[data-mark-shine]", { x: -130 }, { x: 210, duration: 1.3, ease: "power2.inOut", repeat: -1, repeatDelay: 2.6 }, 0.4);
        gsap.utils.toArray<SVGPathElement>("[data-mark-wave]", root).forEach((wave, index) => {
          loop.fromTo(
            wave,
            { scale: 1, opacity: 0.55, svgOrigin: CENTRE },
            { scale: 1.9, opacity: 0, duration: 4.2, ease: "power1.out", repeat: -1, immediateRender: false },
            index * 1.4,
          );
        });

        let seen = true;
        let started = false;
        const update = () => {
          if (started && seen) loop.play();
          else loop.pause();
        };
        const intro = gsap
          .timeline({
            paused: true,
            onComplete: () => {
              started = true;
              update();
            },
          })
          .fromTo("[data-mark-ring]", { scale: 0.6, opacity: 0, svgOrigin: CENTRE }, { scale: 1, opacity: 1, duration: 1.4, ease: "brand" }, 0)
          .fromTo("[data-mark-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0)
          .fromTo("[data-mark-fill]", { attr: { y: 124 } }, { attr: { y: -4 }, duration: 0.9, ease: "power3.inOut", immediateRender: true }, 1);
        const unsubscribe = onIntroReady(() => intro.play());

        // The loop rests while the hero is out of sight.
        const observer = new IntersectionObserver(([entry]) => {
          seen = entry.isIntersecting;
          update();
        });
        observer.observe(root);

        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.closest("section"), start: "top top", end: "bottom 15%", scrub: 0.5 },
        });
        scroll.to("[data-mark-scroll]", { scale: 1.3, rotation: -14, svgOrigin: CENTRE }, 0).to(root, { yPercent: 22, opacity: 0.35 }, 0);
        gsap.utils.toArray<SVGPathElement>("[data-mark-copy]", root).forEach((copy, index) => {
          const step = (index + 1) * 13;
          scroll.fromTo(copy, { x: 0, y: 0, opacity: 0 }, { x: step, y: -step, opacity: 0.8 - index * 0.2 }, 0);
        });

        return () => {
          unsubscribe();
          observer.disconnect();
        };
      });
    },
    { scope: rootRef, dependencies: [everywhere] },
  );

  return (
    <div ref={rootRef} aria-hidden="true" data-hero-mark className={`pointer-events-none relative min-h-[170px] flex-1 ${everywhere ? "" : "md:hidden"} ${className}`}>
      <div className="absolute inset-0">
        <svg viewBox="-38 -52.5 224 224" fill="none" className="size-full overflow-visible">
          <defs>
            <clipPath id={`${id}-mark`}>
              <path d={MARK} clipRule="evenodd" />
            </clipPath>
            <clipPath id={`${id}-fill`}>
              <rect data-mark-fill x="-4" y="-4" width="156" height="128" />
            </clipPath>
            <radialGradient id={`${id}-glow`}>
              <stop offset="0" stopColor="var(--brand-lime)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--brand-lime)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-shine`}>
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="74" cy="59.5" r="130" fill={`url(#${id}-glow)`} />
          <g data-mark-ring>
            <circle cx="74" cy="59.5" r="108" stroke="var(--border)" />
            <g data-mark-orbit>
              <path d="M74 -48.5 A108 108 0 0 1 182 59.5" stroke="var(--brand-lime)" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="182" cy="59.5" r="4" fill="var(--brand-lime)" />
              <circle cx="-34" cy="59.5" r="2.5" fill="var(--brand-white)" />
            </g>
          </g>
          {[0, 1, 2].map((wave) => (
            <path key={wave} data-mark-wave d={MARK} stroke="var(--brand-lime)" opacity="0" />
          ))}
          <g data-mark-scroll>
            <g data-mark-float>
              {[0, 1, 2].map((copy) => (
                <path key={copy} data-mark-copy d={MARK} stroke="var(--brand-lime)" strokeWidth="1.5" opacity="0" />
              ))}
              <path data-mark-line d={MARK} pathLength="1" strokeDasharray="1" stroke="var(--brand-lime)" strokeWidth="1.5" />
              <path d={MARK} fill="var(--brand-lime)" fillRule="evenodd" clipPath={`url(#${id}-fill)`} />
              <g clipPath={`url(#${id}-mark)`}>
                <g data-mark-shine transform="translate(-130 0)">
                  <rect x="0" y="-30" width="46" height="180" transform="skewX(-20)" fill={`url(#${id}-shine)`} />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
