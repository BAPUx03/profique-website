import { Parallax } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { StackCards } from "@/components/motion/StackCards";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { DisciplineShape } from "@/components/ui/DisciplineShape";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/content/services";
import type { Service } from "@/content/types";

const TONES: Record<Service["tone"], { card: string; line: string; index: string }> = {
  surface: { card: "bg-surface text-brand-white", line: "border-border", index: "text-brand-lime" },
  charcoal: { card: "bg-charcoal text-brand-white", line: "border-brand-white/20", index: "text-brand-lime" },
  soft: { card: "bg-soft text-brand-black", line: "border-brand-black/15", index: "text-brand-black" },
  lime: { card: "bg-brand-lime text-brand-black", line: "border-brand-black/20", index: "text-brand-black" },
};

function CapabilityCard({ service }: { service: Service }) {
  const tone = TONES[service.tone];
  const isLight = service.tone === "soft" || service.tone === "lime";
  return (
    <article
      data-focus={isLight ? "dark" : undefined}
      className={`relative grid min-h-[min(70svh,560px)] grid-cols-12 gap-6 overflow-hidden p-6 md:h-[80svh] md:min-h-[520px] md:p-12 ${tone.card}`}
    >
      <div className="relative z-10 col-span-12 flex flex-col lg:col-span-7">
        <span className={`min-h-14 font-semibold tabular-nums md:min-h-0 ${tone.index}`}>{service.index}</span>
        <h3 className="mt-3 text-[clamp(34px,5vw,80px)] tracking-[-0.035em]">{service.title}</h3>
        <p className="mb-6 mt-4 max-w-[46ch] md:max-lg:max-w-[38ch]">{service.description}</p>
        <ul className={`mt-auto max-w-[560px] border-t ${tone.line}`}>
          {service.deliverables.map((item) => (
            <li key={item} className={`border-b py-1.5 text-[15px] font-semibold md:py-2 ${tone.line}`}>
              {item}
            </li>
          ))}
        </ul>
        <TransitionLink
          href={`/services#${service.slug}`}
          data-cursor="link"
          className="group mt-5 self-start py-1 font-bold no-underline"
        >
          <span className="draw-underline">
            Explore<span className="sr-only"> {service.title}</span> →
          </span>
        </TransitionLink>
      </div>
      <Parallax
        speed={6}
        rotate={14}
        className="pointer-events-none absolute right-5 top-5 size-16 md:right-10 md:top-10 md:size-44 lg:static lg:col-span-5 lg:size-auto lg:self-center"
      >
        <DisciplineShape shape={service.shape} className="mx-auto aspect-square h-auto w-full max-w-[420px]" />
      </Parallax>
    </article>
  );
}

export function Capabilities() {
  return (
    <section className="container py-[clamp(72px,14vw,200px)]">
      <SectionLabel index="05">What we do</SectionLabel>
      <SplitReveal as="h2" by="words" text="Four disciplines. One standard." className="mb-10 mt-6 md:mb-16" />
      <StackCards>
        {services.map((service) => (
          <CapabilityCard key={service.slug} service={service} />
        ))}
      </StackCards>
    </section>
  );
}
