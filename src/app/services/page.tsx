import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Accordion } from "@/components/ui/Accordion";
import { faqs, pricing } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { Service } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";

const intro = "Four disciplines under one roof, so the idea survives the trip from first sketch to shelf.";
export const metadata = pageMetadata("Services", intro, "/services");

function ServiceDetail({ service }: { service: Service }) {
  const related = projects.filter((project) => project.services.some((category) => service.work.includes(category))).slice(0, 4);
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <p className="text-lg text-brand-white/80 md:col-span-5">{service.description}</p>
      <div className="md:col-span-4">
        <h3 className="text-xl">Deliverables</h3>
        <ul className="mt-3 border-t border-border">
          {service.deliverables.map((item) => (
            <li key={item} className="border-b border-border py-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="md:col-span-3" hidden={related.length === 0}>
        <h3 className="text-xl">Related work</h3>
        <ul className="mt-3">
          {related.map((project) => (
            <li key={project.slug}>
              <TransitionLink href={`/work/${project.slug}`} data-cursor="link" className="group inline-block py-1.5 no-underline">
                <span className="draw-underline">{project.name}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main>
      <PageHero title="Services" intro={intro} />
      <section aria-label="Disciplines" className="container">
        <Accordion
          size="lg"
          headingLevel="h2"
          items={services.map((service) => ({
            id: service.slug,
            title: service.title,
            meta: service.index,
            content: <ServiceDetail service={service} />,
          }))}
        />
      </section>
      <section className="container py-[clamp(96px,14vw,200px)]">
        <h2>How we price.</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {pricing.map((item) => (
            <div key={item.title} className="border-t border-border pt-6">
              <h3>{item.title}</h3>
              <p className="mt-3 text-brand-white/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container pb-[clamp(96px,14vw,200px)]">
        <h2 className="mb-10">Fair questions.</h2>
        <Accordion
          items={faqs.map((faq, index) => ({
            id: `faq-${index + 1}`,
            title: faq.title,
            content: <p className="text-lg text-brand-white/80">{faq.text}</p>,
          }))}
        />
      </section>
      <FinalCta />
    </main>
  );
}
