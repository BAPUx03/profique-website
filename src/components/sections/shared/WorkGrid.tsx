"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { BrandLink } from "@/components/sections/shared/BrandLink";
import { PrCard } from "@/components/sections/shared/PrCard";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { FilterBar } from "@/components/ui/FilterBar";
import { prGroups } from "@/content/pr";
import type { Project, WorkCategory } from "@/content/types";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { tintOf } from "@/lib/tint";

const PR = "PR & marketing";
const FILTERS: ("All" | WorkCategory | typeof PR)[] = ["All", "Packaging", PR, "Posters", "Logo design", "Websites", "Films"];

/**
 * Every project, as an index of big names (the opening of the Work page) or as a grid of scenes.
 * In the index a picture of the project under the pointer rides along with it. Filters work in both, and the items
 * that stay glide to their new places (GSAP Flip). Every item opens all designs of the brand on the spot (BrandLink).
 */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"index" | "grid">("index");
  const [hovered, setHovered] = useState<number | null>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState("All");
  const isShown = (project: Project) => filter === "All" || project.services.some((service) => service === filter);
  const showPr = filter === "All" || filter === PR;
  const count = projects.filter(isShown).length + (showPr ? prGroups.length : 0);

  // The preview follows the pointer with a little lag and leans into sideways movement. Mouse only.
  const follow = useRef<((x: number, y: number) => void) | null>(null);
  useGSAP(() => {
    const preview = previewRef.current;
    if (!preview || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const toX = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" });
    const toY = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" });
    const lean = gsap.quickTo(preview, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    follow.current = (x, y) => {
      toX(x - preview.offsetWidth / 2);
      toY(y - preview.offsetHeight / 2);
      lean(gsap.utils.clamp(-8, 8, (x - lastX) * 0.35));
      lastX = x;
    };
    return () => {
      follow.current = null;
    };
  }, [view]);
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === "mouse") follow.current?.(event.clientX, event.clientY);
  };

  const changeView = (next: "index" | "grid") => {
    setHovered(null);
    setView(next);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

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
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <FilterBar label="Filter projects by service" options={FILTERS} value={filter} onChange={changeFilter} />
        <div role="group" aria-label="Show projects as" className="flex gap-1 rounded-pill border border-border p-1">
          {(["index", "grid"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => changeView(option)}
              className={`pf-label min-h-10 cursor-pointer rounded-pill px-5 transition-colors duration-normal ease-brand ${view === option ? "bg-brand-lime text-brand-black" : "text-muted hover:text-brand-white"}`}
            >
              {option === "index" ? "Index" : "Grid"}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {count} {count === 1 ? "project" : "projects"} shown
      </p>
      {view === "index" ? (
        <>
          <ul ref={gridRef} onPointerMove={onPointer} onPointerLeave={() => setHovered(null)} className="relative mt-8 border-b border-border md:mt-12">
            {projects.map((project, index) => (
              <li key={project.slug} data-flip-id={project.slug} className={isShown(project) ? "border-t border-border" : "hidden"} onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(index)}>
                <BrandLink project={project} className="py-4 md:py-5">
                  <div className="flex items-baseline gap-4 md:gap-8">
                  <span className="pf-label w-8 shrink-0 text-muted">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className={`pf-display min-w-0 flex-1 text-[clamp(34px,6.4vw,108px)] transition-[color,translate] duration-normal ease-brand ${hovered === index ? "translate-x-3 text-brand-lime" : hovered !== null ? "text-brand-white/30" : ""}`}>
                    {project.name}
                  </h2>
                  <span className="pf-label hidden shrink-0 text-right text-muted md:block">
                    {project.services.slice(0, 2).join(" · ")}
                    <span className="block tabular-nums">{project.year}</span>
                  </span>
                  </div>
                </BrandLink>
              </li>
            ))}
            {prGroups.map((group) => (
              <li key={group.name} data-flip-id={group.name} className={showPr ? "border-t border-border" : "hidden"}>
                <TransitionLink href="/pr" className="group flex items-baseline gap-4 py-4 no-underline md:gap-8 md:py-5">
                  <span className="pf-label w-8 shrink-0 text-muted">PR</span>
                  <span className="pf-display min-w-0 flex-1 text-[clamp(34px,6.4vw,108px)] text-brand-white/70 transition-colors duration-normal group-hover:text-brand-lime">{group.name}</span>
                  <span className="pf-label hidden shrink-0 text-muted md:block">{PR}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
          {/* The picture under the pointer. Mouse only, and only while a name is under it. */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[min(30vw,420px)] [@media(pointer:fine)]:md:block"
          >
            <div className="absolute inset-0 overflow-hidden rounded-[20px] transition-[scale] duration-500 ease-brand" style={{ scale: hovered === null ? 0 : 1 }}>
              {projects.map((project, index) => (
                <div
                  key={project.slug}
                  className={`absolute inset-0 transition-opacity duration-300 ${hovered === index ? "opacity-100" : "opacity-0"}`}
                  style={{ background: tintOf(project) ?? "#171717" }}
                >
                  {hovered !== null ? <Image src={project.gallery[0].src} alt="" fill sizes="420px" className="object-contain p-[8%]" /> : null}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <ul ref={gridRef} className="relative mt-8 grid items-start gap-x-6 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-14">
          {projects.map((project, index) => (
            <li key={project.slug} data-flip-id={project.slug} className={isShown(project) ? "" : "hidden"}>
              <BrandLink project={project}>
                <div className="relative aspect-square overflow-hidden rounded-[24px] md:aspect-[4/3]">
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
      )}
    </section>
  );
}
