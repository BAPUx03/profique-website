"use client";

import { useRef } from "react";
import { ContentImage } from "@/components/ui/ContentImage";
import { gsap, useGSAP } from "@/lib/gsap";

interface ClipImageProps {
  src: string;
  alt: string;
  sizes?: string;
  /** Sets the aspect ratio, e.g. "aspect-video". */
  className?: string;
  imageClassName?: string;
}

/** Expands from an inset rounded window to full size while the image inside settles from 1.2 to 1. */
export function ClipImage({
  src,
  alt,
  sizes = "(min-width: 1400px) 1280px, 100vw",
  className = "aspect-video",
  imageClassName = "",
}: ClipImageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: rootRef.current, start: "top 95%", end: "top 35%", scrub: true },
        });
        timeline
          .fromTo(
            "[data-clip]",
            { clipPath: "inset(12% 15% 12% 15% round 24px)" },
            { clipPath: "inset(0% 0% 0% 0% round 24px)" },
            0,
          )
          .fromTo("[data-zoom]", { scale: 1.2 }, { scale: 1 }, 0);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <div data-clip className="absolute inset-0 overflow-hidden rounded-[24px]">
        <div data-zoom className="absolute inset-0">
          <ContentImage src={src} alt={alt} sizes={sizes} className={imageClassName} />
        </div>
      </div>
    </div>
  );
}
