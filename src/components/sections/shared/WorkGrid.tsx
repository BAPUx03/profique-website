"use client";

import { useRef, useState } from "react";
import { BrandLink } from "@/components/sections/shared/BrandLink";
import { PrCard } from "@/components/sections/shared/PrCard";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { FilterBar } from "@/components/ui/FilterBar";
import { prGroups } from "@/content/pr";
import type { Project, WorkCategory } from "@/content/types";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const PR = "PR & marketing";
const FILTERS: ("All" | WorkCategory | typeof PR)[] = ["All", "Packaging", PR, "Posters", "Logo design", "Websites", "Films"];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState("All");
  const isShown = (project: Project) => filter === "All" || project.services.some((service) => service === filter);
  const showPr = filter === "All" || filter === PR;
  const count = projects.filter(isShown).length + (showPr ? prGroups.length : 0);

  const changeFilter = (next: string) => {
    if (gridRef.current) flipState.current = Flip.getState(gridRef.current.children);
    setFilter(next);
  };

  useGSAP(
    () => {
      const state = flipState.current;
      flipState.current = null;
      if (!state) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ScrollTrigger.refresh();
        return;
      }
      Flip.from(state, {
        duration: 0.7,
        ease: "brand",
        absolute: true,
        onEnter: (items) => gsap.fromTo(items, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }),
        onLeave: (items) => gsap.to(items, { opacity: 0, scale: 0.9, duration: 0.3 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { scope: gridRef, dependencies: [filter] },
  );

  return (
    <section aria-label="Projects" className="container">
      <FilterBar label="Filter projects by service" options={FILTERS} value={filter} onChange={changeFilter} />
      <p role="status" className="sr-only">
        {count} {count === 1 ? "project" : "projects"} shown
      </p>
      <ul ref={gridRef} className="relative mt-8 grid items-start gap-x-6 gap-y-10 md:mt-12 md:gap-y-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} data-flip-id={project.slug} className={isShown(project) ? "" : "hidden"}>
            <BrandLink project={project}>
              <div
                className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-[24px]"
              >
                <ProjectScene project={project} priority={index === 0} invite />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="text-[clamp(24px,2.4vw,36px)]">
                  <span className="draw-underline">{project.name}</span>
                </h2>
                <span className="tabular-nums text-muted">{project.year}</span>
              </div>
              <p className="mt-1 text-muted">{[project.services.join(", "), `${project.gallery.length} designs`].join(" · ")}</p>
            </BrandLink>
          </li>
        ))}
        {prGroups.map((group) => (
          <li key={group.name} data-flip-id={group.name} className={showPr ? "" : "hidden"}>
            <PrCard group={group} />
          </li>
        ))}
      </ul>
    </section>
  );
}
