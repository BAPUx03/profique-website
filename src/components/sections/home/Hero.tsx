"use client";

import { useRef } from "react";
import { HeroMark } from "@/components/sections/home/HeroMark";
import { HeroMark3D } from "@/components/sections/home/HeroMark3D";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";
import { throwDot } from "@/lib/throw-dot";

interface HeroProps {
  /** "wordmark" swaps the headline for the full-width logo. */
  display?: "headline" | "wordmark";
}

export function Hero({ display = "headline" }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits = gsap.utils
          .toArray<HTMLElement>("[data-hero-line]", root)
          .map((line) => SplitText.create(line, { type: "chars", mask: "chars", charsClass: "pf-split", aria: "none" }));
        const chars = splits.flatMap((split) => split.chars);

        const thrownDot = root.querySelector<HTMLElement>("[data-hero-dot]");
        let letGo: (() => void) | undefined;
        // Once the sentence stands, the dot can be picked up.
        const intro = gsap.timeline({ paused: true, onComplete: () => void (letGo = thrownDot ? throwDot(thrownDot, root) : undefined) });
        if (chars.length > 0) {
          intro.from(chars, { yPercent: 110, duration: 1.2, ease: "brand", stagger: 0.03 });
          // The dot falls in, lands and makes the letters jump, nearest first.
          const dot = root.querySelector("[data-hero-dot]");
          const letters = (splits.at(-1)?.masks ?? []).toReversed();
          intro
            .from(dot, { y: () => -0.7 * window.innerHeight, duration: 0.5, ease: "power2.in" }, 0.85)
            .set(dot, { transformOrigin: "50% 100%" })
            .to(dot, { scaleX: 1.5, scaleY: 0.5, duration: 0.07 }, 1.35)
            .to(letters, { yPercent: -9, duration: 0.14, ease: "power2.out", stagger: 0.022, yoyo: true, repeat: 1 }, 1.37)
            .to(dot, { scaleX: 1, scaleY: 1, yPercent: -130, duration: 0.22, ease: "power2.out" }, 1.42)
            .to(dot, { yPercent: 0, duration: 0.2, ease: "power2.in" }, 1.64)
            .to(dot, { scaleX: 1.2, scaleY: 0.8, duration: 0.06, yoyo: true, repeat: 1 }, 1.84);
        }
        intro.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.8, ease: "brand", stagger: 0.08 }, 0.6);
        const unsubscribe = onIntroReady(() => intro.play());

        // Scroll-out runs on the wrapper, so it never fights the intro on the characters.
        gsap.to("[data-hero-title]", {
          yPercent: 30,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
        // The statement and buttons leave early, so nothing of the hero floats over the manifesto while the mark flies.
        // They fade as a block: their own opacity belongs to the intro.
        gsap.to("[data-hero-bottom]", {
          opacity: 0,
          y: -40,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "45% top", scrub: true },
        });
        // The sentence comes apart: letters drift away from the middle, rise or fall and turn. x, y and rotation are free;
        // the intro only moves yPercent, so the two never fight.
        const middle = (chars.length - 1) / 2;
        gsap.to(chars, {
          x: (index) => (index - middle) * gsap.utils.random(14, 26),
          y: () => gsap.utils.random(-140, 140),
          rotation: () => gsap.utils.random(-35, 35),
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.fromTo(
          "[data-scroll-line]",
          { yPercent: -100 },
          { yPercent: 100, duration: 1.6, ease: "power2.inOut", repeat: -1 },
        );

        return () => {
          unsubscribe();
          letGo?.();
          splits.forEach((split) => split.revert());
        };
      });

      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const moveX = gsap.quickTo(glowRef.current, "x", { duration: 1.4, ease: "power3" });
        const moveY = gsap.quickTo(glowRef.current, "y", { duration: 1.4, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          const box = root.getBoundingClientRect();
          moveX(event.clientX - box.left - 300);
          moveY(event.clientY - box.top - 300);
        };
        root.addEventListener("pointermove", onMove);
        return () => root.removeEventListener("pointermove", onMove);
      });
    },
    { scope: rootRef, dependencies: [display], revertOnUpdate: true },
  );

  return (
    <section
      ref={rootRef}
      data-chapter="Intro"
      className="relative overflow-hidden"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden size-[600px] rounded-full bg-brand-lime opacity-[0.08] blur-[120px] [@media(pointer:fine)]:block"
      />

      {/* The 3D mark is fixed over the page until the manifesto; the text stays above it. */}
      <HeroMark3D />
      <div className="container relative z-[2] flex min-h-svh flex-col justify-between pb-10 pt-28 md:pt-32">
      <p
        data-hero-fade
        className="pf-label relative text-muted"
      >
        Brand &amp; creative studio — India
      </p>

      <HeroMark everywhere />

      <div className="relative mt-auto pt-6 md:pt-12">
        <div data-hero-title>
          {display === "wordmark" ? (
            <h1>
              <Logo variant="wordmark" color="white" animated priority className="h-auto w-full" />
            </h1>
          ) : (
            <h1
              aria-label={site.tagline}
              className="pf-display text-[clamp(40px,13.4vw,192px)]"
            >
              <span aria-hidden="true" className="block whitespace-nowrap">
                <span data-hero-line>Make it</span>
              </span>
              <span aria-hidden="true" className="block whitespace-nowrap">
                <span data-hero-line>unmistakable</span>
                <span data-hero-dot className="pf-dot" />
              </span>
            </h1>
          )}
        </div>

        <div data-hero-bottom className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade className="max-w-[40ch] text-lg leading-[1.6] text-brand-white/80">
            {site.heroStatement}
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <Button href="/contact">Start a project</Button>
            <Button href="/work" variant="secondary" arrow="down">
              View work
            </Button>
            <span aria-hidden="true" className="ml-6 hidden items-center gap-3 text-[13px] text-muted lg:flex">
              Scroll
              <span className="block h-12 w-px overflow-hidden bg-border">
                <span data-scroll-line className="block h-full w-px bg-brand-lime" />
              </span>
            </span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
