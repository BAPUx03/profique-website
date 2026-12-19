import { PosterWall } from "@/components/sections/shared/PosterWall";
import type { Project } from "@/content/types";

/** Everything made for a brand, step by step: each step has a title, a short explanation and its pieces. */
export function BrandFlow({ project, inDialog = false }: { project: Project; inDialog?: boolean }) {
  const Title = inDialog ? "h3" : "h2";
  return (
    <div data-brand-flow className="flex flex-col gap-[clamp(64px,9vw,136px)]">
      {project.flow.map((part) => (
        <section key={part.title} aria-label={part.title}>
          <div className="grid gap-4 border-t border-border pt-6 md:grid-cols-12 md:gap-6 md:pt-10">
            <Title className="text-balance text-[clamp(30px,4vw,60px)] leading-[1.04] md:col-span-6">{part.title}</Title>
            <div className="md:col-span-6">
              <p className="max-w-[56ch] text-lg leading-[1.6] text-brand-white/80">{part.text}</p>
              <p className="mt-3 text-[15px] text-muted">
                {part.images.length} {part.images.length === 1 ? "design" : "designs"}. Tap {part.images.length === 1 ? "it" : "any one"} to see it full size.
              </p>
            </div>
          </div>
          <PosterWall groups={[{ name: part.title, images: part.images }]} layout={part.layout} inDialog={inDialog} />
        </section>
      ))}
    </div>
  );
}
