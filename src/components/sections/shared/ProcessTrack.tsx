import { SplitReveal } from "@/components/motion/SplitReveal";
import { HorizontalPin } from "@/components/motion/HorizontalPin";
import { processPhases } from "@/content/process";

export function ProcessTrack() {
  return (
    <section>
      <HorizontalPin
        label="Our process, four phases"
        header={
          <SplitReveal as="h2" by="words" text="Four phases. No surprises." />
        }
      >
        {processPhases.map((phase) => (
          <article
            key={phase.title}
            className="flex h-full min-h-[440px] flex-col justify-between gap-8 rounded-[24px] border border-border bg-brand-black p-6 md:h-[58svh] md:min-h-[360px] md:p-10"
          >
            <span
              aria-hidden="true"
              className="font-heading text-[clamp(96px,12vw,180px)] font-bold leading-[0.85] tracking-[-0.035em] text-transparent [-webkit-text-stroke:2px_var(--brand-lime)]"
            >
              {phase.index}
            </span>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-[clamp(28px,3vw,44px)]">{phase.title}</h3>
                <p className="mt-3 text-brand-white/80">{phase.summary}</p>
              </div>
              <ul className="self-end border-t border-border">
                {phase.outputs.map((output) => (
                  <li key={output} className="border-b border-border py-2 text-[15px] font-semibold">
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </HorizontalPin>
    </section>
  );
}
