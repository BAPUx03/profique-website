import { SplitReveal } from "@/components/motion/SplitReveal";
import { FilmShowcase } from "@/components/sections/shared/FilmShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { LogoWall } from "@/components/sections/shared/LogoWall";
import { PackShelf } from "@/components/sections/shared/PackShelf";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PosterWall } from "@/components/sections/shared/PosterWall";
import { ReelShowcase } from "@/components/sections/shared/ReelShowcase";
import { WorkGrid } from "@/components/sections/shared/WorkGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/content/projects";
import { films, logos, packs } from "@/content/showcase";
import { pageMetadata } from "@/lib/metadata";

const intro = "Packs, posters, logos and films for brands people meet every day. Browse by brand, or jump to what you need.";
export const metadata = pageMetadata("Work", intro, "/work");

const CATEGORIES = [
  ["Brands", "brands"],
  ["Packaging", "packaging"],
  ["Posters", "posters"],
  ["Logo design", "logo-design"],
  ["Films", "films"],
  ["Reels", "reels"],
];

const posterGroups = projects
  .filter((project) => project.services.includes("Posters"))
  .map((project) => ({ name: project.name, note: project.summary, images: project.gallery.filter((image) => image.alt.includes("poster")) }));

const SECTION = "container scroll-mt-20 py-[clamp(64px,11vw,160px)]";

const INTRO = "mt-4 max-w-[56ch] text-lg text-brand-white/80";

export default function WorkPage() {
  return (
    <main>
      <PageHero title="Work" intro={intro}>
        <nav aria-label="Work categories" className="mt-10">
          <ul className="pf-rail md:flex md:flex-wrap md:gap-2">
            {CATEGORIES.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-cursor="link"
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-pill border border-border px-5 font-semibold no-underline transition-colors duration-normal hover:border-brand-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <div id="brands" className="scroll-mt-28">
        <WorkGrid projects={projects} />
      </div>
      <section id="packaging" className={SECTION}>
        <SectionLabel index="01">Packaging</SectionLabel>
        <SplitReveal as="h2" by="words" text="Made to be picked up." className="mt-6" />
        <p className={INTRO}>
          A pack has a few seconds on the shelf. We make the product clear, the flavour easy to find and the whole range feel like one family.
        </p>
        <PackShelf packs={packs} />
      </section>
      <section id="posters" className={SECTION}>
        <SectionLabel index="02">Posters</SectionLabel>
        <SplitReveal as="h2" by="words" text="One idea at a time." className="mt-6" />
        <p className={`${INTRO} mb-10`}>
          Every poster starts with a single thought and one clear picture. Choose a brand to see how its campaign works as a set.
        </p>
        <PosterWall groups={posterGroups} />
      </section>
      <section id="logo-design" className={SECTION}>
        <SectionLabel index="03">Logo design</SectionLabel>
        <SplitReveal as="h2" by="words" text="Marks with a reason." className="mt-6" />
        <p className={INTRO}>A good logo can be explained in one sentence. Here is the thought behind each of these.</p>
        <LogoWall logos={logos} />
      </section>
      <FilmShowcase id="films" index="04" title="Ads that move." intro="Launch films, brand films and festive greetings. Tap any one to watch it with sound." films={films} />
      <div id="reels" className="scroll-mt-20">
        <ReelShowcase index="05" />
      </div>
      <FinalCta />
    </main>
  );
}
