import { BrandScene } from "@/components/sections/shared/BrandScene";
import { PosterFan } from "@/components/sections/shared/PosterFan";
import type { Project } from "@/content/types";

/** The posters themselves for poster campaigns, the packs and marks for brands the studio also designed for. */
export function ProjectScene({ project, decorative = false, priority = false }: { project: Project; decorative?: boolean; priority?: boolean }) {
  if (project.posters) {
    return <PosterFan scene={project.scene} posters={project.posters} label={decorative ? "" : `${project.name} posters`} eager={priority} />;
  }
  return <BrandScene scene={project.scene} label={decorative ? "" : `${project.name} brand work`} priority={priority} />;
}
