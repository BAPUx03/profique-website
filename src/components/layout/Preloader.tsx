"use client";

import { useRef, useState } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { markIntroReady } from "@/lib/intro";

const SESSION_KEY = "pf-preloaded";
/** Counted from the start of the page load, so a slow phone does not wait twice. */
const MIN_SECONDS = 0.6;
const MAX_SECONDS = 1.6;
const CLOSE_SECONDS = 0.2;

function hasVisited() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberVisit() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage can be blocked. The loader then simply plays again.
  }
}

/** First visit per session only. Progress finishes when fonts and eager images are ready, or when the time is up. */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe) return;

      if (hasVisited()) {
        root.style.display = "none";
        markIntroReady();
        return;
      }

      let finished = false;
      const spent = performance.now() / 1000;
      const left = (seconds: number) => Math.max(0, seconds - CLOSE_SECONDS - spent);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const counter = root.querySelector<HTMLElement>("[data-counter]");
      const ring = root.querySelector("[data-icon-ring]");
      const progress = { value: 0 };
      // The ring of the icon draws itself as the page loads.
      gsap.set(ring, { strokeDasharray: 1, strokeDashoffset: 1 });
      const render = () => {
        if (counter) counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
        gsap.set("[data-line]", { scaleX: progress.value / 100 });
        gsap.set(ring, { strokeDashoffset: 1 - progress.value / 100 });
      };

      const close = contextSafe(() => {
        rememberVisit();
        const timeline = gsap.timeline({
          onComplete: () => {
            setDone(true);
            ScrollTrigger.refresh();
          },
        });
        if (reduceMotion) {
          timeline.call(markIntroReady).to(root, { opacity: 0, duration: 0.3 });
          return;
        }
        // The words leave, the icon sheds its ring and pF and shrinks to the studio dot, which jumps off the top.
        // The hero's full stop then falls in from above: the same dot, landing at the end of the sentence.
        timeline
          .to("[data-fade]", { opacity: 0, y: -16, duration: 0.25, ease: "power2.in", stagger: 0.04 })
          .to("[data-icon-ring], [data-icon-mark]", { opacity: 0, duration: 0.2 }, "<")
          .to("[data-icon]", { scale: 0.26, duration: 0.45, ease: "back.in(1.6)" }, "<0.05")
          .to("[data-icon]", { scaleY: 0.18, scaleX: 0.32, duration: 0.1, ease: "power2.out" })
          .to("[data-icon]", { y: () => -window.innerHeight * 0.7, scaleX: 0.22, scaleY: 0.3, duration: 0.42, ease: "power2.in" })
          .to("[data-half='top']", { yPercent: -100, duration: 0.65, ease: "power3.inOut" }, "<0.15")
          .to("[data-half='bottom']", { yPercent: 100, duration: 0.65, ease: "power3.inOut" }, "<")
          .call(markIntroReady, undefined, "<0.2");
      });

      const finish = contextSafe(() => {
        if (finished) return;
        finished = true;
        gsap.killTweensOf(progress);
        gsap.to(progress, { value: 100, duration: CLOSE_SECONDS, ease: "none", onUpdate: render, onComplete: close });
      });

      gsap.to(progress, { value: 90, duration: Math.max(0.3, left(MAX_SECONDS)), ease: "power2.out", onUpdate: render });

      const eagerImages = Array.from(document.images).filter((image) => image.loading !== "lazy");
      const assets = Promise.all([
        document.fonts.ready,
        ...eagerImages.map((image) => image.decode().catch(() => undefined)),
      ]);
      const minimum = new Promise((resolve) => setTimeout(resolve, left(MIN_SECONDS) * 1000));
      const timeout = setTimeout(finish, left(MAX_SECONDS) * 1000);
      let cancelled = false;
      void Promise.all([assets, minimum]).then(() => {
        if (!cancelled) finish();
      });

      return () => {
        cancelled = true;
        clearTimeout(timeout);
      };
    },
    { scope: rootRef },
  );

  if (done) return null;

  return (
    <div ref={rootRef} data-preloader aria-hidden="true" className="fixed inset-0 z-[90]">
      <div data-half="top" className="absolute inset-x-0 top-0 h-1/2 bg-brand-black" />
      <div data-half="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-brand-black" />
      <div className="absolute inset-0">
        <p data-fade className="pf-label absolute left-[var(--gutter)] top-8 text-muted">Profique — Brand &amp; creative studio</p>
        <p data-fade className="pf-label absolute right-[var(--gutter)] top-8 text-muted">Make it unmistakable</p>
        {/* Scaled around the middle of the lime disc, so the disc itself becomes the dot. */}
        <div data-icon className="absolute left-1/2 top-1/2 w-28 -translate-x-1/2 -translate-y-1/2 origin-[59.7%_41.9%] md:w-36">
          <PfIcon ring="#ffffff" weight={44} className="block h-auto w-full" />
        </div>
        <div data-fade className="absolute bottom-6 left-[var(--gutter)] flex items-end gap-4">
          <span data-counter className="pf-display text-[clamp(72px,14vw,200px)] tabular-nums">
            000
          </span>
          <span className="pf-label mb-[0.9em] text-muted">Loading</span>
        </div>
        <div data-line className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-lime" />
      </div>
    </div>
  );
}
