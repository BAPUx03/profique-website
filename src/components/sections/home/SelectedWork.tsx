import { Cinema } from "@/components/motion/Cinema";
import { WhenNear } from "@/components/motion/WhenNear";
import { BrandLink } from "@/components/sections/shared/BrandLink";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { Button } from "@/components/ui/Button";
import { projects } from "@/content/projects";

/** Shown on the homepage, in this order. */
const FEATURED = ["pick-and-bite", "dhaasu", "krinks", "gulaloo", "propshort", "revolt", "sky-choice", "frylo-gol-mol", "jupi-food", "samrat-namkeen"];
const featured = FEATURED.flatMap((slug) => projects.filter((project) => project.slug === slug));

/** The selected brands as full-screen slides in the cinema. A slide opens every design of the brand on the spot (BrandLink). */
export function SelectedWork() {
  return (
    <section data-chapter="Selected work" className="relative">
      <h2 className="sr-only">Brands we have worked on</h2>
      <Cinema count={featured.length}>
        {featured.map((project, index) => (
          <article key={project.slug} data-slide data-cursor="Open" className="pf-cinema-slide bg-brand-black" style={{ zIndex: index }}>
            <div data-slide-inner className="absolute inset-0 overflow-hidden">
              <BrandLink project={project} className="absolute inset-0">
                {/* Scenes start only when the cinema comes near, one after another, so they never weigh on the page load. */}
                <WhenNear within="[data-cinema]" order={index}>
                  <ProjectScene project={project} />
                </WhenNear>
                {/* The name runs huge along the bottom, over a shade that keeps it readable on any colour. */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pb-[clamp(20px,4vw,48px)] pt-32">
                  <span className="container flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <span className="pf-display block text-[clamp(44px,10vw,168px)] text-brand-white">{project.name}</span>
                    <span className="pf-label flex flex-wrap gap-x-4 gap-y-1 text-brand-white/80 md:mb-[1.2em] md:justify-end">
                      {project.services.map((service) => (
                        <span key={service}>{service}</span>
                      ))}
                    </span>
                  </span>
                </span>
              </BrandLink>
            </div>
          </article>
        ))}
      </Cinema>
      <div className="container flex justify-center py-(--section-space)">
        <Button href="/work" variant="secondary" size="lg">
          View all work
        </Button>
      </div>
    </section>
  );
}
