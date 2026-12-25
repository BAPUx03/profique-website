import type { ReactNode } from "react";
import { ScrubText } from "@/components/motion/ScrubText";
import { TiltIn } from "@/components/motion/TiltIn";
import { ContentImage } from "@/components/ui/ContentImage";
import { LoopingVideo } from "@/components/ui/LoopingVideo";
import { cut, folder } from "@/content/art";
import { manifesto } from "@/content/site";

const PILL = "relative mx-[0.08em] inline-block h-[0.78em] w-[1.4em] overflow-hidden rounded-full align-[-0.08em]";
const pack = cut("pb-tub");
const poster = folder("samrat", "Samrat Namkeen")[0];

/** A little of the real work after the word that names it. Words not in the sentence simply get nothing. */
const MEDIA: Record<string, ReactNode> = {
  pack: (
    <span data-scrub-media className={`${PILL} bg-[#fff1d6]`}>
      <ContentImage src={pack.src} alt="" sizes="120px" className="!object-contain p-[8%]" />
    </span>
  ),
  poster: (
    <span data-scrub-media className={`${PILL} bg-[#2c1250]`}>
      <ContentImage src={poster.src} alt="" sizes="120px" />
    </span>
  ),
  film: (
    <span data-scrub-media className={`${PILL} bg-brand-black`}>
      <LoopingVideo src="/work/films/profique-pr-loop.mp4" poster="/work/films/profique-pr.webp" />
    </span>
  ),
};

export function Manifesto() {
  // The sentence lives in content/site.ts; the pictures go in after "pack", "poster" and "film", behind any comma that follows.
  const parts = manifesto.split(/\b(pack|poster|film)\b([,.;]?)/);
  return (
    <section data-chapter="Manifesto" data-tone="soft" data-focus="dark" className="pf-chapter overflow-hidden bg-soft px-[var(--gutter)] text-brand-black">
      <div className="mx-auto max-w-[1280px]">
        <TiltIn>
          <ScrubText as="h2" className="pf-editorial max-w-[20ch] text-[clamp(36px,5.6vw,92px)]">
            {/* split() gives text, word, punctuation, text, word, punctuation, ... */}
            {parts.map((part, index) => (
              <span key={index} className="contents">
                {part}
                {index % 3 === 2 ? MEDIA[parts[index - 1]] : null}
              </span>
            ))}
          </ScrubText>
        </TiltIn>
      </div>
    </section>
  );
}
