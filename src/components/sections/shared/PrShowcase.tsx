"use client";

import { useRef, useState } from "react";
import { RevealItems } from "@/components/motion/RevealItems";
import { ReelCard, ReelDialog } from "@/components/sections/shared/ReelShowcase";
import { FilterBar } from "@/components/ui/FilterBar";
import { Tag } from "@/components/ui/Tag";
import { prGroups } from "@/content/pr";
import type { Reel } from "@/content/reels";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/** PR and marketing work, one client at a time: what it was for, what was made, and the reels. */
export function PrShowcase({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(prGroups[0].name);
  const [open, setOpen] = useState<Reel | null>(null);
  const group = prGroups.find(({ name }) => name === selected) ?? prGroups[0];

  // Clients have different amounts of work, so everything below has to be measured again.
  useGSAP(() => ScrollTrigger.refresh(), { scope: rootRef, dependencies: [selected] });

  return (
    <div ref={rootRef} className="mt-10">
      <FilterBar label="Choose a client for PR and marketing" options={prGroups.map(({ name }) => name)} value={selected} onChange={setSelected} />
      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
        <div aria-live="polite" className="min-w-0 md:sticky md:top-28 md:col-span-4 md:self-start">
          <p className="font-semibold text-brand-lime">{group.kind}</p>
          <Heading className="mt-2 text-[clamp(28px,3vw,44px)]">{group.name}</Heading>
          <p className="mt-4 text-lg leading-[1.6] text-brand-white/80">{group.note}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {group.made.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 md:col-span-8">
          <RevealItems key={group.name} className="pf-rail md:grid md:grid-cols-3 md:gap-6">
            {group.reels.map((reel) => (
              <li key={reel.id} data-pr-reel className="max-md:w-[62vw]">
                <ReelCard reel={reel} onOpen={() => setOpen(reel)} />
              </li>
            ))}
          </RevealItems>
        </div>
      </div>
      {open ? <ReelDialog list={group.reels} reel={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}
