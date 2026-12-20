import { SplitReveal } from "@/components/motion/SplitReveal";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { perks, roles, type Role } from "@/content/company";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const intro = "For designers, editors and writers who care about the details and want to see their work out in the world.";
export const metadata = pageMetadata("Careers", intro, "/careers");

function RoleDetail({ role }: { role: Role }) {
  const subject = encodeURIComponent(`Application: ${role.title}`);
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <p className="text-lg text-brand-white/80 md:col-span-5">{role.summary}</p>
      <div className="md:col-span-7">
        <ul className="border-t border-border">
          {role.expectations.map((item) => (
            <li key={item} className="border-b border-border py-2">
              {item}
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${site.email}?subject=${subject}`}
          className="mt-6 inline-flex min-h-12 items-center rounded-pill bg-brand-lime px-6 font-bold text-brand-black no-underline hover:bg-brand-lime-hover"
        >
          Apply by email
        </a>
      </div>
    </div>
  );
}

export default function CareersPage() {
  return (
    <main>
      <PageHero title="Careers" intro={intro} />
      <section className="container">
        <SplitReveal as="h2" by="words" text="What you can expect." />
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk) => (
            <div key={perk.title} className="border-t border-border pt-6">
              <h3>{perk.title}</h3>
              <p className="mt-3 text-brand-white/80">{perk.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container py-(--section-space)">
        <SplitReveal as="h2" by="words" text="Open roles." className="mb-10" />
        {roles.length === 0 ? (
          <p className="max-w-[48ch] text-lg text-brand-white/80">
            There are no open roles right now, but we are always happy to see good work. Send your portfolio to{" "}
            <a href={`mailto:${site.email}?subject=Portfolio`}>
              {site.email}
            </a>
            .
          </p>
        ) : null}
        <Accordion
          items={roles.map((role, index) => ({
            id: `role-${index + 1}`,
            title: role.title,
            meta: `${role.type}, ${role.location}`,
            content: <RoleDetail role={role} />,
          }))}
        />
      </section>
      <FinalCta />
    </main>
  );
}
