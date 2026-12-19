"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FilterBar } from "@/components/ui/FilterBar";
import { MediaDialog } from "@/components/ui/MediaDialog";
import type { SizedImage } from "@/content/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface PosterGroup {
  name: string;
  /** One line about the campaign, shown under the filter. */
  note?: string;
  images: SizedImage[];
}

interface PosterWallProps {
  groups: PosterGroup[];
  layout?: "portrait" | "wide";
  /** Inside a dialog the page does not scroll, so the images come in at once instead of on scroll. */
  inDialog?: boolean;
}

/** Posters shown first on phones when the wall holds several brands. */
const PHONE_START = 8;

/** Artwork wall with a full-size viewer. With several groups, a filter picks the brand. */
export function PosterWall({ groups, layout = "portrait", inDialog = false }: PosterWallProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(groups[0].name);
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { images, note } = groups.find((group) => group.name === selected) ?? groups[0];
  // Several brands share one long page, so phones start with a short set.
  const shortened = groups.length > 1 && !showAll && images.length > PHONE_START;
  const open = openIndex === null ? null : images[openIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (inDialog) {
          gsap.from("[data-art]", { opacity: 0, y: 60, duration: 0.8, ease: "brand", stagger: 0.035 });
          return;
        }
        gsap.set("[data-art]", { opacity: 0, y: 70 });
        ScrollTrigger.batch(gsap.utils.toArray<HTMLElement>("[data-art]"), {
          start: "top 95%",
          once: true,
          onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 0.9, ease: "brand", stagger: 0.07 }),
        });
      });
      // The wall changes height with the brand, so everything below has to be measured again.
      if (!inDialog) ScrollTrigger.refresh();
    },
    { scope: rootRef, dependencies: [selected, showAll], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef}>
      {groups.length > 1 ? (
        <FilterBar label="Choose a brand" options={groups.map((group) => group.name)} value={selected} onChange={(next) => {
            setSelected(next);
            setShowAll(false);
          }} />
      ) : null}
      {note ? <p className="mt-8 max-w-[56ch] text-lg text-brand-white/80">{note}</p> : null}
      <ul
        key={selected}
        className={`mt-10 ${layout === "portrait" ? "columns-2 gap-4 md:columns-3 md:gap-6 xl:columns-4" : "grid items-start gap-4 md:grid-cols-2 md:gap-6"}`}
      >
        {images.map((image, index) => (
          <li key={image.src} data-art className={`${layout === "portrait" ? "mb-4 break-inside-avoid md:mb-6" : ""} ${shortened && index >= PHONE_START ? "max-md:hidden" : ""}`}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              data-cursor="view"
              className="group block w-full cursor-pointer overflow-hidden rounded-[16px] bg-surface md:rounded-[24px]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={layout === "portrait" ? "(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 48vw" : "(min-width: 768px) 48vw, 96vw"}
                className="h-auto w-full transition-[scale] duration-reveal ease-brand group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      {shortened ? (
        <div className="mt-4 md:hidden">
          <Button variant="secondary" className="w-full" onClick={() => setShowAll(true)}>
            Show all {images.length} posters
          </Button>
        </div>
      ) : null}
      {open && openIndex !== null ? (
        <MediaDialog
          title={open.alt}
          kind="image"
          wide
          footer={
            <span className="tabular-nums text-muted">
              {openIndex + 1} / {images.length}
            </span>
          }
          onStep={(by) => setOpenIndex((openIndex + by + images.length) % images.length)}
          onClose={() => setOpenIndex(null)}
        >
          <div className="relative h-[calc(100dvh-170px)]">
            <Image key={open.src} src={open.src} alt={open.alt} fill sizes="(min-width: 1140px) 1100px, 100vw" className="object-contain" />
          </div>
        </MediaDialog>
      ) : null}
    </div>
  );
}
