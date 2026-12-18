import { CountUp } from "@/components/motion/CountUp";
import { ScrubText } from "@/components/motion/ScrubText";
import { TiltIn } from "@/components/motion/TiltIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { manifesto, studioStats } from "@/content/site";

export function Manifesto({ showStats = true }: { showStats?: boolean }) {
  return (
    <section className="overflow-hidden bg-soft px-[var(--gutter)] py-[clamp(96px,14vw,200px)] text-brand-black">
      <div className="mx-auto max-w-[1280px]">
        <SectionLabel index="01" tone="light">
          Who we are
        </SectionLabel>
        <TiltIn className="mt-12">
          <ScrubText
            as="h2"
            text={manifesto}
            className="max-w-[22ch] font-heading text-[clamp(32px,4.5vw,64px)] font-bold leading-[1.08] tracking-[-0.035em]"
          />
        </TiltIn>
        {showStats ? (
        <dl className="mt-20 grid gap-8 sm:grid-cols-3">
          {studioStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-t border-brand-black/20 pt-6">
              <dt className="text-charcoal">{stat.label}</dt>
              <dd className="font-heading text-[clamp(40px,5vw,72px)] font-bold leading-[1.08] tracking-[-0.035em]">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
        ) : null}
      </div>
    </section>
  );
}
