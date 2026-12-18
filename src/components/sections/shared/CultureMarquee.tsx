import { Marquee } from "@/components/motion/Marquee";
import { ContentImage } from "@/components/ui/ContentImage";
import { culturePortraits } from "@/content/team";

function Row({ offset, direction }: { offset: number; direction: 1 | -1 }) {
  const images = [...culturePortraits.slice(offset), ...culturePortraits.slice(0, offset)];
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
            className="grayscale transition-[scale,filter] duration-reveal ease-brand hover:scale-[1.04] hover:grayscale-0"
          />
        </div>
      ))}
    </Marquee>
  );
}

export function CultureMarquee() {
  return (
    <section aria-label="Life at the studio" className="overflow-hidden py-16">
      <div className="-mx-[4%] flex -rotate-3 flex-col gap-4 md:gap-6">
        <Row offset={0} direction={1} />
        <Row offset={4} direction={-1} />
      </div>
    </section>
  );
}
