import { FillDigits } from "@/components/motion/FillDigits";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProcessPath } from "@/components/sections/home/ProcessPath";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PhaseTimeline } from "@/components/sections/shared/PhaseTimeline";
import { processPhases } from "@/content/process";
import { pageMetadata } from "@/lib/metadata";

const intro = "Four clear steps from the first conversation to the launch. You always know what is happening and what comes next.";
export const metadata = pageMetadata("Process", intro, "/process");

export default function ProcessPage() {
  return (
    <main>
      {/* The four phase numbers fill with lime as the page scrolls. */}
      <header data-chapter="Process" className="container pb-(--section-space) pt-[clamp(116px,13vw,176px)]">
        <SplitReveal text="Process." by="chars" className="pf-display text-[clamp(56px,10vw,160px)]" />
        <p className="mt-6 max-w-[52ch] text-lg text-brand-white/80">{intro}</p>
        <div className="mt-12 md:mt-16">
          <FillDigits digits={processPhases.map((phase) => phase.index)} />
        </div>
      </header>
      <ProcessPath outputs />
      <section data-chapter="Each phase" className="container py-(--section-space)">
        <SplitReveal as="h2" by="words" text="What happens in each phase." className="mb-10 md:mb-16" />
        <PhaseTimeline phases={processPhases} />
      </section>
      <FinalCta />
    </main>
  );
}
