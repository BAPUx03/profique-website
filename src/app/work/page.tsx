import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ReelShowcase } from "@/components/sections/shared/ReelShowcase";
import { WorkGrid } from "@/components/sections/shared/WorkGrid";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

const intro = "Brands, packs and products we have helped stand up, speak clearly and hold their ground.";
export const metadata = pageMetadata("Work", intro, "/work");

export default function WorkPage() {
  return (
    <main>
      <PageHero title="Work" intro={intro} />
      <WorkGrid projects={projects} />
      <ReelShowcase index="01" />
      <FinalCta />
    </main>
  );
}
