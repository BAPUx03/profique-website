"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SizedImage } from "@/content/types";

/**
 * The story of a project as a spread: the chapters scroll on the left while one picture stays pinned on the right
 * and changes to go with the chapter in the middle of the screen. On phones each chapter has its picture above it.
 */
export function ChapterSpread({ chapters, images, tint }: { chapters: [string, string][]; images: SizedImage[]; tint: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const blocks = rootRef.current?.querySelectorAll<HTMLElement>("[data-chapter-block]");
    if (!blocks) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number((entry.target as HTMLElement).dataset.chapterBlock))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  const picture = (image: SizedImage, sizes: string) => <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-contain p-[8%]" />;

  return (
    <div ref={rootRef} className="container grid gap-x-12 pb-(--section-space) md:grid-cols-12">
      <div className="md:col-span-6">
        {chapters.map(([title, text], index) => (
          <section key={title} data-chapter-block={index} className="flex flex-col justify-center py-10 md:min-h-[75svh] md:py-0">
            <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-[20px] md:hidden" style={{ background: tint }}>
              {picture(images[index % images.length], "92vw")}
            </div>
            <p className="pf-label text-brand-lime">{String(index + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}</p>
            <h2 className="mt-3">{title}</h2>
            <p className={`mt-5 max-w-[46ch] text-lg leading-[1.6] transition-colors duration-500 md:text-xl ${active === index ? "text-brand-white" : "text-brand-white/45"}`}>{text}</p>
          </section>
        ))}
      </div>
      <div className="hidden md:col-span-6 md:block">
        <div className="sticky top-24 h-[calc(100svh-8rem)] overflow-hidden rounded-[28px]" style={{ background: tint }}>
          {chapters.map(([title], index) => (
            <div
              key={title}
              aria-hidden={active !== index}
              className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-brand ${active === index ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
            >
              {picture(images[index % images.length], "48vw")}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
