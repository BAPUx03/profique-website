"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** One digit: a column of 0 to 9 that rolls to its number (--d). */
function Digit({ value, order }: { value: string; order: number }) {
  return (
    <span className="pf-odo-window">
      <span className="pf-odo-column" style={{ "--d": value, "--order": order } as CSSProperties}>
        {Array.from({ length: 10 }, (_, digit) => (
          <span key={digit} className="block">
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * A short black beat between the work and the disciplines: four numbers counted from the work on this site
 * (aboutNumbers in content/about.ts, passed in by the page), so they stay true as work is added. The digits roll like an odometer once the row is on screen.
 * The page arrives with the final numbers in place; the roll only plays where scripts and motion are allowed.
 */
export function Numbers({ items }: { items: { value: number; label: string }[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Back to zero while out of sight, then roll when it arrives.
    root.dataset.odo = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        root.dataset.odo = "roll";
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} data-chapter="In numbers" className="pf-beat border-y border-border">
      <h2 className="sr-only">In numbers</h2>
      <dl className="container grid grid-cols-2 gap-x-6 gap-y-10 py-6 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-3">
            <dt className="pf-label text-muted">{item.label}</dt>
            <dd className="pf-display flex text-[clamp(56px,9vw,136px)] tabular-nums">
              <span className="sr-only">{item.value}</span>
              <span aria-hidden="true" className="flex">
                {String(item.value)
                  .split("")
                  .map((digit, order) => (
                    <Digit key={order} value={digit} order={order} />
                  ))}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
