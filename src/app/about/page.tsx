import { Manifesto } from "@/components/sections/home/Manifesto";
import { CultureMarquee } from "@/components/sections/shared/CultureMarquee";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { NumbersBand } from "@/components/sections/shared/NumbersBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ContentImage } from "@/components/ui/ContentImage";
import { values } from "@/content/company";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";

const intro = "A small studio with strong opinions and steady hands.";
export const metadata = pageMetadata("About", intro, "/about");

export default function AboutPage() {
  return (
    <main>
      <PageHero title="About" intro={intro} />
      <Manifesto showStats={false} />
      <section className="container py-[clamp(96px,14vw,200px)]">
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
      <section className="container pb-16">
        <h2>The people.</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {team.map((member) => (
            <li key={member.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
                <ContentImage
                  src={member.portrait.src}
                  alt={member.portrait.alt}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="grayscale transition-[scale,filter] duration-reveal ease-brand group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <h3 className="mt-4 text-xl">{member.name}</h3>
              <p className="text-muted">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <CultureMarquee />
      <NumbersBand />
      <FinalCta />
    </main>
  );
}
