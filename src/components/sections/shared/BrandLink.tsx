"use client";

import { useState, type ReactNode } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { BrandGallery } from "@/components/sections/shared/BrandGallery";
import type { Project } from "@/content/types";
import { followSign } from "@/lib/follow";
import { tintOf } from "@/lib/tint";

/**
 * Card link that opens every design of the brand on the spot. It stays a real link, so opening it
 * in a new tab (or without JavaScript) leads to the project page.
 */
export function BrandLink({ project, children, className = "" }: { project: Project; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const [sign] = useState(followSign);
  return (
    <>
      <TransitionLink
        href={`/work/${project.slug}`}
        aria-haspopup="dialog"
        data-tint={tintOf(project)}
        {...sign}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setOpen(true);
        }}
        className={`group block no-underline ${className}`}
      >
        {children}
      </TransitionLink>
      {open ? <BrandGallery project={project} onClose={() => setOpen(false)} /> : null}
    </>
  );
}
