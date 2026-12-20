import { SplitReveal } from "@/components/motion/SplitReveal";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PhaseTimeline } from "@/components/sections/shared/PhaseTimeline";
import { ProcessTrack } from "@/components/sections/shared/ProcessTrack";
import { processPhases } from "@/content/process";
import { pageMetadata } from "@/lib/metadata";

const intro = "Four clear steps from the first conversation to the launch. You always know what is happening and what comes next.";
export const metadata = pageMetadata("Process", intro, "/process");

export default function ProcessPage() {
  return (
    <main>
      <PageHero title="Process" intro={intro} />
      <ProcessTrack />
      <section className="container py-(--section-space)">
        <SplitReveal as="h2" by="words" text="What happens in each phase." className="mb-10 md:mb-16" />
        <PhaseTimeline phases={processPhases} />
      </section>
      <FinalCta />
    </main>
  );
}
