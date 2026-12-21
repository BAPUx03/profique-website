import { ActScene } from "@/components/sections/shared/ActScene";
import { BrandScene } from "@/components/sections/shared/BrandScene";
import { DhaasuScene } from "@/components/sections/shared/DhaasuScene";
import { FryloScene } from "@/components/sections/shared/FryloScene";
import { GulalooScene } from "@/components/sections/shared/GulalooScene";
import { JupiScene } from "@/components/sections/shared/JupiScene";
import { KhakhraScene } from "@/components/sections/shared/KhakhraScene";
import { PosterFan } from "@/components/sections/shared/PosterFan";
import { SamratScene } from "@/components/sections/shared/SamratScene";
import { SkyScene } from "@/components/sections/shared/SkyScene";
import { WebScene } from "@/components/sections/shared/WebScene";
import type { Project } from "@/content/types";
import { websites } from "@/content/websites";

interface ProjectSceneProps {
  project: Project;
  decorative?: boolean;
  priority?: boolean;
  /** For cards that open the gallery: shows a small "open" sign where the scene has one. */
  invite?: boolean;
}

/** The brand's own world when the studio built it, the posters themselves for poster campaigns, the packs and marks for brands the studio also designed for. */
export function ProjectScene({ project, decorative = false, priority = false, invite = false }: ProjectSceneProps) {
  if (project.slug === "pick-and-bite") {
    return <KhakhraScene label={decorative ? "" : "Pick & Bite Khakhra on Repeat pack artwork: the bear plays a khakhra like a record"} priority={priority} invite={invite} />;
  }
  if (project.slug === "jupi-food" && project.story) {
    return <JupiScene label={decorative ? "" : "Jupi Food logo: two founders and a shared smile"} tagline={`${project.story.tagline}.`} invite={invite} />;
  }
  if (project.slug === "dhaasu") {
    return <DhaasuScene label={decorative ? "" : "Dhaasu: the squirrel mascot skates past the snack packs and the logo"} priority={priority} invite={invite} />;
  }
  if (project.slug === "sky-choice") {
    return <SkyScene label={decorative ? "" : "Sky Choice International logo: a world map folded into a paper plane"} priority={priority} invite={invite} />;
  }
  if (project.slug === "gulaloo") {
    return <GulalooScene label={decorative ? "" : "Gulaloo: the name in bouncing pink letters and three dancing friends"} invite={invite ? "Hear how it got its name →" : undefined} />;
  }
  if (project.slug === "frylo-gol-mol") {
    return <FryloScene label={decorative ? "" : "Frylo Gol Mol: the golden papad ball counts down, flies to the moon and lands beside the packs"} priority={priority} invite={invite ? "See the space mission →" : undefined} />;
  }
  if (project.slug === "samrat-namkeen" && project.posters) {
    return <SamratScene posters={project.posters} label={decorative ? "" : "Samrat Namkeen posters in a cinema: the curtain opens and each poster takes the spotlight"} priority={priority} invite={invite ? "See all twenty posters →" : undefined} />;
  }
  const web = websites[project.slug];
  if (web) {
    return <WebScene web={web} label={decorative ? "" : web.app ? `${project.name} website on a desktop and the app on a phone` : `${project.name} website on a desktop and a phone`} priority={priority} invite={invite ? web.app ? "See the app and website →" : "Open the website →" : undefined} />;
  }
  if (project.acts) {
    return <ActScene acts={project.acts} label={decorative ? "" : `${project.name}: ${project.acts.map((act) => act.name).join(", ")}`} priority={priority} invite={invite ? "See the work →" : undefined} />;
  }
  if (project.posters) {
    return <PosterFan scene={project.scene} posters={project.posters} label={decorative ? "" : `${project.name} posters`} eager={priority} />;
  }
  return <BrandScene scene={project.scene} label={decorative ? "" : `${project.name} brand work`} priority={priority} />;
}
