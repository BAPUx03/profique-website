import { RevealItems } from "@/components/motion/RevealItems";
import { Tag } from "@/components/ui/Tag";
import type { BrandNotes } from "@/content/brand-notes";

/** The look of the brand: character words and its colours. */
export function BrandColours({ notes }: { notes: BrandNotes }) {
  return (
    <section aria-labelledby="look-title" className="container pb-[clamp(72px,14vw,200px)]">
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
      <RevealItems className="pf-rail mt-10 md:mt-12 md:flex md:gap-6">
        {notes.colours.map((colour) => (
          <li key={colour.name} className="max-md:w-[38vw] md:flex-1">
            <div className="aspect-[3/4] rounded-[20px] border border-border" style={{ background: colour.hex }} />
            <p className="mt-3 font-semibold">{colour.name}</p>
            <p className="text-[15px] tabular-nums text-muted">{colour.hex}</p>
          </li>
        ))}
      </RevealItems>
    </section>
  );
}

/** Short notes on the thinking behind single posters, packs and marks. */
export function BrandIdeas({ notes }: { notes: BrandNotes }) {
  return (
    <section aria-labelledby="ideas-title" className="container pb-[clamp(72px,14vw,200px)]">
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
