"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import { BrandFlow } from "@/components/sections/shared/BrandFlow";
import { BrandStorySection } from "@/components/sections/shared/BrandStorySection";
import { ROUND_BUTTON } from "@/components/ui/MediaDialog";
import { useModal } from "@/components/ui/useModal";
import { brandNotes } from "@/content/brand-notes";
import type { Project } from "@/content/types";

/** Full-screen view of everything made for one brand, opened from its card. */
export function BrandGallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useModal();
  const notes = brandNotes[project.slug];
  const facts = [
    ["Client", project.client],
    ["Industry", project.industry],
    ["Our role", project.role],
    ["Made", project.made],
  ];
  // The dialog closes on the same click, so the page transition is not hidden behind it
  const fullStory = (
    <span onClickCapture={onClose}>
      <TransitionLink href={`/work/${project.slug}`} className="group mt-5 inline-block py-2 font-bold no-underline">
        <span className="draw-underline">Read the full story →</span>
      </TransitionLink>
    </span>
  );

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
      <div className="container pb-24 pt-10 md:pt-16">
        <section aria-label={`About ${project.name}`}>
          <p className="max-w-[22ch] font-heading text-[clamp(30px,4.4vw,68px)] font-bold leading-[1.06] tracking-[-0.035em]">{project.summary}</p>
          <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <p className="max-w-[34ch] font-heading text-[clamp(21px,2vw,30px)] font-semibold leading-[1.35] tracking-[-0.02em]">{project.tale.join(" ")}</p>
              <p className="mt-6 max-w-[60ch] text-lg leading-[1.6] text-brand-white/80">{notes.about}</p>
              {fullStory}
            </div>
            <dl className="grid content-start gap-4 md:col-span-5">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-border pt-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        {project.story ? (
          <div className="mt-12 md:mt-20">
            <BrandStorySection story={project.story} />
          </div>
        ) : (
          <section aria-label="The thinking" className="mt-12 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-6">
            {[
              ["The challenge", project.challenge],
              ["Our idea", project.approach],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] bg-surface p-6 md:rounded-[36px] md:p-12">
                <h3 className="text-[clamp(26px,2.6vw,40px)]">{title}</h3>
                <p className="mt-4 text-lg leading-[1.6] text-brand-white/80">{text}</p>
              </div>
            ))}
          </section>
        )}
        <div className="mt-16 md:mt-28">
          <BrandFlow project={project} inDialog />
        </div>
      </div>
    </dialog>
  );
}
