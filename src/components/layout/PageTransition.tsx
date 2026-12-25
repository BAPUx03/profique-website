"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { MARK } from "@/lib/mark";

interface PageTransitionValue {
  /** Grows the lime dot from the place that was pressed, changes the route, then lifts the lime off the new page. */
  navigate: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionValue | null>(null);

export function usePageTransition(): PageTransitionValue {
  const context = useContext(PageTransitionContext);
  if (!context) {
    throw new Error("usePageTransition must be used inside <PageTransition>.");
  }
  return context;
}

const PANEL_DURATION = 0.5;

/**
 * Lime dot that grows over the page on internal navigation, with the mark in the middle.
 * Enter: opens from the place that was pressed (0.5s), then the route changes.
 * Exit: once the new route renders, the circle closes into the lime full stop of the new title (0.65s).
 * Under prefers-reduced-motion the route changes immediately.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const router = useRouter();
  const pathname = usePathname();

  // The dot grows from the last place that was pressed. With the keyboard that is the focused link.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const from = (x: number, y: number) => {
      panel.style.setProperty("--from-x", `${x}px`);
      panel.style.setProperty("--from-y", `${y}px`);
    };
    const onPress = (event: PointerEvent) => from(event.clientX, event.clientY);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || !document.activeElement) return;
      const box = document.activeElement.getBoundingClientRect();
      from(box.left + box.width / 2, box.top + box.height / 2);
    };
    window.addEventListener("pointerdown", onPress, { passive: true, capture: true });
    window.addEventListener("keydown", onKey, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", onPress, { capture: true });
      window.removeEventListener("keydown", onKey, { capture: true });
      gsap.killTweensOf([panel, panel.firstElementChild]);
    };
  }, []);

  // The route has changed: the lime shrinks into the full stop of the new page's title, so the dot carries you in.
  // Without such a dot it closes into the middle of the screen.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !busyRef.current) return;

    busyRef.current = false;
    const dot = document.querySelector<HTMLElement>("#content h1 .pf-dot, #content [data-hero-dot]");
    const box = dot?.getBoundingClientRect();
    // Where the dot will rest: its intro may still hold it above its place, so its own movement is taken off.
    const shift = dot ? new DOMMatrix(getComputedStyle(dot).transform) : null;
    const inView = box && shift && box.bottom - shift.m42 > 0 && box.top - shift.m42 < window.innerHeight;
    panel.style.setProperty("--from-x", inView ? `${box.left + box.width / 2 - shift.m41}px` : "50%");
    panel.style.setProperty("--from-y", inView ? `${box.top + box.height / 2 - shift.m42}px` : "50%");
    gsap.to(panel.firstElementChild, { scale: 0, duration: PANEL_DURATION * 0.6, ease: "power2.in" });
    gsap.fromTo(
      panel,
      { "--open": 1 },
      {
        "--open": 0,
        duration: PANEL_DURATION * 1.3,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden" });
          gsap.set(panel.firstElementChild, { scale: 1 });
        },
      },
    );
  }, [pathname]);

  const navigate = useCallback(
    (href: string) => {
      const panel = panelRef.current;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!panel || reduceMotion) {
        router.push(href);
        return;
      }
      if (busyRef.current) return;

      busyRef.current = true;
      gsap.killTweensOf(panel);
      gsap.set(panel, { yPercent: 0, visibility: "visible" });
      gsap.fromTo(panel.firstElementChild, { scale: 0.4, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.55, ease: "back.out(1.8)", delay: 0.1 });
      gsap.fromTo(
        panel,
        { "--open": 0 },
        {
          "--open": 1,
          duration: PANEL_DURATION,
          ease: "power2.inOut",
          onComplete: () => {
            router.push(href);
          },
        },
      );
    },
    [router],
  );

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
      <div
        ref={panelRef}
        aria-hidden="true"
        className="pf-circle pointer-events-none invisible fixed inset-0 z-[80] grid place-items-center bg-brand-lime"
      >
        <svg viewBox="0 0 150 120" className="w-28 md:w-40">
          <path d={MARK} fill="var(--brand-black)" fillRule="evenodd" />
        </svg>
      </div>
    </PageTransitionContext.Provider>
  );
}
