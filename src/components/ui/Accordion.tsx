"use client";

import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface AccordionItem {
  id: string;
  title: string;
  /** Small text on the right, e.g. an index or location. */
  meta?: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  size?: "lg" | "md";
  headingLevel?: "h2" | "h3";
}

function subscribeHash(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

/** One row open at a time. A matching URL hash opens its row, so sections can be linked to. */
export function Accordion({ items, size = "md", headingLevel = "h3" }: AccordionProps) {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const [chosen, setChosen] = useState<string | null | undefined>(undefined);
  const openId = chosen === undefined ? hash : chosen;

  return (
    <div className="border-t border-border">
      {items.map((item) => (
        <AccordionRow
          key={item.id}
          item={item}
          size={size}
          headingLevel={headingLevel}
          open={openId === item.id}
          onToggle={() => setChosen(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  );
}

interface RowProps {
  item: AccordionItem;
  size: "lg" | "md";
  headingLevel: "h2" | "h3";
  open: boolean;
  onToggle: () => void;
}

function AccordionRow({ item, size, headingLevel: Heading, open, onToggle }: RowProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(panelRef.current, {
        height: open ? "auto" : 0,
        duration: reduceMotion ? 0 : 0.6,
        ease: "brand",
        // Everything below has moved, so scroll positions need measuring again.
        onComplete: () => ScrollTrigger.refresh(),
      });
      if (open && !reduceMotion) {
        gsap.fromTo(
          "[data-accordion-content] > *",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "brand", stagger: 0.08, delay: 0.1 },
        );
      }
    },
    { scope: panelRef, dependencies: [open] },
  );

  return (
    <div id={item.id} className="scroll-mt-28 border-b border-border">
      <Heading className={size === "lg" ? "text-[clamp(32px,5vw,72px)]" : "text-[clamp(20px,2vw,28px)]"}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          data-cursor="link"
          className="group flex w-full cursor-pointer items-center gap-6 py-6 text-left md:py-8"
        >
          <span className="flex-1 transition-[translate,color] duration-normal ease-brand group-hover:translate-x-3 group-hover:text-brand-lime">
            {item.title}
          </span>
          {item.meta ? (
            <span className="font-body text-[15px] font-semibold tracking-normal text-muted max-sm:hidden">{item.meta}</span>
          ) : null}
          <span
            aria-hidden="true"
            className={`relative size-5 shrink-0 text-brand-lime transition-transform duration-normal ease-brand ${open ? "rotate-45" : ""}`}
          >
            <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
            <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current" />
          </span>
        </button>
      </Heading>
      <div ref={panelRef} id={panelId} inert={!open} className="h-0 overflow-hidden">
        <div data-accordion-content className="pb-10">
          {item.content}
        </div>
      </div>
    </div>
  );
}
