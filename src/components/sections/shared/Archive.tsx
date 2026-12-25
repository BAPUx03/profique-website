"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export interface ArchiveTab {
  /** Also the address: /work#packaging opens the Packaging tab. */
  id: string;
  label: string;
  /** Left empty when the panel brings its own heading (films, reels). */
  title?: string;
  intro?: string;
  panel: ReactNode;
}

/**
 * Everything by kind of work, as tabs of one section instead of seven stacked ones.
 * The arrow keys move between tabs. A link to /work#films (the footer has them) opens that tab and scrolls to it.
 * Every panel is on the page from the start, so nothing waits to load when a tab is chosen.
 */
export function Archive({ tabs }: { tabs: ArchiveTab[] }) {
  const id = useId();
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const choose = (index: number, focus = false) => {
    setActive(index);
    if (focus) document.getElementById(`${id}-tab-${index}`)?.focus();
    // The panel that was hidden has no size yet: scroll effects inside it measure again once it shows.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  useEffect(() => {
    const open = () => {
      const index = tabs.findIndex((tab) => `#${tab.id}` === window.location.hash);
      if (index < 0) return;
      setActive(index);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        rootRef.current?.scrollIntoView({ block: "start" });
      });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [tabs]);

  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: -active, End: tabs.length - 1 - active }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    choose((active + step + tabs.length) % tabs.length, true);
  };

  const tab = tabs[active];
  return (
    <section ref={rootRef} id="archive" data-chapter="Archive" className="scroll-mt-20 py-(--section-space)">
      <div className="container">
        <p className="pf-label text-brand-lime">The archive</p>
        <div role="tablist" aria-label="Kinds of work" onKeyDown={onKey} className="pf-rail mt-5 md:flex md:flex-wrap md:gap-2">
          {tabs.map((item, index) => (
            <button
              key={item.id}
              id={`${id}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={index === active}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => choose(index)}
              className={`inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-pill border px-5 font-semibold transition-colors duration-normal ease-brand max-md:mr-2 ${
                index === active ? "border-brand-lime bg-brand-lime text-brand-black" : "border-border hover:border-brand-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {tab.title ? (
          <div key={tab.id} className="pf-tab-in mt-12 md:mt-16">
            <h2>{tab.title}</h2>
            <p className="mt-4 max-w-[56ch] text-lg text-brand-white/80">{tab.intro}</p>
          </div>
        ) : null}
      </div>
      {tabs.map((item, index) => (
        <div
          key={item.id}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          className="pf-tab-in"
        >
          {item.panel}
        </div>
      ))}
    </section>
  );
}
