"use client";

import { useRef } from "react";
import { HeroDeck } from "@/components/sections/home/HeroDeck";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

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

        const intro = gsap.timeline({ paused: true });
        if (chars.length > 0) {
          intro.from(chars, { yPercent: 110, duration: 1.2, ease: "brand", stagger: 0.03 });
        }
        intro.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.8, ease: "brand", stagger: 0.08 }, 0.6);
        const unsubscribe = onIntroReady(() => intro.play());

        // Scroll-out runs on the wrapper, so it never fights the intro on the characters.
        gsap.to("[data-hero-title]", {
          scale: 0.92,
          yPercent: 40,
          opacity: 0.3,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.fromTo(
          "[data-scroll-line]",
          { yPercent: -100 },
          { yPercent: 100, duration: 1.6, ease: "power2.inOut", repeat: -1 },
        );

        return () => {
          unsubscribe();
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
      className="relative overflow-hidden"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden size-[600px] rounded-full bg-brand-lime opacity-[0.08] blur-[120px] [@media(pointer:fine)]:block"
      />

      <div className="container relative flex min-h-svh flex-col justify-between pb-8 pt-24 md:pb-10 md:pt-32">
      <p
        data-hero-fade
        className="relative font-body text-[13px] font-semibold uppercase tracking-[0.08em] text-muted"
      >
        Brand &amp; creative studio — India
      </p>

      <div
        data-hero-fade
        className="relative -mx-[var(--gutter)] min-h-[200px] flex-1 md:absolute md:right-[var(--gutter)] md:top-24 md:mx-0 md:h-[42svh] md:w-[44%]"
      >
        <HeroDeck className="absolute inset-0" />
      </div>

      <div className="relative z-10 pt-6 md:mt-auto md:pt-12">
        <div data-hero-title>
          {display === "wordmark" ? (
            <h1>
              <Logo variant="wordmark" color="white" animated priority className="h-auto w-full" />
            </h1>
          ) : (
            <h1
              aria-label={site.tagline}
              className="font-heading text-[clamp(40px,13.4vw,192px)] font-bold leading-[0.95] tracking-[-0.035em]"
            >
              <span aria-hidden="true" className="block whitespace-nowrap">
                <span data-hero-line>Make it</span>
              </span>
              <span aria-hidden="true" className="block whitespace-nowrap">
                <span data-hero-line>unmistakable</span>
                <span data-hero-line className="text-brand-lime">
                  .
                </span>
              </span>
            </h1>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-6 md:mt-10 md:flex-row md:gap-8 md:items-end md:justify-between">
          <p data-hero-fade className="max-w-[40ch] leading-[1.6] text-brand-white/80 md:text-lg">
            {site.heroStatement}
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-3">
            <Button href="/contact">Start a project</Button>
            <Button href="/work" variant="secondary">
              View work ↓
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
