import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { JournalList } from "@/components/sections/shared/JournalList";
import { journal } from "@/content/journal";

export function JournalPreview() {
  return (
    <section className="container py-(--section-space)">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SplitReveal as="h2" by="words" text="Notes from the studio." />
        <TransitionLink href="/journal" className="group py-2 font-bold no-underline">
          <span className="draw-underline">View all notes</span>
        </TransitionLink>
      </div>
      <JournalList posts={journal.slice(0, 5)} />
    </section>
  );
}
