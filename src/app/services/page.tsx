import Image from "next/image";
import { Marquee } from "@/components/motion/Marquee";
import { PeelWords } from "@/components/motion/PeelWords";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FlipCard } from "@/components/ui/FlipCard";
import { faqs, waysToWork } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { Service } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";
import { tintOf } from "@/lib/tint";

const intro = "Logo, packaging, campaigns and websites from one studio, so your brand looks and sounds the same everywhere.";
export const metadata = pageMetadata("Services", intro, "/services");

/** Each service is a chapter in its own colour. Light ones carry dark text and dark focus rings. */
const TONES: Record<Service["tone"], { background: string; ink: string; light: boolean }> = {
  surface: { background: "var(--surface)", ink: "var(--brand-white)", light: false },
  charcoal: { background: "var(--brand-charcoal)", ink: "var(--brand-white)", light: false },
  soft: { background: "var(--brand-soft)", ink: "var(--brand-black)", light: true },
  lime: { background: "var(--brand-lime)", ink: "var(--brand-black)", light: true },
};
const FLIP_TONES = ["#d7ff00", "#f4f4f1", "#ff7a32"];

function ServiceChapter({ service }: { service: Service }) {
  const tone = TONES[service.tone];
  const related = projects.filter((project) => project.services.some((category) => service.work.includes(category))).slice(0, 4);
  return (
    <section
      id={service.slug}
      data-chapter={service.title}
      data-focus={tone.light ? "dark" : undefined}
      className="scroll-mt-16 overflow-hidden py-(--section-space)"
      style={{ background: tone.background, color: tone.ink }}
    >
      <div className="container grid gap-8 md:grid-cols-12">
        <p className="pf-label md:col-span-2">{service.index}</p>
        <div className="md:col-span-10">
          <h2 className="pf-display text-[clamp(48px,9vw,148px)]">{service.title}</h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-[1.6] opacity-85 md:text-xl">{service.description}</p>
        </div>
      </div>
      {/* What you get, running past. */}
      <Marquee duration={28} className="mt-12 border-y py-5 [border-color:color-mix(in_srgb,currentColor_20%,transparent)] md:mt-16">
        {service.deliverables.map((item) => (
          <span key={item} className="flex items-center whitespace-nowrap font-heading text-[clamp(24px,3vw,44px)] font-bold tracking-[-0.03em]">
            {item}
            <span aria-hidden="true" className="mx-8 size-3 rounded-full bg-current opacity-60" />
          </span>
        ))}
      </Marquee>
      <ul className="sr-only">
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {related.length > 0 ? (
        <div className="container mt-12 md:mt-16">
          <p className="pf-label opacity-70">Made with it</p>
          <ul className="pf-rail mt-5 md:grid md:grid-cols-4 md:gap-4">
            {related.map((project) => (
              <li key={project.slug} className="max-md:w-[62vw]">
                <TransitionLink href={`/work/${project.slug}`} className="group block no-underline">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px]" style={{ background: tintOf(project) ?? "#171717" }}>
                    <Image src={project.gallery[0].src} alt="" fill sizes="(min-width: 768px) 24vw, 62vw" className="object-contain p-[8%] transition-[scale] duration-reveal ease-brand group-hover:scale-105" />
                  </span>
                  <span className="mt-3 block font-semibold">
                    <span className="draw-underline">{project.name}</span>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main>
      <PeelWords words={["Identity", "Packaging", "Posters", "Films", "Websites", "PR"]} label="Services" intro={intro} />

      {services.map((service) => (
        <ServiceChapter key={service.slug} service={service} />
      ))}

      <section data-chapter="Ways to work" className="container py-(--section-space)">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SplitReveal as="h2" by="words" text="Three ways to work with us." className="max-w-[14ch]" />
          <p className="pf-label text-muted">Turn a card over</p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {waysToWork.map((item, index) => (
            <li key={item.title} className="text-brand-black">
              <FlipCard index={String(index + 1).padStart(2, "0")} title={item.title} text={item.text} tone={FLIP_TONES[index % FLIP_TONES.length]} />
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[44ch] text-lg text-brand-white/80">Not sure which one fits? Contact us and we will suggest the right way to begin.</p>
          <Button href="/contact">Contact us</Button>
        </div>
      </section>

      <section data-chapter="Questions" className="container grid gap-10 pb-(--section-space) md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SplitReveal as="h2" by="words" text="Questions people ask." />
          </div>
        </div>
        <div className="md:col-span-8">
          <Accordion
            items={faqs.map((faq, index) => ({
              id: `faq-${index + 1}`,
              title: faq.title,
              content: <p className="text-lg text-brand-white/80">{faq.text}</p>,
            }))}
          />
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
