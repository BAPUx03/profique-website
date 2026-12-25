import { TransitionLink } from "@/components/motion/TransitionLink";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { JournalBrowser } from "@/components/sections/shared/JournalBrowser";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ContentImage } from "@/components/ui/ContentImage";
import { journal } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";

const intro = "Short, practical notes on branding, packaging and design.";
export const metadata = pageMetadata("Journal", intro, "/journal");

export default function JournalPage() {
  const [featured, ...rest] = journal;
  return (
    <main>
      <PageHero title="Journal" intro={intro} />
      {/* The newest note as a cover story. */}
      <section data-chapter="Latest" className="container pb-(--section-space)">
        <TransitionLink href={`/journal/${featured.slug}`} data-cursor="Read" className="group grid items-end gap-8 no-underline md:grid-cols-12 md:gap-12">
          <span className="relative block aspect-[4/3] overflow-hidden rounded-[28px] md:col-span-7">
            <span className="absolute inset-0 transition-[scale] duration-[1200ms] ease-brand group-hover:scale-[1.04]">
              <ContentImage src={featured.cover.src} alt={featured.cover.alt} sizes="(min-width: 768px) 58vw, 100vw" priority />
            </span>
          </span>
          <span className="block md:col-span-5">
            <span className="pf-label text-brand-lime">
              Latest · {featured.category} · {featured.year}
            </span>
            <span className="pf-display mt-4 block text-[clamp(40px,5vw,84px)]">
              <span className="draw-underline">{featured.title}</span>
            </span>
            <span className="mt-5 block max-w-[42ch] text-lg text-brand-white/80">{featured.excerpt}</span>
            <span className="pf-label mt-6 block">Read the note →</span>
          </span>
        </TransitionLink>
      </section>
      <JournalBrowser posts={rest} />
      <FinalCta />
    </main>
  );
}
