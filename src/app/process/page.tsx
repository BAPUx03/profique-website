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
      <section className="container py-[clamp(72px,14vw,200px)]">
        <h2 className="mb-16">What happens in each phase.</h2>
        <PhaseTimeline phases={processPhases} />
      </section>
      <FinalCta />
    </main>
  );
}
