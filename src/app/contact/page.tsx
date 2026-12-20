import { SplitReveal } from "@/components/motion/SplitReveal";
import { VisitingCard } from "@/components/sections/contact/VisitingCard";
import { BriefForm } from "@/components/sections/shared/BriefForm";
import { PageHero } from "@/components/sections/shared/PageHero";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const intro = "Tell us about your brand and what you need. Book a call or send a brief, whichever is easier for you.";
export const metadata = pageMetadata("Contact", intro, "/contact");

export default function ContactPage() {
  const callSubject = encodeURIComponent("Book a call");
  return (
    <main>
      <PageHero title="Contact" intro={intro} />
      <div className="container grid items-start gap-6 pb-(--section-space) lg:grid-cols-12">
        <section id="call" className="scroll-mt-28 rounded-[24px] border border-border p-6 md:p-10 lg:col-span-5">
          <SplitReveal as="h2" by="words" text="Book a call." />
          <p className="mt-4 text-brand-white/80">
            A 30-minute talk about your project. Send us two or three times that suit you and we will confirm one.
          </p>
          {/* TODO: replace with the scheduling link or embed */}
          <Button variant="secondary" href={`mailto:${site.email}?subject=${callSubject}`} className="mt-8">
            Suggest a time
          </Button>
          <dl className="mt-12 flex flex-col gap-5 border-t border-border pt-8">
            <div>
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Phone and WhatsApp</dt>
              <dd>
                <a href={site.whatsappHello} target="_blank" rel="noopener noreferrer">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Studio</dt>
              <dd>{site.address}</dd>
            </div>
          </dl>
          <div className="mt-10">
            <VisitingCard />
          </div>
        </section>
        <section id="brief" className="scroll-mt-28 rounded-[24px] border border-border p-6 md:p-10 lg:col-span-7">
          <SplitReveal as="h2" by="words" text="Send a brief." className="mb-8" />
          <BriefForm />
        </section>
      </div>
    </main>
  );
}
