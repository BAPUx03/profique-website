"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";

interface PageTransitionValue {
  /** Wipes the lime panel up, changes the route, then wipes it off the top. */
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
 * Lime panel that covers the page on internal navigation.
 * Enter: wipes up from the bottom (0.5s), then the route changes.
 * Exit: once the new route renders, the panel continues off the top (0.5s).
 * Under prefers-reduced-motion the route changes immediately.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const router = useRouter();
  const pathname = usePathname();

  // Park the panel below the viewport and make it visible. GSAP owns the transform from here
  // (no Tailwind translate class, so the offset is not doubled).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    gsap.set(panel, { yPercent: 100, visibility: "visible" });
    return () => {
      gsap.killTweensOf(panel);
    };
  }, []);

  // The route has changed: reveal the new page by sending the panel off the top.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !busyRef.current) return;

    busyRef.current = false;
    gsap.fromTo(
      panel,
      { yPercent: 0 },
      {
        yPercent: -100,
        duration: PANEL_DURATION,
        ease: "brand",
        onComplete: () => {
          gsap.set(panel, { yPercent: 100 });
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
      gsap.fromTo(
        panel,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: PANEL_DURATION,
          ease: "brand",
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
        className="pointer-events-none invisible fixed inset-0 z-[80] bg-brand-lime"
      />
    </PageTransitionContext.Provider>
  );
}
