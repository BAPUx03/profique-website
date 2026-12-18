import { TransitionLink } from "@/components/motion/TransitionLink";
import { JournalList } from "@/components/sections/shared/JournalList";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { journal } from "@/content/journal";

export function JournalPreview() {
  return (
    <section className="container py-[clamp(96px,14vw,200px)]">
      <SectionLabel index="07">Journal</SectionLabel>
      <div className="mb-12 mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2>Notes from the studio.</h2>
        <TransitionLink href="/journal" data-cursor="link" className="group py-2 font-bold no-underline">
          <span className="draw-underline">View all notes</span>
        </TransitionLink>
      </div>
      <JournalList posts={journal.slice(0, 5)} />
    </section>
  );
}
