import { ClipReveal } from "@/components/motion/ClipReveal";
import { BrandLink } from "@/components/sections/shared/BrandLink";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/content/types";

/** Large homepage card: full-width animated scene with an info row underneath. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <BrandLink project={project} className="max-md:bg-surface max-md:p-3 max-md:pb-6">
      <ClipReveal className="h-[min(50svh,118vw)] md:aspect-[2/1] md:h-auto">
        <ProjectScene project={project} invite />
      </ClipReveal>
      <div className="mt-5 grid gap-3 max-md:px-3 md:mt-6 md:grid-cols-12 md:gap-0 md:divide-x md:divide-border">
        <span className="font-semibold tabular-nums text-brand-lime md:col-span-1">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-[clamp(28px,3vw,44px)] md:col-span-4 md:px-4 lg:px-6">
          <span className="draw-underline">{project.name}</span>
        </h3>
        <div className="flex flex-wrap content-start gap-2 md:col-span-3 md:px-4 lg:px-6">
          {project.services.map((service) => (
            <Tag key={service}>{service}</Tag>
          ))}
        </div>
        <p className="max-w-[50ch] text-muted md:col-span-4 md:pl-4 lg:pl-6">{project.summary}</p>
      </div>
    </BrandLink>
  );
}
