import { Magnetic } from "@/components/motion/Magnetic";
import { ProjectCard } from "@/components/sections/shared/ProjectCard";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/content/projects";

/** Alternating widths give the list its rhythm. */
const LAYOUT = ["", "md:ml-auto md:w-4/5", "", "md:w-4/5", ""];

export function SelectedWork() {
  return (
    <section className="container py-[clamp(96px,14vw,200px)]">
      <SectionLabel index="02">Selected work</SectionLabel>
      <h2 className="mt-6">Work that earns its place.</h2>
      <ul className="mt-16 flex flex-col gap-[clamp(64px,8vw,120px)]">
        {projects.slice(0, 5).map((project, index) => (
          <li key={project.slug} className={LAYOUT[index]}>
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
      <div className="mt-[clamp(64px,8vw,120px)] flex justify-center">
        <Magnetic>
          <Button href="/work" variant="fill" size="lg">
            View all work
          </Button>
        </Magnetic>
      </div>
    </section>
  );
}
