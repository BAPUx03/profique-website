import { ChasingDot } from "@/components/motion/ChasingDot";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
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

/** Perk cards: the first is large and lime, the others fill in around it. */
const BENTO = [
  "bg-brand-lime text-brand-black md:col-span-3 md:row-span-2",
  "bg-surface md:col-span-3",
  "bg-charcoal md:col-span-2",
  "bg-soft text-brand-black md:col-span-1",
];

export default function CareersPage() {
  return (
    <main>
      {/* The line misses its full stop until the mouse finds it: the dot chases the pointer around the opening. */}
      <header data-chapter="Careers" className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden">
        <div className="container pb-(--section-space) pt-32">
          <p className="pf-label text-brand-lime">Careers</p>
          <h1 className="pf-display mt-6 max-w-[11ch] text-[clamp(52px,10vw,168px)]">
            Come make it unmistakable
            <ChasingDot />
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg text-brand-white/80">{intro}</p>
        </div>
      </header>

      <section data-chapter="What you can expect" className="container">
        <SplitReveal as="h2" by="words" text="What you can expect." />
        {/* A bento of perks: one large, the rest around it, each in a colour of the studio. */}
        <ul className="mt-12 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          {perks.map((perk, index) => (
            <li
              key={perk.title}
              data-focus={index === 0 || index === 3 ? "dark" : undefined}
              className={`flex min-h-[220px] flex-col justify-between rounded-[24px] p-7 md:p-9 ${BENTO[index % BENTO.length]}`}
            >
              <span className="pf-label opacity-70">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className={`pf-display block ${index === 0 ? "text-[clamp(40px,5vw,80px)]" : "text-[clamp(30px,3vw,44px)]"}`}>{perk.title}</span>
                <span className="mt-3 block max-w-[40ch] opacity-80">{perk.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section data-chapter="Open roles" className="container py-(--section-space)">
        <SplitReveal as="h2" by="words" text="Open roles." className="mb-10" />
        {roles.length === 0 ? (
          <div className="flex flex-col items-start gap-8 rounded-[28px] border border-border p-8 md:flex-row md:items-end md:justify-between md:p-12">
            <div>
              <p className="pf-display text-[clamp(32px,4vw,60px)]">No open roles right now.</p>
              <p className="mt-4 max-w-[48ch] text-lg text-brand-white/80">We are always happy to see good work. Send us your portfolio and we will write back.</p>
            </div>
            <Button href={`mailto:${site.email}?subject=Portfolio`} size="lg">
              Send your portfolio
            </Button>
          </div>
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
