import { ScrubText } from "@/components/motion/ScrubText";
import { TiltIn } from "@/components/motion/TiltIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { manifesto } from "@/content/site";

export function Manifesto() {
  return (
    <section className="overflow-hidden bg-soft px-[var(--gutter)] py-[clamp(72px,14vw,200px)] text-brand-black">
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
      </div>
    </section>
  );
}
