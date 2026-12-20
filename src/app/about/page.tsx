import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { RevealItems } from "@/components/motion/RevealItems";
import { ScrubText } from "@/components/motion/ScrubText";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { AboutLogo } from "@/components/sections/about/AboutLogo";
import { AboutSteps } from "@/components/sections/about/AboutSteps";
import { VisitingCard } from "@/components/sections/contact/VisitingCard";
import { HeroMark } from "@/components/sections/home/HeroMark";
import { Recognition } from "@/components/sections/home/Recognition";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PosterMarquee } from "@/components/sections/shared/PosterMarquee";
import { Button } from "@/components/ui/Button";
import { DisciplineShape } from "@/components/ui/DisciplineShape";
import { aboutIntro, aboutNumbers, aboutStatement, offers, type Offer } from "@/content/about";
import { values } from "@/content/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About", aboutIntro, "/about");

const SPACE = "py-(--section-space)";

function AboutHero() {
  return (
    <section className="overflow-hidden">
      <div className="container flex min-h-svh flex-col gap-6 pb-12 pt-24 md:grid md:min-h-[min(100svh,860px)] md:grid-cols-12 md:items-center md:gap-8 md:pt-28">
        <HeroMark everywhere className="md:order-2 md:col-span-5 md:h-[clamp(320px,42vw,560px)]" />
        <div className="md:order-1 md:col-span-7">
          <SplitReveal
            text="We make brands hard to miss."
            by="words"
            className="max-w-[12ch] text-[clamp(44px,7vw,104px)] leading-[0.98]"
          />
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
      <Recognition />

      <section aria-label="Who we are" className="bg-soft text-brand-black">
        <div className={`container ${SPACE}`}>
          <ScrubText
            as="h2"
            text={aboutStatement}
            className="max-w-[26ch] font-heading text-[clamp(28px,4.4vw,60px)] font-bold leading-[1.1] tracking-[-0.035em]"
          />
          <dl className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-20 lg:grid-cols-4 lg:gap-x-8">
            {aboutNumbers.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end border-t-2 border-brand-black pt-4">
                <dt className="mt-2 font-semibold">{item.label}</dt>
                <dd className="m-0 font-heading text-[clamp(48px,8vw,104px)] font-bold leading-none tracking-[-0.035em]">
                  <CountUp value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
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

      <AboutLogo />
      <AboutSteps />

      <section className="container pb-(--section-space)">
        <SplitReveal as="h2" by="words" text="What we hold to." />
        <RevealItems className="mt-10 border-t border-border md:mt-14">
          {values.map((value) => (
            <li
              key={value.title}
              className="group grid gap-2 border-b border-border py-7 md:grid-cols-2 md:items-baseline md:gap-8 md:py-9"
            >
              <h3 className="text-[clamp(28px,4vw,52px)] tracking-[-0.035em] transition-[color,translate] duration-normal ease-brand group-hover:translate-x-2 group-hover:text-brand-lime">
                {value.title}
              </h3>
              <p className="text-brand-white/80 md:text-lg">{value.text}</p>
            </li>
          ))}
        </RevealItems>
      </section>

      <section className="overflow-hidden bg-surface">
        <div className={`container ${SPACE}`}>
          <VisitingCard>
            <SplitReveal as="h2" by="words" text="Keep our card." className="max-w-[12ch]" />
            <p className="mt-5 max-w-[42ch] text-brand-white/80 md:text-lg">
              One tap puts our number and email in your phone, ready for the day your brand needs us.
            </p>
          </VisitingCard>
        </div>
      </section>

      <PosterMarquee />
      <FinalCta />
    </main>
  );
}
