"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

/** The PROFIQUE mark, same outline as public/brand/profique-mark-lime.svg. */
const MARK = "M3.77 116.08 C0.5 113.16 0.5 113.16 0.5 82.31 C0.5 51.46 0.5 51.46 3.8 44.75 C7.45 37.34 12.57 32.46 20.58 28.77 C24.75 26.85 27.18 26.5 36.5 26.5 C46.51 26.5 48.01 26.75 53.16 29.28 C64.04 34.62 70.11 44.27 70.29 56.5 C70.4 63.67 69.44 66.65 65.7 70.75 C63.65 73 63.65 73 66.81 73 C68.89 73 71.09 72 73.23 70.08 C76.5 67.17 76.5 67.17 77 41.33 C77.55 12.87 77.76 11.85 84.35 5.82 C89.71 0.92 95.01 -0 118.03 0 C137.89 0 138.84 0.09 142.09 2.28 C147.89 6.19 149.65 12.91 146.48 19.03 C143.72 24.38 141.03 25 120.67 25 C106.04 25 102 25.29 101.07 26.41 C100.36 27.27 100.02 30.48 100.2 34.66 C100.5 41.5 100.5 41.5 115.84 42 C131.17 42.5 131.17 42.5 134.09 45.77 C137.4 49.48 137.93 54.3 135.54 58.93 C133.4 63.06 132.01 63.41 115.5 63.98 C100.5 64.5 100.5 64.5 100.2 67.5 C99.07 78.86 93.49 87.45 84.5 91.65 C79.71 93.88 78.52 93.98 55.95 93.99 C38.96 94 32.07 93.67 31.2 92.8 C30.52 92.12 30 88.85 30 85.22 C30 79.51 30.3 78.54 32.92 75.92 C34.53 74.32 36.89 73 38.17 73 C41.91 72.99 46.99 69.26 48.64 65.32 C50.65 60.5 49.7 55.85 45.92 52.08 C40.42 46.57 32.14 46.8 27.04 52.61 C24 56.07 24 56.07 24 82.57 C24 111.88 23.54 114.64 18.13 117.43 C13.17 120 7.56 119.47 3.77 116.08 Z";
/** Middle of the mark, in its own units. */
const CENTRE = "74 59.5";

/**
 * Phones only: the mark fills the space above the headline. It draws itself, fills with lime and then
 * keeps sending out waves. Scrolling tilts it and pulls copies out from behind it.
 */
export function HeroMark() {
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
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
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} aria-hidden="true" data-hero-mark className="pointer-events-none relative min-h-[170px] flex-1 md:hidden">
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
