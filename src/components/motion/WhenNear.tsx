"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders its children only once `within` (the closest matching ancestor, or itself) comes near the screen,
 * one after another by `order` while the browser is idle. For heavy animated pieces far down a page, such as the
 * ten brand scenes of the homepage cinema, so they do not all start while the page is still loading.
 */
export function WhenNear({ children, within, order = 0 }: { children: ReactNode; within?: string; order?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const target = (within ? ref.current?.closest(within) : null) ?? ref.current?.parentElement;
    if (!target) return;
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 50));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    let waiting = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        waiting = idle(() => setShown(true), { timeout: 300 + order * 120 });
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      cancelIdle(waiting);
    };
  }, [within, order]);

  return shown ? children : <span ref={ref} aria-hidden="true" className="hidden" />;
}
