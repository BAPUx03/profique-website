import Image from "next/image";
import { RevealItems } from "@/components/motion/RevealItems";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { projects } from "@/content/projects";

/** Every brand in the portfolio as one row: what they do, what we made and when. A picture of the work rides along on the right. */
export function BrandIndex() {
  return (
    <RevealItems className="mt-10 border-t border-border md:mt-14">
      {projects.map((project, index) => {
        const cover = project.posters?.[0] ?? project.gallery[0];
        return (
          <li key={project.slug}>
            <TransitionLink
              href={`/work/${project.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-border py-5 no-underline transition-[background-color,padding] duration-normal ease-brand hover:bg-brand-lime hover:text-brand-black md:grid-cols-12 md:gap-x-6 md:py-6 md:hover:px-5"
            >
              <span className="row-span-2 self-start pt-1 text-sm font-semibold tabular-nums text-brand-lime group-hover:text-brand-black md:col-span-1 md:row-span-1 md:self-center md:pt-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[clamp(24px,3vw,40px)] leading-tight tracking-[-0.03em] md:col-span-4">{project.name}</h3>
              {cover ? (
                <span className="relative row-span-2 block size-16 overflow-hidden rounded-xl bg-surface md:order-last md:col-span-1 md:row-span-1 md:size-20 md:justify-self-end">
                  <Image
                    src={cover.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover transition-[scale] duration-reveal ease-brand group-hover:scale-110"
                  />
                </span>
              ) : null}
              <p className="text-[15px] text-muted group-hover:text-brand-black/75 md:col-span-3 md:text-base">{project.industry}</p>
              <p className="hidden text-[15px] text-brand-white/80 group-hover:text-brand-black md:col-span-2 md:block">{project.role}</p>
              <span className="hidden text-right text-sm tabular-nums text-muted group-hover:text-brand-black/75 md:col-span-1 md:block">
                {project.year}
              </span>
            </TransitionLink>
          </li>
        );
      })}
    </RevealItems>
  );
}
