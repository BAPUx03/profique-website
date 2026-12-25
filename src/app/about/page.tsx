import Image from "next/image";
import { RevealItems } from "@/components/motion/RevealItems";
import { ScrubText } from "@/components/motion/ScrubText";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { AboutLogo } from "@/components/sections/about/AboutLogo";
import { AboutSteps } from "@/components/sections/about/AboutSteps";
import { BrandIndex } from "@/components/sections/about/BrandIndex";
import { VisitingCard } from "@/components/sections/contact/VisitingCard";
import { HeroMark } from "@/components/sections/home/HeroMark";
import { Numbers } from "@/components/sections/home/Numbers";
import { Recognition } from "@/components/sections/home/Recognition";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { LogoWall } from "@/components/sections/shared/LogoWall";
import { PosterMarquee } from "@/components/sections/shared/PosterMarquee";
import { Button } from "@/components/ui/Button";
import { DisciplineShape } from "@/components/ui/DisciplineShape";
import { aboutIntro, aboutNumbers, aboutStatement, offers, studioFacts, type Offer } from "@/content/about";
import { values } from "@/content/company";
import { projects } from "@/content/projects";
import { logos } from "@/content/showcase";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About", aboutIntro, "/about");

const SPACE = "py-(--section-space)";

function AboutHero() {
  return (
    <section className="overflow-hidden">
      <div className="container flex min-h-svh flex-col gap-6 pb-12 pt-24 md:grid md:min-h-[min(100svh,860px)] md:grid-cols-12 md:items-center md:gap-8 md:pt-28">
        <HeroMark everywhere className="md:order-2 md:col-span-5 md:h-[clamp(320px,42vw,560px)]" />
        <div className="md:order-1 md:col-span-7">
          <SplitReveal text="We make brands hard to miss." by="words" className="pf-display max-w-[11ch] text-[clamp(48px,7.6vw,120px)]" />
          <p className="mt-6 max-w-[46ch] text-brand-white/80 md:mt-8 md:text-lg">{aboutIntro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/work">See our work</Button>
            <Button href="/contact" variant="secondary">
              Start a project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <TransitionLink href={offer.href} className="group block no-underline">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]" style={{ background: offer.background }}>
        {offer.image ? (
          <Image
            src={offer.image.src}
            alt={offer.image.alt}
            fill
            sizes="(min-width: 640px) 48vw, 96vw"
            className="object-contain p-[7%] transition-[scale] duration-reveal ease-brand group-hover:scale-[1.05]"
          />
        ) : (
          <DisciplineShape
            shape="pills"
            className="absolute inset-0 m-auto h-[72%] transition-[rotate] duration-reveal ease-brand group-hover:rotate-6"
          />
        )}
      </div>
      <h3 className="mt-5">
        <span className="draw-underline">{offer.title}</span>
      </h3>
      <p className="mt-2 max-w-[44ch] text-brand-white/80">{offer.text}</p>
    </TransitionLink>
  );
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      {/* Our own mark builds itself from the p and the F, right after the opening line. */}
      <AboutLogo />
      <Recognition />

      <section aria-label="Who we are" data-chapter="Who we are" data-tone="soft" data-focus="dark" className="pf-chapter bg-soft text-brand-black">
        <div className="container">
          <ScrubText as="h2" className="pf-editorial max-w-[22ch] text-[clamp(32px,5vw,80px)]">
            {aboutStatement}
          </ScrubText>
        </div>
      </section>
      <Numbers items={aboutNumbers} />

      <section aria-labelledby="about-brands" className={`container ${SPACE}`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SplitReveal as="h2" by="words" id="about-brands" text="The brands we have built." className="max-w-[14ch]" />
          <p className="max-w-[40ch] text-brand-white/80 md:text-right">
            {projects.length} brands, from namkeen and drinks to logistics and property. Open any one to see the full story.
          </p>
        </div>
        <BrandIndex />
      </section>

      <section aria-labelledby="about-logos" className="bg-surface">
        <div className={`container ${SPACE}`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SplitReveal as="h2" by="words" id="about-logos" text="Logos we have drawn." className="max-w-[12ch]" />
            <TransitionLink href="/work" className="group self-start py-2 font-bold no-underline md:self-auto">
              <span className="draw-underline">See all our work →</span>
            </TransitionLink>
          </div>
          <p className="mt-5 max-w-[52ch] text-brand-white/80 md:text-lg">
            Every mark starts with the story of the brand. Then we cut it down until one look is enough.
          </p>
          <LogoWall logos={logos} />
        </div>
      </section>

      <section className={`container ${SPACE}`}>
        <SplitReveal as="h2" by="words" text="Everything a brand needs to be seen." className="max-w-[18ch]" />
        <RevealItems className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 md:gap-y-16">
          {offers.map((offer) => (
            <li key={offer.title}>
              <OfferCard offer={offer} />
            </li>
          ))}
        </RevealItems>
      </section>

      <AboutSteps />

      <section className="container pb-(--section-space)">
        <SplitReveal as="h2" by="words" text="What we hold to." />
        {/* A horizontal accordion: the panel under the pointer (or focus) opens, the others stay narrow. Stacked on phones. */}
        <ul className="pf-values mt-10 flex flex-col gap-3 md:mt-14 md:h-[min(62svh,560px)] md:flex-row">
          {values.map((value, index) => (
            <li key={value.title} tabIndex={0} className="pf-value group relative overflow-hidden rounded-[24px] bg-surface p-6 outline-offset-4 md:p-8">
              <span className="pf-label text-brand-lime">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="pf-display mt-4 text-[clamp(32px,3.6vw,56px)] md:mt-auto">{value.title}</h3>
              <p className="pf-value-text mt-3 max-w-[36ch] text-brand-white/80 md:text-lg">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="overflow-hidden bg-surface">
        <div className={`container ${SPACE}`}>
          <VisitingCard>
            <SplitReveal as="h2" by="words" text="The studio at a glance." className="max-w-[12ch]" />
            <dl className="mt-8 border-t border-border">
              {studioFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-brand-lime">{fact.label}</dt>
                  <dd className="m-0 text-brand-white/80">{fact.value}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-b border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-semibold text-brand-lime">Talk to us</dt>
                <dd className="m-0 flex flex-wrap gap-x-5 gap-y-1">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-semibold">{site.phone}</a>
                  <a href={`mailto:${site.email}`} className="font-semibold">{site.email}</a>
                  <a href={site.whatsappHello} target="_blank" rel="noopener" className="font-semibold">WhatsApp</a>
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-[42ch] text-[15px] text-muted">Turn the card over: one scan puts our number and email in your phone.</p>
          </VisitingCard>
        </div>
      </section>

      <PosterMarquee />
      <FinalCta />
    </main>
  );
}
