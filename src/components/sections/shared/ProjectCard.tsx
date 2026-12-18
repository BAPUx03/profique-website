import { ClipImage } from "@/components/motion/ClipImage";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/content/types";

/** Large homepage card: full-width image with an info row underneath. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <TransitionLink href={`/work/${project.slug}`} data-cursor="view" className="group block no-underline">
      <ClipImage
        src={project.cover.src}
        alt={project.cover.alt}
        className="aspect-[4/3] md:aspect-video"
        imageClassName="saturate-[0.85] transition-[scale,filter] duration-reveal ease-brand group-hover:scale-[1.03] group-hover:saturate-100"
      />
      <div className="mt-6 grid gap-4 md:grid-cols-12 md:gap-0 md:divide-x md:divide-border">
        <span className="font-semibold tabular-nums text-brand-lime md:col-span-1">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-[clamp(28px,3vw,44px)] md:col-span-4 md:px-6">
          <span className="draw-underline">{project.name}</span>
        </h3>
        <div className="flex flex-wrap content-start gap-2 md:col-span-3 md:px-6">
          {project.services.map((service) => (
            <Tag key={service}>{service}</Tag>
          ))}
        </div>
        <p className="max-w-[50ch] text-muted md:col-span-4 md:pl-6">{project.summary}</p>
      </div>
    </TransitionLink>
  );
}
