import { RevealItems } from "@/components/motion/RevealItems";
import { RiseColumns } from "@/components/motion/RiseColumns";
import { inkOn } from "@/lib/tint";
import { Tag } from "@/components/ui/Tag";
import type { BrandNotes } from "@/content/brand-notes";

/** The look of the brand: character words, then its colours as tall columns that rise one by one and fill the width. */
export function BrandColours({ notes }: { notes: BrandNotes }) {
  return (
    <section aria-labelledby="look-title" className="container pb-(--section-space)">
      <div className="grid gap-6 md:grid-cols-12">
        <h2 id="look-title" className="md:col-span-5">
          The look.
        </h2>
        <div className="md:col-span-7">
          <p className="font-heading text-[clamp(26px,3vw,44px)] font-bold leading-[1.15] tracking-[-0.03em]">
            {notes.character.join(". ")}.
          </p>
          <p className="mt-4 max-w-[52ch] text-brand-white/80">{notes.colourNote}</p>
        </div>
      </div>
      <RiseColumns className="mt-10 flex h-[min(64svh,620px)] gap-2 md:mt-14 md:gap-3">
        {notes.colours.map((colour) => (
          <li
            key={colour.name}
            data-rise
            className="flex min-w-0 flex-1 flex-col justify-end rounded-[16px] border border-white/10 p-3 md:rounded-[24px] md:p-5"
            style={{ background: colour.hex, color: inkOn(colour.hex) }}
          >
            <p className="font-semibold leading-tight [writing-mode:vertical-rl] rotate-180 md:rotate-0 md:[writing-mode:horizontal-tb]">{colour.name}</p>
            <p className="pf-label mt-1 hidden opacity-75 md:block">{colour.hex}</p>
          </li>
        ))}
      </RiseColumns>
    </section>
  );
}

/** Short notes on the thinking behind single posters, packs and marks. */
export function BrandIdeas({ notes }: { notes: BrandNotes }) {
  return (
    <section aria-labelledby="ideas-title" className="container pb-(--section-space)">
      <h2 id="ideas-title">{notes.ideasTitle}</h2>
      <RevealItems className="pf-rail mt-10 md:mt-12 md:grid md:grid-cols-2 md:gap-6">
        {notes.ideas.map((idea) => (
          <li key={idea.title} className="rounded-[24px] bg-surface p-7 max-md:w-[80vw] md:p-10">
            <Tag>{idea.kind}</Tag>
            <h3 className="mt-6">{idea.title}</h3>
            <p className="mt-3 text-brand-white/80">{idea.text}</p>
          </li>
        ))}
      </RevealItems>
    </section>
  );
}
