import { PageHero } from "@/components/sections/shared/PageHero";
import type { TitledText } from "@/content/company";

export function LegalPage({ title, sections }: { title: string; sections: TitledText[] }) {
  return (
    <main>
      <PageHero title={title} size="long" />
      <div className="container flex flex-col gap-10 pb-[clamp(96px,14vw,200px)] text-lg">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-[clamp(24px,2.4vw,32px)]">{section.title}</h2>
            <p className="mt-3 text-brand-white/80">{section.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
