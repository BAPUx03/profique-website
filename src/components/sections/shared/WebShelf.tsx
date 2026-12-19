import { BrandLink } from "@/components/sections/shared/BrandLink";
import { WebScene } from "@/components/sections/shared/WebScene";
import { RevealItems } from "@/components/motion/RevealItems";
import { projects } from "@/content/projects";
import { websites } from "@/content/websites";

/** The websites the studio made. Each card scrolls through the real page. */
export function WebShelf() {
  return (
    <RevealItems className="mt-10 grid gap-x-6 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-14">
      {projects.flatMap((project) => {
        const web = websites[project.slug];
        return web ? (
          <li key={project.slug}>
            <BrandLink project={project}>
              <div className="relative aspect-square overflow-hidden rounded-[24px] sm:aspect-[4/3]">
                <WebScene web={web} label="" />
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
