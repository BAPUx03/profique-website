"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { Pack3D } from "@/components/sections/shared/Pack3D";
import { TurningTub } from "@/components/sections/shared/TurningTub";
import type { BrandStory, SizedImage } from "@/content/types";

const PANEL = "overflow-hidden rounded-[24px] p-6 md:rounded-[36px] md:p-14";
const TITLE = "text-balance text-[clamp(32px,4.6vw,72px)] leading-[1.02] tracking-[-0.035em]";
const TEXT = "text-lg leading-[1.6]";
const MAIN = "bg-(--story-main) text-(--story-ink)";
const PAPER = "bg-(--story-paper) text-(--story-ink)";
const INK = "bg-(--story-ink) text-(--story-paper)";

function Picture({ image, sizes, className }: { image: SizedImage; sizes: string; className: string }) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className={className} />;
}

/** Title on the left, a short explanation on the right. */
function Opening({ title, text }: { title: string; text: string }) {
  return (
    <div className="pf-appear grid gap-5 md:grid-cols-2 md:items-end md:gap-12">
      <h3 className={TITLE}>{title}</h3>
      <p className={`max-w-[54ch] ${TEXT}`}>{text}</p>
    </div>
  );
}

/**
 * The whole brand world in one place, in the brand's own colours. Every part after the story is optional.
 * Used on the project page and in the full-screen gallery, so items appear through an observer that
 * works in any scrolling parent.
 */
