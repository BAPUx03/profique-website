import { Marquee } from "@/components/motion/Marquee";
import { ContentImage } from "@/components/ui/ContentImage";
import { folder } from "@/content/art";
import type { ImageRef } from "@/content/types";

const samrat = folder("samrat", "Samrat poster");
const krinks = folder("krinks", "Krinks poster").filter((image) => image.height > image.width);
const mix = (from: number) => samrat.slice(from, from + 5).flatMap((image, index) => [image, krinks[(index + from) % krinks.length]]);

function Row({ images, direction }: { images: ImageRef[]; direction: 1 | -1 }) {
  return (
    <Marquee duration={50} direction={direction} pauseOnHover>
      {images.map((image) => (
        <div
          key={image.src}
          className="relative mr-4 aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-[24px] md:mr-6 md:w-60"
        >
          <ContentImage
            src={image.src}
            alt={image.alt}
            sizes="240px"
            className="transition-[scale] duration-reveal ease-brand hover:scale-[1.04]"
          />
        </div>
      ))}
    </Marquee>
  );
}

/** Two tilted rows of poster work moving in opposite directions. */
export function PosterMarquee() {
  return (
    <section aria-label="Poster work" className="overflow-hidden py-16">
      <div className="-mx-[4%] flex -rotate-3 flex-col gap-4 md:gap-6">
        <Row images={mix(1)} direction={1} />
        <Row images={mix(8)} direction={-1} />
      </div>
    </section>
  );
}
