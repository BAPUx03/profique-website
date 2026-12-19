"use client";

import { useState } from "react";
import { ReelCard, ReelDialog } from "@/components/sections/shared/ReelShowcase";
import { ContentImage } from "@/components/ui/ContentImage";
import { ROUND_BUTTON } from "@/components/ui/MediaDialog";
import { useModal } from "@/components/ui/useModal";
import type { PrGroup } from "@/content/pr";
import type { Reel } from "@/content/reels";

/** Left, right, then the middle one on top. On hover the covers open up like a hand of cards. They always stay whole inside the card. */
const PLACES = [
  "-translate-x-[76%] -rotate-[9deg] md:-translate-x-[90%] md:group-hover:-translate-x-[98%] md:group-hover:-rotate-[12deg]",
  "translate-x-[76%] rotate-[9deg] md:translate-x-[90%] md:group-hover:translate-x-[98%] md:group-hover:rotate-[12deg]",
  "z-10 group-hover:-translate-y-[3%]",
];

function PrGallery({ group, onClose }: { group: PrGroup; onClose: () => void }) {
  const ref = useModal();
  const [open, setOpen] = useState<Reel | null>(null);
  const facts = [
    ["Client", group.name],
    ["Type", group.kind],
    ["Made", group.made.join(", ")],
  ];

  return (
    <dialog
      ref={ref}
      aria-label={`${group.name}, all PR work`}
      // Closing the player inside must not close this view as well
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      data-lenis-prevent
      className="media-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-brand-black text-brand-white"
    >
      <div className="sticky top-0 z-20 border-b border-border bg-brand-black/95">
        <div className="container flex items-center justify-between gap-4 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-[clamp(24px,3vw,40px)]">{group.name}</h2>
            <p className="text-[15px] text-muted">{group.reels.length} reels</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close PR work" className={`${ROUND_BUTTON} shrink-0`}>
            ✕
          </button>
        </div>
      </div>
      <div className="container pb-24 pt-10 md:pt-16">
        <p className="max-w-[22ch] text-balance font-heading text-[clamp(30px,4.4vw,68px)] font-bold leading-[1.06] tracking-[-0.035em]">{group.summary}</p>
        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-12">
          <p className="max-w-[60ch] text-lg leading-[1.6] text-brand-white/80 md:col-span-7">{group.note}</p>
          <dl className="grid content-start gap-4 md:col-span-5">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-border pt-4">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <h3 className="mt-16 border-t border-border pt-6 text-[clamp(30px,4vw,60px)] md:mt-28 md:pt-10">The reels.</h3>
        <p className="mt-3 text-lg text-brand-white/80">Tap any one to watch it.</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-6">
          {group.reels.map((reel) => (
            <li key={reel.id} data-pr-item>
              <ReelCard reel={reel} onOpen={() => setOpen(reel)} />
            </li>
          ))}
        </ul>
      </div>
      {open ? <ReelDialog list={group.reels} reel={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </dialog>
  );
}

/** Card for one PR and marketing client, next to the brand cards. It opens everything made for that client. */
export function PrCard({ group }: { group: PrGroup }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        data-cursor="view"
        data-cursor-label="Open"
        className="group block w-full cursor-pointer text-left"
      >
        <span className="relative block aspect-square overflow-hidden rounded-[24px] md:aspect-[4/3]" style={{ background: group.background }}>
          {group.reels.slice(0, 3).map((reel, index) => (
            <span
              key={reel.id}
              className={`absolute inset-0 m-auto aspect-[9/16] h-[60%] overflow-hidden rounded-[14px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-transform duration-reveal ease-brand md:h-[70%] md:rounded-[18px] ${PLACES[(index + 2) % 3]}`}
            >
              <ContentImage src={`/reels/${reel.id}.jpg`} alt="" sizes="(min-width: 768px) 20vw, 38vw" />
            </span>
          ))}
        </span>
        <span className="mt-5 flex items-baseline justify-between gap-4">
          <span className="font-heading text-[clamp(24px,2.4vw,36px)] font-bold leading-[1.1] tracking-[-0.03em]">
            <span className="draw-underline">{group.name}</span>
          </span>
          <span className="text-muted">{group.reels.length} reels</span>
        </span>
        <span className="mt-1 block text-muted">PR &amp; marketing · {group.kind}</span>
      </button>
      {open ? <PrGallery group={group} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
