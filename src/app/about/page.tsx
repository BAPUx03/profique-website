import { Manifesto } from "@/components/sections/home/Manifesto";
import { PosterMarquee } from "@/components/sections/shared/PosterMarquee";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { values } from "@/content/company";
import { pageMetadata } from "@/lib/metadata";

const intro = "A small studio with strong opinions and steady hands.";
export const metadata = pageMetadata("About", intro, "/about");

export default function AboutPage() {
  return (
    <main>
      <PageHero title="About" intro={intro} />
      <Manifesto />
      <section className="container py-[clamp(72px,14vw,200px)]">
        <h2>What we hold to.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="rounded-[24px] bg-surface p-8 md:p-10">
              <h3>{value.title}</h3>
              <p className="mt-3 text-brand-white/80">{value.text}</p>
            </div>
          ))}
        </div>
      </section>
      <PosterMarquee />
      <FinalCta />
    </main>
  );
}
