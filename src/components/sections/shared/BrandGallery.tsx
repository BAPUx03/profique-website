"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import { PosterWall } from "@/components/sections/shared/PosterWall";
import { ROUND_BUTTON } from "@/components/ui/MediaDialog";
import { useModal } from "@/components/ui/useModal";
import type { Project } from "@/content/types";

/** Full-screen view of everything made for one brand, opened from its card. */
export function BrandGallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useModal();

  return (
    <dialog
      ref={ref}
      aria-label={`${project.name}, all work`}
      // Closing the image viewer inside must not close the gallery as well
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      data-lenis-prevent
      className="media-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-brand-black text-brand-white"
    >
      <div className="sticky top-0 z-10 border-b border-border bg-brand-black/95">
        <div className="container flex items-center justify-between gap-4 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-[clamp(24px,3vw,40px)]">{project.name}</h2>
            <p className="text-[15px] text-muted">{project.gallery.length} designs</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close gallery" className={`${ROUND_BUTTON} shrink-0`}>
            ✕
          </button>
        </div>
      </div>
      <div className="container pb-24 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <p className="max-w-[56ch] text-lg text-brand-white/80">{project.summary}</p>
          {/* The dialog closes on the same click, so the page transition is not hidden behind it */}
          <span onClickCapture={onClose}>
            <TransitionLink href={`/work/${project.slug}`} className="group inline-block py-2 font-bold no-underline">
              <span className="draw-underline">Read the full story →</span>
            </TransitionLink>
          </span>
        </div>
        <PosterWall groups={[{ name: project.name, images: project.gallery }]} layout={project.galleryLayout} inDialog />
      </div>
    </dialog>
  );
}
