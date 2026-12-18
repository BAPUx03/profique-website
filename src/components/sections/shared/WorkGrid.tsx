"use client";

import { useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ContentImage } from "@/components/ui/ContentImage";
import { FilterBar } from "@/components/ui/FilterBar";
import type { Discipline, Project } from "@/content/types";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const FILTERS: ("All" | Discipline)[] = ["All", "Strategy", "Identity", "Digital", "Content", "Packaging"];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState("All");
  const isShown = (project: Project) => filter === "All" || project.services.some((service) => service === filter);
  const count = projects.filter(isShown).length;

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
      <ul ref={gridRef} className="relative mt-12 grid items-start gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} data-flip-id={project.slug} className={isShown(project) ? "" : "hidden"}>
            <TransitionLink href={`/work/${project.slug}`} data-cursor="view" className="group block no-underline">
              <div
                className={`relative overflow-hidden rounded-[24px] ${index % 4 === 0 || index % 4 === 3 ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-square"}`}
              >
                <ContentImage
                  src={project.cover.src}
                  alt={project.cover.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority={index === 0}
                  className="saturate-[0.85] transition-[scale,filter] duration-reveal ease-brand group-hover:scale-[1.03] group-hover:saturate-100"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="text-[clamp(24px,2.4vw,36px)]">
                  <span className="draw-underline">{project.name}</span>
                </h2>
                <span className="tabular-nums text-muted">{project.year}</span>
              </div>
              <p className="mt-1 text-muted">{project.services.join(", ")}</p>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
