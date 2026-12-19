import { Magnetic } from "@/components/motion/Magnetic";
import { PhoneStack } from "@/components/motion/PhoneStack";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProjectCard } from "@/components/sections/shared/ProjectCard";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/content/projects";

/** Alternating widths give the list its rhythm. */
const LAYOUT = ["", "md:ml-auto md:w-4/5", "", "md:w-4/5", ""];

export function SelectedWork() {
  return (
    <section className="container py-[clamp(72px,14vw,200px)]">
      <SectionLabel index="02">Selected work</SectionLabel>
      <SplitReveal as="h2" by="words" text="Work that earns its place." className="mt-6" />
      <PhoneStack className="mt-10 flex flex-col gap-6 md:mt-16 md:gap-[clamp(64px,8vw,120px)]" itemClassNames={LAYOUT}>
        {projects.slice(0, 5).map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </PhoneStack>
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
