"use client";

import { useEffect, useRef } from "react";
import { ContentImage } from "@/components/ui/ContentImage";

/** Plays silently while it is on screen. Nothing downloads before that, and reduced motion keeps the poster. */
export function LoopingVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);
  // The poster is a lazy, resized next/image under the video: a <video poster> would download on page load.
  return (
    <>
    <ContentImage src={poster} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
    />
    </>
  );
}
