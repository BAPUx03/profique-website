import { SplitReveal } from "@/components/motion/SplitReveal";
import { VisitingCard } from "@/components/sections/contact/VisitingCard";
import { BriefForm } from "@/components/sections/shared/BriefForm";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const intro = "Tell us about your brand and what you need. Book a call or send a brief, whichever is easier for you.";
export const metadata = pageMetadata("Contact", intro, "/contact");

export default function ContactPage() {
  const callSubject = encodeURIComponent("Book a call");
  return (
    <main>
      {/* The visiting card is the opening: large, leaning to the pointer, turning over to a code that saves the contact. */}
      <section id="call" data-chapter="Contact" className="scroll-mt-28 overflow-hidden pb-(--section-space) pt-[clamp(110px,12vw,160px)]">
        <div className="container">
          <VisitingCard>
            <SplitReveal text="Contact." by="chars" className="pf-display text-[clamp(56px,9vw,150px)]" />
            <p className="mt-6 max-w-[44ch] text-lg text-brand-white/80">{intro}</p>
            <dl className="mt-8 border-t border-border">
              {[
                ["Email", <a key="email" href={`mailto:${site.email}`} className="font-semibold">{site.email}</a>],
                ["Phone and WhatsApp", <a key="phone" href={site.whatsappHello} target="_blank" rel="noopener noreferrer" className="font-semibold">{site.phone}</a>],
                ["Studio", site.address],
              ].map(([label, value]) => (
                <div key={label as string} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="pf-label text-muted sm:pt-1">{label}</dt>
                  <dd className="m-0">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* TODO: replace with the scheduling link or embed */}
              <Button href={`mailto:${site.email}?subject=${callSubject}`}>Suggest a time for a call</Button>
              <p className="text-[15px] text-muted">30 minutes. Send two or three times that suit you.</p>
            </div>
          </VisitingCard>
        </div>
      </section>

      {/* The brief, one question at a time, on its own stage. */}
      <section id="brief" data-chapter="Send a brief" className="scroll-mt-20 border-t border-border py-(--section-space)">
        <div className="mx-auto max-w-[880px] px-[var(--gutter)]">
          <p className="pf-label text-brand-lime">One question at a time</p>
          <SplitReveal as="h2" by="words" text="Send a brief." className="pf-display mb-10 mt-4 text-[clamp(44px,6vw,96px)]" />
          <BriefForm />
        </div>
      </section>
    </main>
  );
}
