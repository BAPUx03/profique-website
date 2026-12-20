"use client";

import { useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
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
      const progress = { value: 0 };
      const render = () => {
        if (counter) counter.textContent = String(Math.round(progress.value)).padStart(3, "0");
        gsap.set("[data-line]", { scaleX: progress.value / 100 });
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
        timeline
          .to("[data-content]", { opacity: 0, duration: 0.15 })
          .to("[data-half='top']", { yPercent: -100, duration: 0.65, ease: "power3.inOut" })
          .to("[data-half='bottom']", { yPercent: 100, duration: 0.65, ease: "power3.inOut" }, "<")
          .call(markIntroReady, undefined, "<0.25");
      });

      const finish = contextSafe(() => {
        if (finished) return;
        finished = true;
        gsap.killTweensOf(progress);
        gsap.to(progress, { value: 100, duration: CLOSE_SECONDS, ease: "none", onUpdate: render, onComplete: close });
      });

      if (!reduceMotion) gsap.to("[data-ring]", { rotate: 360, duration: 1.2, ease: "none", repeat: -1 });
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
      <div data-content className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center">
          <div
            data-ring
            className="absolute inset-0 rounded-full border-2 border-brand-lime border-r-transparent"
          />
          <div className="grid size-24 place-items-center rounded-full bg-brand-lime">
            <Logo variant="mark" color="black" height={36} alt="" priority />
          </div>
        </div>
        <span
          data-counter
          className="absolute bottom-8 left-[var(--gutter)] font-body text-2xl font-semibold tabular-nums"
        >
          000
        </span>
        <div data-line className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-lime" />
      </div>
    </div>
  );
}
