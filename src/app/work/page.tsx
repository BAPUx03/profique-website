import { Archive, type ArchiveTab } from "@/components/sections/shared/Archive";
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

const posterGroups = projects
  .filter((project) => project.services.includes("Posters"))
  .map((project) => ({ name: project.name, note: project.summary, images: project.gallery.filter((image) => image.alt.includes("poster")) }));

const filmGroups = projects
  .map((project) => ({ name: project.name, films: films.filter((film) => film.project === project.slug) }))
  .filter((group) => group.films.length > 0);

const WRAP = "container pt-2";

/** The archive: everything by kind of work. The ids are addresses (/work#films), used by the footer. */
const tabs: ArchiveTab[] = [
  {
    id: "packaging",
    label: "Packaging",
    title: "Made to be picked up.",
    intro: "A pack has a few seconds on the shelf. We make the product clear, the flavour easy to find and the whole range feel like one family. Choose a brand to see its packs.",
    panel: <div className={WRAP}><PackShelf packs={packs} /></div>,
  },
  {
    id: "pr-marketing",
    label: "PR & marketing",
    title: "Seen, heard and talked about.",
    intro: "PR and marketing for people, companies and public life. Choose a client to see the reels we made for them.",
    panel: <div className={WRAP}><PrShowcase /></div>,
  },
  {
    id: "posters",
    label: "Posters",
    title: "One idea at a time.",
    intro: "Every poster starts with a single thought and one clear picture. Choose a brand to see how its campaign works as a set.",
    panel: <div className={`${WRAP} pt-10`}><PosterWall groups={posterGroups} /></div>,
  },
  {
    id: "logo-design",
    label: "Logo design",
    title: "Marks with a reason.",
    intro: "A good logo can be explained in one sentence. Here is the thought behind each of these.",
    panel: <div className={WRAP}><LogoWall logos={logos} /></div>,
  },
  {
    id: "websites",
    label: "Websites",
    title: "Websites and apps that get to the point.",
    intro: "A website or an app has one job: help people find what they came for. These do it on every phone.",
    panel: <div className={WRAP}><WebShelf /></div>,
  },
  {
    id: "films",
    label: "Films",
    panel: <FilmShowcase title="Ads that move." intro="Launch films, brand films and festive greetings. Choose a brand, then tap a film to watch it with sound." groups={filmGroups} />,
  },
  { id: "reels", label: "Reels", panel: <ReelShowcase /> },
];

export default function WorkPage() {
  return (
    <main>
      <PageHero title="Work" intro={intro} />
      <div id="brands" className="scroll-mt-28">
        <WorkGrid projects={projects} />
      </div>
      <Archive tabs={tabs} />
      <FinalCta />
    </main>
  );
}
