import { BrandLink } from "@/components/sections/shared/BrandLink";
import { WebScene } from "@/components/sections/shared/WebScene";
import { RevealItems } from "@/components/motion/RevealItems";
import { projects } from "@/content/projects";
import { websites } from "@/content/websites";

/** The websites and apps the studio made. Each card scrolls through the real pages. An app gets the full width. */
export function WebShelf() {
  return (
    <RevealItems className="mt-10 grid grid-flow-row-dense gap-x-6 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-14">
      {projects.flatMap((project) => {
        const web = websites[project.slug];
        return web ? (
          <li key={project.slug} className={web.app ? "md:col-span-2" : ""}>
            <BrandLink project={project}>
              <div className={`relative aspect-square overflow-hidden rounded-[24px] sm:aspect-[4/3] ${web.app ? "md:aspect-[2/1]" : ""}`}>
                <WebScene web={web} label="" small={!web.app} />
              </div>
              <h3 className="mt-5 text-[clamp(24px,2.4vw,36px)]">
                <span className="draw-underline">{project.name}</span>
              </h3>
              <p className="mt-1 max-w-[48ch] text-muted">{web.note}</p>
            </BrandLink>
          </li>
        ) : (
          []
        );
      })}
    </RevealItems>
  );
}