export function BrandStorySection({ story }: { story: BrandStory }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { theme, build, guide, options, mascot, packaging, voice, now } = story;
  const arch = theme.frame === "arch";

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    });
    rootRef.current?.querySelectorAll(".pf-appear").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const colours = { "--story-main": theme.main, "--story-ink": theme.ink, "--story-paper": theme.paper } as CSSProperties;

  return (
    <div ref={rootRef} data-brand-story className="flex flex-col gap-4 md:gap-6" style={colours}>
      <section className={`${PANEL} ${MAIN} grid items-center gap-10 md:grid-cols-2 ${arch ? "pb-0 md:pb-0" : ""}`}>
        <div className={`pf-appear ${arch ? "md:pb-14" : ""}`}>
          <h3 className="text-[clamp(44px,7vw,108px)] leading-[0.95] tracking-[-0.04em]">{story.title}</h3>
          {story.tagline ? <p className="mt-6 font-heading text-[clamp(20px,2vw,30px)] font-bold">“{story.tagline}”</p> : null}
          <p className={`mt-5 max-w-[46ch] ${TEXT}`}>{story.intro}</p>
        </div>
        <div
          className={`pf-appear mx-auto flex flex-col items-center justify-center bg-(--story-paper) px-[12%] ${
            arch ? "aspect-[4/5] w-[min(100%,420px)] rounded-t-full pt-[12%]" : "aspect-[4/3] w-full rounded-[24px]"
          }`}
        >
          <Picture image={story.logo} sizes="(min-width: 768px) 36vw, 70vw" className="h-auto w-full" />
          {story.tagline ? <p className="mt-5 text-center font-semibold">{story.tagline}</p> : null}
        </div>
      </section>

      {packaging ? (
        <section className={`${PANEL} ${INK}`}>
          <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="pf-appear md:col-span-5">
              {/* The tub in 3D: drag to turn it. The 2D turning tub stands in until then, and where 3D is not used. */}
              <Pack3D
                kind="tub"
                src={packaging.label.src}
                width={packaging.label.width}
                height={packaging.label.height}
                label={packaging.tubAlt}
                fallback={<TurningTub label={packaging.label.src} alt="" className="h-full w-full" />}
                className="mx-auto aspect-[720/880] w-[min(100%,440px)]"
              />
            </div>
            <div className="pf-appear md:col-span-7">
              <h3 className={TITLE}>{packaging.title}</h3>
              <p className={`mt-5 max-w-[54ch] ${TEXT}`}>{packaging.text}</p>
              <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {packaging.details.map((detail) => (
                  <div key={detail.name} className="border-t border-(--story-paper)/35 pt-4">
                    <dt className="font-heading text-xl font-bold">{detail.name}</dt>
                    <dd className="mt-1 leading-[1.5]">{detail.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <figure className="pf-appear mt-10 md:mt-14">
            <Picture image={packaging.label} sizes="(min-width: 768px) 88vw, 92vw" className="h-auto w-full rounded-[12px] md:rounded-[24px]" />
            <figcaption className="mt-3">The full label, laid flat.</figcaption>
          </figure>
        </section>
      ) : null}

      {story.chapters.map((chapter, index) => (
        <section key={chapter.title} className={`${PANEL} ${PAPER} grid items-center gap-8 md:grid-cols-12 md:gap-12`}>
          <div className={`pf-appear md:col-span-7 ${index % 2 ? "md:order-2" : ""}`}>
            <Picture
              image={chapter.image}
              sizes="(min-width: 768px) 52vw, 88vw"
              className={arch ? "h-auto w-full rounded-[16px] md:rounded-[24px]" : "mx-auto h-auto w-[min(100%,480px)]"}
            />
          </div>
          <div className="pf-appear md:col-span-5">
            <h3 className="text-[clamp(30px,3.6vw,56px)] leading-[1.04] tracking-[-0.035em]">{chapter.title}</h3>
            <p className={`mt-5 ${TEXT}`}>{chapter.text}</p>
            <p className={`mt-6 rounded-[16px] px-5 py-4 font-heading font-bold ${INK}`}>{chapter.line}</p>
          </div>
        </section>
      ))}

      {build ? (
        <section className={`${PANEL} ${MAIN}`}>
          <Opening title={build.title} text={build.text} />
          <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
            {build.parts.map((part, index) => (
              <li key={part.name} className="pf-appear relative rounded-[20px] bg-(--story-paper) p-6 md:rounded-[28px] md:p-8">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -top-8 left-1/2 z-10 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-(--story-ink) font-heading text-2xl font-bold text-(--story-paper) md:-left-9 md:top-1/2 md:-translate-y-1/2 md:translate-x-0"
                  >
                    {index === build.parts.length - 1 ? "=" : "+"}
                  </span>
                ) : null}
                {part.image ? (
                  <Picture image={part.image} sizes="(min-width: 768px) 26vw, 80vw" className="h-44 w-full object-contain md:h-56" />
                ) : (
                  <svg viewBox={part.viewBox} role="img" aria-label={part.name} className="mx-auto h-44 w-full md:h-56">
                    {part.shapes?.map((shape) => (
                      <path key={shape.d} d={shape.d} fill={shape.fill} />
                    ))}
                  </svg>
                )}
                <h4 className="mt-6 font-heading text-2xl font-bold">{part.name}</h4>
                <p className="mt-1 leading-[1.5]">{part.text}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {guide ? (
        <section className={`${PANEL} ${INK}`}>
          <Opening title={guide.title} text={guide.text} />
          <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-6">
            {guide.versions.map((version) => (
              <li key={version.name} className="pf-appear">
                <div className="grid aspect-[4/3] place-items-center rounded-[20px] border border-(--story-paper)/25 px-[10%] md:rounded-[28px]" style={{ background: version.background }}>
                  <Picture image={story.logo} sizes="(min-width: 768px) 24vw, 72vw" className={`h-auto w-full ${version.light ? "brightness-0 invert" : ""}`} />
                </div>
                <h4 className="mt-5 font-heading text-2xl font-bold">{version.name}</h4>
                <p className="mt-1 leading-[1.5]">{version.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-12">
            <ul className="pf-appear grid content-start gap-5">
              {guide.colours.map((colour) => (
                <li key={colour.name} className="flex items-center gap-5">
                  <span aria-hidden="true" className="size-20 shrink-0 rounded-[18px] border border-(--story-paper)/40 md:size-24" style={{ background: colour.hex }} />
                  <span>
                    <span className="block font-heading text-xl font-bold">
                      {colour.name} <span className="font-body text-[15px] font-normal tabular-nums opacity-80">{colour.hex}</span>
                    </span>
                    <span className="mt-1 block leading-[1.5]">{colour.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="pf-appear border-t border-(--story-paper)/35 pt-5 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <p className="font-semibold">Lettering</p>
              <h4 className="mt-2 font-heading text-[clamp(30px,3.6vw,56px)] font-bold leading-[1.04] tracking-[-0.035em]">{guide.type.name}</h4>
              <p className={`mt-4 max-w-[44ch] ${TEXT}`}>{guide.type.text}</p>
            </div>
          </div>
        </section>
      ) : null}

      {options ? (
        <section className={`${PANEL} ${PAPER}`}>
          <Opening title={options.title} text={options.text} />
          <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-6">
            {options.items.map((item) => (
              <li key={item.name} className="pf-appear">
                <div className={`grid aspect-[4/3] place-items-center overflow-hidden rounded-[20px] md:rounded-[28px] ${item.fill ? "" : "px-[12%]"}`} style={{ background: item.background }}>
                  <Picture image={item.image} sizes="(min-width: 768px) 24vw, 70vw" className="h-auto w-full" />
                </div>
                <h4 className="mt-5 font-heading text-2xl font-bold">{item.name}</h4>
                <p className="mt-1 leading-[1.5]">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {mascot ? (
        <section className={`${PANEL} ${MAIN}`}>
          <Opening title={mascot.title} text={mascot.text} />
          <ul className="mt-10 grid gap-8 sm:grid-cols-3 md:mt-14">
            {mascot.poses.map((pose) => (
              <li key={pose.name} className="pf-appear">
                <div className="flex aspect-[6/7] items-end justify-center overflow-hidden rounded-t-full bg-(--story-paper) px-[9%] pb-[8%]">
                  <Picture image={pose.image} sizes="(min-width: 640px) 30vw, 80vw" className="pf-sway h-auto w-full" />
                </div>
                <h4 className="mt-5 font-heading text-2xl font-bold">{pose.name}</h4>
                <p className="mt-1 max-w-[34ch] leading-[1.5]">{pose.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {voice ? (
        <section className={`${PANEL} ${PAPER}`}>
          <h3 className={`pf-appear max-w-[16ch] ${TITLE}`}>{voice.title}</h3>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {voice.lines.map((line) => (
              <div key={line.name} className="pf-appear border-t-2 border-(--story-ink) pt-5">
                <dt className="font-semibold">{line.name}</dt>
                <dd>
                  <p className="mt-3 font-heading text-[clamp(24px,2.4vw,36px)] font-bold leading-[1.1]">“{line.quote}”</p>
                  <p className="mt-2">{line.text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {now ? (
        <section className={`${PANEL} ${INK}`}>
          <Opening title={now.title} text={now.text} />
        </section>
      ) : null}
    </div>
  );
}
