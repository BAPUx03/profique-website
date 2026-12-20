import { SplitReveal } from "@/components/motion/SplitReveal";
import { FilmShowcase } from "@/components/sections/shared/FilmShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { LogoWall } from "@/components/sections/shared/LogoWall";
import { PackShelf } from "@/components/sections/shared/PackShelf";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PosterWall } from "@/components/sections/shared/PosterWall";
import { PrShowcase } from "@/components/sections/shared/PrShowcase";
import { ReelShowcase } from "@/components/sections/shared/ReelShowcase";
import { WebShelf } from "@/components/sections/shared/WebShelf";
import { WorkGrid } from "@/components/sections/shared/WorkGrid";
import { projects } from "@/content/projects";
import { films, logos, packs } from "@/content/showcase";
import { pageMetadata } from "@/lib/metadata";

const intro = "Packs, posters, logos, websites, films and PR for brands people meet every day. Browse by brand, or jump to what you need.";
export const metadata = pageMetadata("Work", intro, "/work");

const CATEGORIES = [
  ["Brands", "brands"],
  ["Packaging", "packaging"],
  ["PR & marketing", "pr-marketing"],
  ["Posters", "posters"],
  ["Logo design", "logo-design"],
  ["Websites", "websites"],
  ["Films", "films"],
  ["Reels", "reels"],
];

const posterGroups = projects
  .filter((project) => project.services.includes("Posters"))
  .map((project) => ({ name: project.name, note: project.summary, images: project.gallery.filter((image) => image.alt.includes("poster")) }));

const filmGroups = projects
  .map((project) => ({ name: project.name, films: films.filter((film) => film.project === project.slug) }))
  .filter((group) => group.films.length > 0);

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
        <SplitReveal as="h2" by="words" text="Made to be picked up." />
        <p className={INTRO}>
          A pack has a few seconds on the shelf. We make the product clear, the flavour easy to find and the whole range feel like one family. Choose a brand to see its packs.
        </p>
        <PackShelf packs={packs} />
      </section>
      <section id="pr-marketing" className={SECTION}>
        <SplitReveal as="h2" by="words" text="Seen, heard and talked about." />
        <p className={INTRO}>PR and marketing for people, companies and public life. Choose a client to see the reels we made for them.</p>
        <PrShowcase />
      </section>
      <section id="posters" className={SECTION}>
        <SplitReveal as="h2" by="words" text="One idea at a time." />
        <p className={`${INTRO} mb-10`}>
          Every poster starts with a single thought and one clear picture. Choose a brand to see how its campaign works as a set.
        </p>
        <PosterWall groups={posterGroups} />
      </section>
      <section id="logo-design" className={SECTION}>
        <SplitReveal as="h2" by="words" text="Marks with a reason." />
        <p className={INTRO}>A good logo can be explained in one sentence. Here is the thought behind each of these.</p>
        <LogoWall logos={logos} />
      </section>
      <section id="websites" className={SECTION}>
        <SplitReveal as="h2" by="words" text="Websites and apps that get to the point." />
        <p className={INTRO}>A website or an app has one job: help people find what they came for. These do it on every phone.</p>
        <WebShelf />
      </section>
      <FilmShowcase id="films" title="Ads that move." intro="Launch films, brand films and festive greetings. Choose a brand, then tap a film to watch it with sound." groups={filmGroups} />
      <div id="reels" className="scroll-mt-20">
        <ReelShowcase />
      </div>
      <FinalCta />
    </main>
  );
}
