"use client";

import Image from "next/image";
import { useId, useState, type PointerEvent } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";

export interface Discipline {
  index: string;
  title: string;
  text: string;
  href: string;
  /** "contain" for packs and logos on their colour, "cover" for posters and films, "top" for long page screenshots. */
  work: { src: string; background: string; fit: "contain" | "cover" | "top" }[];
}

const FIT = { contain: "object-contain p-[12%]", cover: "object-cover", top: "object-cover object-top" };

/**
 * One row open at a time. A mouse opens a row by hovering it, a tap or the keyboard by pressing its title.
 * Inside, the strip of work slides with the pointer: the further right the pointer, the further along the strip.
 * On touch screens the strip scrolls sideways by hand instead.
 */
export function DisciplineRows({ rows }: { rows: Discipline[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();

  const slide = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const row = event.currentTarget;
    const strip = row.querySelector<HTMLElement>("[data-strip]");
    if (!strip) return;
    const box = row.getBoundingClientRect();
    const share = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
    strip.style.translate = `${-share * Math.max(strip.scrollWidth - box.width, 0)}px 0`;
  };

  return (
    <ul className="border-b border-border">
      {rows.map((row, index) => {
        const isOpen = open === index;
        return (
          <li key={row.title} className="border-t border-border" onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className={`group flex w-full cursor-pointer items-baseline gap-4 py-5 text-left transition-opacity duration-normal ease-brand md:gap-8 md:py-7 ${open >= 0 && !isOpen ? "opacity-60 hover:opacity-100" : ""}`}
              >
                <span className="pf-label w-8 shrink-0 text-brand-lime">{row.index}</span>
                <span className={`pf-display flex-1 text-[clamp(36px,7vw,120px)] transition-[color,translate] duration-normal ease-brand ${isOpen ? "translate-x-2 text-brand-lime" : ""}`}>
                  {row.title}
                </span>
                <span aria-hidden="true" className={`relative block size-6 shrink-0 self-center transition-transform duration-normal ease-brand md:size-8 ${isOpen ? "rotate-45" : ""}`}>
                  <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-current" />
                </span>
              </button>
            </h3>
            <div id={`${id}-${index}`} className={`grid transition-[grid-template-rows] duration-700 ease-brand ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <div className="grid gap-6 pb-8 md:grid-cols-12 md:gap-8 md:pb-10">
                  <div className="md:col-span-4 md:pl-16">
                    <p className="text-brand-white/80">{row.text}</p>
                    <TransitionLink href={row.href} className="group mt-4 inline-block py-1 font-bold no-underline">
                      <span className="draw-underline">
                        Explore<span className="sr-only"> {row.title}</span> →
                      </span>
                    </TransitionLink>
                  </div>
                  <div onPointerMove={slide} className="pf-rail overflow-hidden md:col-span-8">
                    <div data-strip className="flex gap-3 transition-[translate] duration-[900ms] ease-brand md:gap-4">
                      {row.work.map((piece) => (
                        <div key={piece.src} className="relative aspect-[4/5] w-[min(44vw,220px)] shrink-0 overflow-hidden rounded-[16px] md:rounded-[20px]" style={{ background: piece.background }}>
                          <Image src={piece.src} alt="" fill sizes="220px" className={FIT[piece.fit]} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
