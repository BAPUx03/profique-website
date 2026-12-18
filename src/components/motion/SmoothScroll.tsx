"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

// The Lenis instance lives outside React state (it is created in an effect), so it is published
// through a tiny external store and read with useSyncExternalStore.
let activeLenis: Lenis | null = null;
const lenisListeners = new Set<() => void>();

function publishLenis(instance: Lenis | null) {
  activeLenis = instance;
  lenisListeners.forEach((notify) => notify());
}

function subscribeLenis(notify: () => void) {
  lenisListeners.add(notify);
  return () => {
    lenisListeners.delete(notify);
  };
}

const getLenisSnapshot = () => activeLenis;
const getServerLenisSnapshot = () => null;

/**
 * Returns the Lenis instance, or null when smooth scroll is off
 * (touch devices, or prefers-reduced-motion). Callers use optional chaining,
 * e.g. useLenis()?.stop(), so the native-scroll fallback just works.
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scroll, driven by the GSAP ticker and synced with ScrollTrigger.
 * Disabled on touch devices and under reduced motion, where native scroll is used.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useSyncExternalStore(subscribeLenis, getLenisSnapshot, getServerLenisSnapshot);
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || touchDevice) return;

    const instance = new Lenis({ lerp: 0.08, smoothWheel: true });
    const onTick = (time: number) => instance.raf(time * 1000);

    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    publishLenis(instance);

    return () => {
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      publishLenis(null);
    };
  }, []);

  // Reset to the top on every route change, unless the URL points at a section.
  useEffect(() => {
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
